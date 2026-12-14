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
