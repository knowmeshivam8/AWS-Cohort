# FormFlow

**FormFlow** is a serverless, no-code form builder with real-time analytics and AI-powered form generation, built natively on AWS.

Create forms with a drag-and-drop canvas, publish them instantly, and watch submissions populate your dashboard live — no refresh needed. Built as part of the **AWS Summer Builder Cohort** (IGDTUW AWS Student Builder Group).

🔗 **Live demo:** [aws-cohort.vercel.app](https://aws-cohort.vercel.app)

---

## ✨ Features

- **Drag-and-Drop Form Builder** — Build forms visually with Short Text, Multiple Choice, Rating, File Upload, and other field types.
- **AI "Prompt-to-Form" Generation** — Describe the form you want (e.g. *"a customer satisfaction survey for a coffee shop"*) and have it generated automatically, matching the builder's schema.
- **Real-Time Analytics Dashboard** — Charts and response counts update instantly via WebSockets as soon as a respondent submits, no polling or refresh required.
- **Public Form Rendering** — Published forms are served on shareable URLs (`/f/[id]`) and rendered dynamically from their stored schema.
- **Transactional Emails** — Automatic submission confirmations to respondents and notifications to creators via AWS SES.
- **Auth & Protected Routes** — Sign up, log in, and verify accounts via AWS Cognito, with middleware-protected dashboard routes.
- **Serverless & Infinitely Scalable** — Backend runs on DynamoDB, Lambda, and API Gateway (REST + WebSocket).

## 🏗️ Architecture

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| State | Zustand |
| Drag & Drop | `dnd-kit` |
| Charts | Recharts |
| Auth | AWS Cognito + AWS Amplify |
| Database | DynamoDB (`Users`, `Forms`, `Responses`, `WebSocketConnections` tables) |
| File storage | AWS S3 |
| Backend APIs | Next.js API routes + AWS Lambda |
| Real-time updates | API Gateway WebSockets + DynamoDB Streams |
| AI generation | OpenAI API (Bedrock-compatible schema-constrained generation) |
| Email | AWS SES |
| Infrastructure as Code | AWS CDK (TypeScript) |

**How real-time works:** DynamoDB Streams are enabled on the `Responses` table. When a new response is inserted, a Lambda function reads the change, looks up active WebSocket connections for that form in the `WebSocketConnections` table, and broadcasts the update to the creator's dashboard via API Gateway WebSockets.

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
│   └── middleware.ts         # Protects /dashboard routes
├── infrastructure/           # AWS CDK app (DynamoDB, Cognito, S3, WebSocket API, Lambdas)
├── docs/                     # Program, execution plan, demo script, progress tracker
└── public/                   # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- An AWS account (for deploying infrastructure and running backend features)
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

This provisions the DynamoDB tables, Cognito user pool, S3 bucket, and the WebSocket API + Lambda broadcaster. Note the resource names/IDs and endpoints output by CDK — you'll need them for the environment variables below.

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```bash
# AWS
AWS_REGION=us-east-1

# DynamoDB
TABLE_NAME=Forms
RESPONSES_TABLE_NAME=Responses
CONNECTIONS_TABLE_NAME=WebSocketConnections

# WebSocket API (from CDK output)
API_GATEWAY_ENDPOINT=
NEXT_PUBLIC_WS_URL=

# AI generation
OPENAI_API_KEY=

# Email (AWS SES)
SES_SOURCE_EMAIL=
ADMIN_EMAIL=
```

> SES requires the sender identity to be verified in your AWS account before emails can be sent — see `infrastructure/lib/ses-verify.txt` for details.

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧪 Testing Infrastructure

```bash
cd infrastructure
npm run test
```

## 📊 FormFlow vs. Alternatives

| Feature | FormFlow | Google Forms | Typeform |
|---|---|---|---|
| Aesthetics / UI | Premium, dynamic, modern | Basic, utilitarian | Highly designed, but rigid |
| Data sync | Real-time (WebSockets) | Refresh required | Webhook delays |
| AI form generation | Built-in (prompt-to-form) | None | Limited / paid add-on |
| Infrastructure | AWS serverless (scales to zero/infinity) | Google infrastructure | Proprietary |
| Cost model | Pay-per-request | Free (ad-supported) | Monthly subscription |

## 📚 Docs

- [`docs/project_description.md`](docs/project_description.md) — Product overview and positioning
- [`docs/execution_plan.md`](docs/execution_plan.md) — Full module-by-module build plan
- [`docs/progress_tracker.md`](docs/progress_tracker.md) — Current build status
- [`docs/demo_script.md`](docs/demo_script.md) — Demo Day walkthrough script
- [`docs/program.md`](docs/program.md) — About the AWS Summer Builder Cohort program

## 🎓 About the Program

FormFlow was built as part of the **AWS Summer Builder Cohort**, a 6–8 week hands-on program run by the IGDTUW AWS Student Builder Group, where student teams pick a domain, build and deploy a real project to the cloud, and present it at Demo Day. See [`docs/program.md`](docs/program.md) for full program details.


## 📄 License

No license file is currently included in this repository. All rights reserved by the author unless stated otherwise.
