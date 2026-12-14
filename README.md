# shadcn/ui monorepo template

This is a Next.js monorepo template with shadcn/ui.

## Adding components

To add components to your app, run the following command at the root of your `web` app:

```bash
pnpm dlx shadcn@latest add button -c apps/web
```

This will place the ui components in the `packages/ui/src/components` directory.

## Using components

To use the components in your app, import them from the `ui` package.

```tsx
import { Button } from "@workspace/ui/components/button";
```

## Contact form

The contact form creates an item on a monday.com board. Configure these server-side environment variables for the web app (for local development, use `apps/web/.env.local`):

- `MONDAY_API_TOKEN`: a token with access to create items on the board.
- `MONDAY_BOARD_ID`: the inquiries board ID.
- `MONDAY_GROUP_ID`: the group ID for website inquiries.
- `MONDAY_EMAIL_COLUMN_ID`: an Email column ID.
- `MONDAY_PHONE_COLUMN_ID`, `MONDAY_EVENT_DATE_COLUMN_ID`, and `MONDAY_EVENT_TIME_COLUMN_ID`: Text column IDs.
- `MONDAY_DETAILS_COLUMN_ID`: a Long Text column ID.

The item name contains the visitor's first and last name. The event time Text column stores the submitted start and end times together. The configured group receives new items. Keep the token secret and configure all variables in the deployment environment before accepting inquiries.

The form uses Vercel BotID Basic to reject automated submissions before creating an item. BotID requires deployment on Vercel and JavaScript enabled in the visitor's browser. Local development treats requests as human by default; see [Vercel's local testing guidance](https://vercel.com/docs/botid/local-development-behavior) to simulate a bot verdict. On a Vercel preview deployment, submit the form in a browser and confirm the item is created, then check the project's Firewall BotID events. A direct request without the browser challenge should be rejected.

## Landing page hero video

1. Upload a browser-compatible video file, such as an MP4, to the Prismic media library.
2. Open the home page in Prismic and find its Landing Hero slice.
3. In the **Video** link field, choose a media link and select the uploaded file. Optionally select a **Poster** image to show before playback and when no video is selected.
4. Preview the page, check playback, and publish the home page or its release.

The player uses the selected file directly and provides playback controls. If the home page is not published, the site displays its sample fallback instead.

## SEO launch checklist

- Publish the home page in Prismic with a descriptive Meta Title, Meta Description, and Meta Image. Review the actual page, image alt text, and social sharing preview; the fallback includes sample content and reviews and is not launch-ready.
- Confirm `https://tooflypartyband.com` is the production domain and configure HTTPS and redirects from alternate hostnames at the hosting provider.
- After deployment, check the page's canonical URL, metadata, and structured data, along with `/robots.txt` and `/sitemap.xml`. Confirm the slice simulator has a `noindex` directive.
- Verify the domain in Google Search Console and submit `https://tooflypartyband.com/sitemap.xml`.

## Google Analytics

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-C2L8X05KFD` in `apps/web/.env.local` for local development and in the deployment environment before building. Analytics is disabled when the variable is absent. The site records landing-page link interactions and contact form attempts, errors, and successful submissions without sending form values.

To verify a deployment, enable GA4 debug mode with Google Tag Assistant, visit the landing page, and check DebugView for `landing_link_click`, `contact_submit_attempt`, `contact_submit_error`, and `contact_submit_success`. A successful contact event requires a real inquiry accepted by monday.com. GA4 enhanced measurement settings control its automatically collected events.
