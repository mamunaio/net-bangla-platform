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
