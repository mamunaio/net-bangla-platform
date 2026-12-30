This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## About enquiry delivery

Set ABOUT_ENQUIRY_WEBHOOK_URL and ABOUT_ENQUIRY_WEBHOOK_TOKEN on the server.
The endpoint sends a JSON POST with to, name, email, subject, and message and a
Bearer token in the Authorization header. Configure the receiver to authenticate
the token and return a 2xx status only after accepting the enquiry for delivery.
Use the hosting provider's request size limits and rate limiting for the public
/api/about-enquiry route. Without these environment variables the page displays
the direct email fallback when the user attempts to submit.

## Admin and enquiries

- Set ADMIN_PASSWORD to a randomly generated password (at least 24 characters) and ADMIN_SESSION_SECRET to a separate random secret (at least 32 characters).
- Set ENQUIRIES_DATA_DIR to an absolute path on a persistent, private volume outside the public web root. The Node process needs read and write access. Use one application instance or a volume shared by all instances.
- Open /admin. The inbox shows new submissions through the shared enquiry form, including Contact, Sales Enquiry and AI Automation quotations.
- When inbox storage is enabled, the form confirms receipt once the enquiry is stored. The existing webhook, if configured, still attempts email delivery. Without inbox storage, the endpoint retains its webhook-only behavior.

### Accounts and roles

- The main administrator signs in as `admin` with ADMIN_PASSWORD. This account always works, so use it to create the first accounts at /admin/team and then keep it for recovery.
- Roles are Administrator, Manager, Agent and Viewer. What each may do is defined in src/lib/roles.ts and shown on the Team page. Agents see only the leads assigned to them.
- A new person gets a temporary password, shown once, and must replace it at the first sign-in. Deactivating a person or resetting a password ends their sessions at once.
- Accounts are stored in content/users.json inside ENQUIRIES_DATA_DIR, with scrypt password hashes. Include that folder in backups.
- Changing ADMIN_PASSWORD or ADMIN_SESSION_SECRET signs everyone out.

## AI assistant and email replies

Everything here stays off until its settings exist on the server. Restart the app after changing them.

| Setting | Purpose |
| --- | --- |
| OPENROUTER_API_KEY | Website chat, lead briefing and reply writing. Create a key at openrouter.ai/settings/keys. |
| AI_MODEL | Optional OpenRouter model id. Default: anthropic/claude-opus-5.5. The model must support structured_outputs and reasoning. |
| SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD | Outgoing mail. Port 465 (default) uses TLS from the start; 587 upgrades to TLS. |
| MAIL_FROM | Optional. Default: SMTP_USER. |
| LEAD_NOTIFY_EMAIL | Optional. Addresses for new-lead alerts, separated by commas. Default: leadAlertEmails in src/content/site.ts. |

- Open /admin/assistant to check the setup, turn the chat on or off, choose automatic, draft or no replies, and add facts for the AI.
- Automatic emails go out only for new enquiries. Replies that customers send arrive in the company mailbox and are not read by the app.
- An automatic email never contains links, addresses or phone numbers other than the company's. If the AI text does, or the AI is unavailable, a fixed acknowledgement is sent instead.
- Limits (five automatic emails per address per day, 150 in total, chat messages per visitor) are in src/lib/ai/autopilot.ts and src/app/api/assistant/route.ts. The total and per-visitor counts are in memory and restart with the app.
- An automatic reply or alert that the mail server does not take is tried again after 5 seconds, 30 seconds and 2 minutes, unless the server refused it for good. Until it goes out, the reply shows "Not delivered" in the dashboard.
- When the AI marks an enquiry as spam, the customer gets no automatic reply and the team gets an alert marked "Possible spam" (50 a day at most).
- When the AI cannot answer in the chat, the visitor is asked for an email address. Once one is typed, the conversation is saved as a lead and the team is alerted as usual.
