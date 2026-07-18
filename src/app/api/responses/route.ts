import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

// In production, these should be securely passed via env vars if not running on AWS infra directly
const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
});
const docClient = DynamoDBDocumentClient.from(client);

const sesClient = new SESClient({
  region: process.env.AWS_REGION || "us-east-1",
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { formId, answers } = body;

    if (!formId || !answers) {
      return NextResponse.json({ success: false, error: "Missing formId or answers" }, { status: 400 });
    }

    const responseId = uuidv4();
    const submittedAt = new Date().toISOString();
    const tableName = process.env.RESPONSES_TABLE_NAME;

    const newResponse = {
      responseId,
      formId,
      answers,
      submittedAt,
    };

    if (tableName) {
      // Actually write to AWS DynamoDB to trigger the Stream -> WebSocket Lambda!
      await docClient.send(
        new PutCommand({
          TableName: tableName,
          Item: newResponse,
        })
      );
      console.log(`[PROD] Saved response to DynamoDB for form ${formId}`);

      // Module 9: Transactional Email via SES
      // Send notification to form creator (assuming admin email is provided via env var for now)
      // In a real app, we would query the Forms table to find the owner's email.
      const adminEmail = process.env.ADMIN_EMAIL || "noreply@yourdomain.com";
      const sourceEmail = process.env.SES_SOURCE_EMAIL || "noreply@yourdomain.com";

      try {
        await sesClient.send(
          new SendEmailCommand({
            Source: sourceEmail,
            Destination: { ToAddresses: [adminEmail] },
            Message: {
              Subject: { Data: `New Response Received for Form: ${formId}` },
              Body: {
                Text: {
                  Data: `You have received a new response.\n\nDetails:\n${JSON.stringify(answers, null, 2)}`,
                },
              },
            },
          })
        );
        console.log(`[SES] Notification email sent to ${adminEmail}`);

        // Try to find an email field in the respondent's answers to send a confirmation
        let respondentEmail = null;
        for (const [key, value] of Object.entries(answers)) {
          if (key.toLowerCase().includes("email") && typeof value === "string" && value.includes("@")) {
            respondentEmail = value;
            break;
          }
        }

        if (respondentEmail) {
          await sesClient.send(
            new SendEmailCommand({
              Source: sourceEmail,
              Destination: { ToAddresses: [respondentEmail] },
              Message: {
                Subject: { Data: "Submission Confirmation" },
                Body: {
                  Text: {
                    Data: `Thank you for your submission!\n\nWe have received your response for form: ${formId}.`,
                  },
                },
              },
            })
          );
          console.log(`[SES] Confirmation email sent to respondent at ${respondentEmail}`);
        }
      } catch (sesError) {
        // We log the SES error but do not fail the overall request since the DB write succeeded.
        console.error("[SES] Failed to send transactional email:", sesError);
      }
    } else {
      // Fallback if environment variable isn't set yet (e.g., local dev before cdk deploy)
      console.log(`[DEV] RESPONSES_TABLE_NAME not set. Mocked submission for form ${formId}`);
    }

    return NextResponse.json({ success: true, data: newResponse }, { status: 201 });
  } catch (error: any) {
    console.error("POST Response Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
