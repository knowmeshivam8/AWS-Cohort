# FormFlow Demo Script

This script is designed for the final presentation of the FormFlow project, highlighting the core "wow" factors: the AI Generation and the Real-Time WebSockets Dashboard.

## Setup Before Demo
1. Ensure the Next.js app is deployed and running.
2. Have two browser windows open side-by-side:
   - **Window 1 (Creator):** Logged into the FormFlow dashboard, on the "Responses" or "Overview" tab of a newly published form.
   - **Window 2 (Respondent):** Open to the public URL of the form (`/f/[slug]`).
3. Ensure the `OPENAI_API_KEY` is configured in the environment.

---

## 🎬 Act 1: The AI "Prompt-to-Form" (The Hook)
**Goal:** Show how fast a user can go from idea to a complete form.

1. **Speaker:** "Building forms from scratch is tedious. Let's see how FormFlow speeds this up."
2. **Action:** Click "Create New Form" and go into the Builder.
3. **Action:** Click the "Generate with AI" button in the top bar.
4. **Speaker:** "I want to collect feedback from a recent marketing event."
5. **Action:** Type in the prompt: *"A feedback form for a marketing conference. Ask for their name, email, rating of the event out of 5, and what they liked most."*
6. **Action:** Click Generate.
7. **Speaker:** "Our backend connects to an AI model, strictly enforcing a JSON schema that perfectly matches our drag-and-drop state."
8. **Action:** The form magically populates. Briefly scroll through the fields. "And there it is. Instantly hydrated."

---

## 🎬 Act 2: Publishing & The Real-Time Engine (The Wow Factor)
**Goal:** Prove the serverless architecture works and WebSockets stream data instantly.

1. **Speaker:** "Let's publish this form."
2. **Action:** Click "Publish" and copy the public share link.
3. **Action:** Open Window 2 (Respondent view) and paste the link.
4. **Speaker:** "Now, over here on the dashboard (Window 1), I'll navigate to the Responses tab. Notice the 'Total Responses' is 0."
5. **Action:** In Window 2, quickly fill out the form. Use fake data (e.g., John Doe, john@example.com, 5 stars).
6. **Speaker:** "Watch the dashboard closely. As soon as I hit submit..."
7. **Action:** Click "Submit" in Window 2.
8. **Action (Window 1):** The dashboard will instantly update. The response count increments to 1, and the chart updates *without a page refresh*.
9. **Speaker:** "Boom. Real-time. This is powered by AWS DynamoDB Streams and API Gateway WebSockets broadcasting the new row instantly to any connected client."

---

## 🎬 Act 3: Transactional Emails (The Polish)
**Goal:** Show the backend hooks and SES integration.

1. **Speaker:** "But we didn't just update the UI. We also integrated AWS Simple Email Service (SES)."
2. **Action:** Open your email inbox (if appropriate) or just explain.
3. **Speaker:** "Because I submitted the form, FormFlow's API automatically intercepted the submission, recognized the email field, and dispatched a confirmation email to the respondent, while also alerting me as the creator."
4. **Conclusion:** "And that's FormFlow. From prompt, to live form, to real-time analytics in under 2 minutes."
