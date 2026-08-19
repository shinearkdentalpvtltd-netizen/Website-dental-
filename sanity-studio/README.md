# Shine Ark Dental — Sanity CMS

This folder contains the **content schemas** for your Sanity Studio.
After setup, you'll edit site content (hero, services, FAQs, team, contact info)
from a polished editor at `localhost:3333` (or a hosted Studio URL).

## 1. Create a Sanity project (free)

```bash
npm create sanity@latest -- --template clean --create-project "Shine Ark Dental" --dataset production
```

During setup, choose **TypeScript: Yes** and **Output path: `./studio`**.
At the end, Sanity prints your **Project ID** — copy it.

## 2. Add the schemas

Copy every file from `sanity-studio/schemas/` in this repo into your new Studio's
`schemaTypes/` folder, then register them in `schemaTypes/index.ts`:

```ts
import { siteSettings } from "./siteSettings";
import { service } from "./service";
import { faq } from "./faq";
import { teamMember } from "./teamMember";

export const schemaTypes = [siteSettings, service, faq, teamMember];
```

## 3. Run the Studio

```bash
cd studio
npm run dev
```

Open `http://localhost:3333` and start creating content. The **Site Settings**
document is a singleton — create one and only one.

## 4. Connect the website

Open `src/lib/sanity.ts` in this project and paste your Project ID, **or** set:

```
VITE_SANITY_PROJECT_ID=your-project-id
VITE_SANITY_DATASET=production
```

## 5. Allow your site's origin (CORS)

In **sanity.io/manage → API → CORS origins**, add:

- `http://localhost:5173` (local dev)
- Your Lovable preview URL (e.g. `https://*.lovable.app`)
- Your production domain

Leave "Allow credentials" **off**.

## 6. Publish to Sanity's hosted Studio (optional)

```bash
cd studio
npx sanity deploy
```

You'll get a URL like `https://shine-ark.sanity.studio` your team can log into.

---

## What's editable today

- **Home page FAQs** — wired live
- **Hero**, **Services**, **Team**, **Contact info** — schemas ready; ask Lovable to wire any section after you've added content