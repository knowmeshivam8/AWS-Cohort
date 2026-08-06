# FormFlow

**FormFlow** is a serverless, AI-powered form builder with a real-time analytics dashboard, built on AWS.

Create a form, publish it, and watch responses land on your dashboard the instant they're submitted — powered by DynamoDB Streams and WebSockets, not polling.

Built during the **AWS Summer Builder Cohort** (IGDTUW AWS Student Builder Group).

🔗 **Live demo:** [aws-cohort.vercel.app](https://aws-cohort.vercel.app)

---

## ✨ Highlights

- **AI Form Generation** — Describe a form in plain English (*"a customer satisfaction survey for a coffee shop"*) and get a fully structured, ready-to-edit form schema back in seconds — fields, labels, options, and all.
- **Live, Streaming Analytics** — The moment a respondent hits submit, the creator's dashboard updates in real time: response counts, charts, and a live feed, with zero refreshing.
- **True Serverless Backend** — Submissions are written directly to DynamoDB, which triggers a Streams-driven Lambda that broadcasts the new data to every connected dashboard over an API Gateway WebSocket.
- **Transactional Email** — Every submission triggers an automatic notification to the form creator and a confirmation to the respondent via AWS SES.
- **Drag-and-Drop Builder** — A visual canvas for assembling forms from Short Text, Multiple Choice, Rating, File Upload, and other field types, with a live preview mode.
- **Infrastructure as Code** — The entire backend (DynamoDB tables, Cognito user pool, S3 bucket, WebSocket API, Lambda functions) is defined and deployed with AWS CDK.

## 🏗️ Architecture

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| State management | Zustand |
| Drag & drop | `dnd-kit` |
| Data visualization | Recharts |
| Database | Amazon DynamoDB |
| Real-time delivery | Amazon API Gateway (WebSocket API) + DynamoDB Streams + AWS Lambda |
| Email | Amazon SES |
| AI form generation | OpenAI (structured, schema-constrained output) |
| Infrastructure as Code | AWS CDK (TypeScript) |

### The real-time pipeline — how it works

1. A respondent submits a public form (`/f/[id]`).
2. The submission is written directly to the DynamoDB `Responses` table.
3. DynamoDB Streams captures the insert and invokes a Lambda function.
4. The Lambda looks up every active WebSocket connection for that form (tracked in a `WebSocketConnections` table) and pushes the new response over API Gateway's WebSocket API.
5. The creator's dashboard, already holding an open WebSocket connection, receives the payload and updates its charts and live feed instantly — no refresh, no polling.

This is the core engineering piece of the project: a genuinely event-driven, serverless real-time system built entirely on native AWS primitives.

## 📁 Project Structure

```
AWS-Cohort/
├── src/
│   ├── app/
│   │   ├── (auth)/          # Login, register, OTP verification
│   │   ├── (marketing)/     # Landing page
│   │   ├── dashboard/       # Forms, analytics, templates, settings
│   │   ├── f/[id]/          # Public form renderer + success page
│   │   └── api/             # forms, forms/[id], responses, ai
│   ├── components/          # UI + layout components
│   ├── store/                # Zustand form-schema store
│   ├── lib/                  # Shared utilities
│   └── middleware.ts
├── infrastructure/           # AWS CDK app — DynamoDB, Cognito, S3, WebSocket API, Lambdas
├── docs/                     # Program docs, execution plan, demo script
└── public/                   # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- An AWS account
- An OpenAI API key (for AI form generation)

### 1. Clone and install

```bash
git clone https://github.com/knowmeshivam8/AWS-Cohort.git
cd AWS-Cohort
npm install
```

### 2. Deploy the AWS infrastructure

```bash
cd infrastructure
npm install
npx cdk deploy
```

This provisions the DynamoDB tables, the WebSocket API, and the Lambda functions that power the real-time pipeline. Note the resource names and endpoints from the CDK output.

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```bash
AWS_REGION=us-east-1

RESPONSES_TABLE_NAME=Responses
CONNECTIONS_TABLE_NAME=WebSocketConnections
TABLE_NAME=Forms
API_GATEWAY_ENDPOINT=
NEXT_PUBLIC_WS_URL=

OPENAI_API_KEY=

SES_SOURCE_EMAIL=
ADMIN_EMAIL=
```

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 🧪 Testing Infrastructure

```bash
cd infrastructure
npm run test
```

## 📊 FormFlow vs. Alternatives

| Feature | FormFlow | Google Forms | Typeform |
|---|---|---|---|
| Data sync | Real-time (event-driven, WebSockets) | Refresh required | Webhook delays |
| AI form generation | Built-in prompt-to-form | None | Limited / paid add-on |
| Infrastructure | AWS serverless (DynamoDB, Lambda, API Gateway) | Google infrastructure | Proprietary |
| Cost model | Pay-per-request | Free (ad-supported) | Monthly subscription |

## 📚 Docs

- [`docs/project_description.md`](docs/project_description.md) — Product overview and positioning
- [`docs/execution_plan.md`](docs/execution_plan.md) — Module-by-module build plan
- [`docs/demo_script.md`](docs/demo_script.md) — Demo Day walkthrough script
- [`docs/program.md`](docs/program.md) — About the AWS Summer Builder Cohort

## 🎓 About the Program

FormFlow was built during the **AWS Summer Builder Cohort**, a hands-on program run by the IGDTUW AWS Student Builder Group where student teams design, build, and deploy a real cloud project and present it at Demo Day.

## 📦 Deployment

- **Frontend:** Vercel.
- **Backend:** AWS CDK (`infrastructure/`), deployed to AWS.

## 📄 License

No license file is currently included in this repository. All rights reserved by the author unless stated otherwise.
