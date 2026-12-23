# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact-form email notifications

The contact form saves submissions to Supabase and emails them through the configured SMTP mailbox. For a Hostinger mailbox, add these server-side environment variables to the deployment (for example, the Vercel project's Environment Variables) and to local `.env` when testing:

```text
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=contact@sivatejan.com
SMTP_PASSWORD=your-mailbox-password
CONTACT_NOTIFICATION_EMAIL=contact@sivatejan.com
```

Use the mailbox password or an SMTP-specific password from Hostinger, never a password in source control. Port `465` uses implicit TLS; port `587` can be used for STARTTLS. Set `SMTP_PORT=587` if using that alternative. `SMTP_USER` is the sending mailbox, and `CONTACT_NOTIFICATION_EMAIL` is the destination inbox. Configure the variables in the deployment platform and redeploy before expecting email notifications. Until they are set, submissions are still saved in Supabase and the form reports that email notification is not configured.

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
