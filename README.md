# Sivateja Nunna Portfolio

Portfolio website built with TanStack Start, React, TypeScript, and Tailwind CSS.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact-form email notifications

The contact form emails submissions directly through the configured SMTP mailbox; it does not save them to a database. For a Hostinger mailbox, add these server-side environment variables to the deployment (for example, the Vercel project's Environment Variables) and to local `.env` when testing:

```text
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=contact@sivatejan.com
SMTP_PASSWORD=your-mailbox-password
CONTACT_NOTIFICATION_EMAIL=contact@sivatejan.com
```

Use the mailbox password or an SMTP-specific password from Hostinger, never a password in source control. Port `465` uses implicit TLS; port `587` can be used for STARTTLS. Set `SMTP_PORT=587` if using that alternative. `SMTP_USER` is the sending mailbox, and `CONTACT_NOTIFICATION_EMAIL` is the destination inbox. Configure the variables in the deployment platform and redeploy before expecting email notifications. Without these settings, messages are neither emailed nor stored.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
