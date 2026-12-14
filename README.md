# Millennial Technology Solutions

Company website for Millennial Technology Solutions. The React and Vite application presents the company’s project delivery, engineering capabilities, talent solutions, and contact form.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build

```sh
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` — page sections, navigation, process selector, and contact form
- `src/index.css` — global styles, form select styling, and motion preferences
- `netlify/functions/contact.mjs` — server-side contact handler that sends inquiries with Resend
- `public/branding/` — site logo mark and hero image
- `src/assets/brand/` — supplied logo master files
- `WEBSITE_IMPROVEMENT_PLAN.md` — design decisions, research, progress, and open items

## Contact form email setup

The contact form calls a Netlify Function, which sends inquiries through Resend to `info@millennialtechnologysolutions.com`. The Resend API key stays in Netlify environment variables and is never included in the browser bundle.

Before the form can send email:

1. Add and verify `millennialtechnologysolutions.com` in Resend.
2. Add the DNS records Resend provides in GoDaddy's DNS manager. Preserve existing MX records used for receiving company email; add only the records Resend requests for sending/domain verification.
3. Create a Resend API key and add these variables to the Netlify site's environment variables for production and deploy previews as needed:
   - `RESEND_API_KEY` — the secret API key
   - `RESEND_FROM_EMAIL` — a sender on the verified domain, such as `Millennial Technology Solutions <website@millennialtechnologysolutions.com>`
4. Redeploy the site and submit a test inquiry. Function errors are available in the Netlify function logs.

Submissions are emailed to the company inbox; this implementation does not retain a second copy in the Netlify Forms dashboard.
