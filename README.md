# Javon

A Git-synced developer resource hub with local editing and a static Vercel deployment.

Requires Node.js 22 (`nvm use` if you use nvm).

```sh
npm ci
npm run dev
```

Open http://localhost:5173. The local Express API binds to loopback on port 5000. Adding, editing, deleting, and pinning resources persist to `client/src/data/links.json`, with atomic, serialized writes and two-space indentation. Commit and push this file to publish your changes through your Git-connected Vercel project.

```sh
npm run build
npm run preview
npm test
```

The production build imports the JSON at build time. It makes no API requests and exposes no write controls. Preview serves this read-only build on port 4173. Search, category filters, resource links, copying, and view switching remain available.

## Vercel

Import this repository in Vercel and keep the project root at the repository root. `vercel.json` runs `npm ci` and `npm run build`, publishing `client/dist`. Connect your Git repository in Vercel to automatically rebuild on pushes. No backend, database, or environment variables are required. Git connection and deployment are configured in your own Vercel account.

## Data

Resources have `id`, `title`, `url`, `description`, `category`, `tags`, `isPinned`, and `createdAt` fields. The saved collection contains 51 websites and six GitHub repositories, including learning resources, AI tools, design platforms, developer tools, productivity software, security tools, entertainment, and website builders. Descriptions were checked against their official websites on December 9, 2026.

Category filters are generated from saved resources and sorted alphabetically. Counts follow the current search. Empty demo categories are not displayed. The local resource form suggests existing categories and accepts new category names; saving a new category automatically adds its filter. Pinned resources appear only in the pinned section.

Sources: [Learn Anything](https://learn-anything.xyz/), [PowerfulAI.tools](https://www.powerfulai.tools/), [TinyWow](https://tinywow.com/), [Futurepedia](https://www.futurepedia.io/), [Ideal House](https://ideal.house/).

Fonts are bundled locally. The API accepts only HTTP(S) resource URLs without embedded credentials and accepts browser origins only from the local Vite app. It is a local editing tool; do not expose port 5000 publicly.

## Push and deploy

1. Push the project to your GitHub repository. Keep `package-lock.json` and `client/src/data/links.json` committed; generated output and dependencies are ignored.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Leave **Root Directory** at the repository root (`./`) and use Node.js **22.x**.
4. The checked-in configuration supplies install (`npm ci`), build (`npm run build`), and output (`client/dist`) settings. Click **Deploy**.
5. Later, edit resources locally with `npm run dev`, commit the changed JSON, and push. Vercel rebuilds the static hub automatically.

No environment variables or server deployment are needed. The original HTML export has been removed; the implemented interface lives in `client/src`.

## Additional resource sources

Descriptions summarize the linked websites, not independent product endorsements. FreeModels.Pro is described according to its own positioning; model availability and provider affiliation are not independently verified.

- [YouLearn AI](https://www.youlearn.ai/)
- [iFixit](https://www.ifixit.com/)
- [Donkey](https://www.donkey.to/)
- [QuickRef.ME](https://quickref.me/)
- [PentestGPT](https://pentestgpt.com/)
- [Uiverse](https://uiverse.io/)
- [Stockimg AI](https://stockimg.ai/)
- [Nextcloud](https://nextcloud.com/)
- [Penpot](https://penpot.app/)
- [Bruno](https://www.usebruno.com/)
- [Obsidian](https://obsidian.md/)
- [Rancher Desktop](https://rancherdesktop.io/)
- [Lovable](https://lovable.dev/)
- [Bklit UI](https://bklit.com/)
- [GSAP](https://gsap.com/)
- [Spline](https://spline.design/)
- [delphitools](https://delphi.tools/)
- [FreeModels.Pro](https://freemodels.pro/)
- [Framer](https://www.framer.com/)
- [Bolt](https://bolt.new/)
- [Ideogram](https://ideogram.ai/)
- [Adobe Express](https://www.adobe.com/express/)

## Latest additions

- [n8n](https://n8n.io/)
- [Excalidraw](https://excalidraw.com/)
- [Granola](https://www.granola.ai/)
- [Baserow](https://baserow.io/)
- [PostHog](https://posthog.com/)
- [LibreTranslate](https://libretranslate.com/)
- [v0](https://v0.app/)
- [skills.sh](https://www.skills.sh/)
- [Shader Gradient](https://shadergradient.co/)
- [Dark Design](https://www.dark.design/)
- [Durves](https://www.durves.com/)
- [CallToInspiration](https://calltoinspiration.com/)
- [Supahero](https://supahero.io/)
- [ScreenFlow](https://screenflow.dev/)
- [Artflo](https://artflo.ai/)
- [Meta AI](https://www.meta.ai/)
- [Wondershare Virbo](https://virbo.wondershare.com/)
- [LightPDF](https://lightpdf.com/)
- [Emugames](https://emugames.com/)
- [Weblit](https://weblit.ai/)
- [PricingPages.design](https://pricingpages.design/)
- [Navbar Gallery](https://www.navbar.gallery/)
- [CTA.gallery](https://www.cta.gallery/)
- [Footer Design](https://www.footer.design/)

Local detail dialogs include Edit and Delete controls. Editing supports multiline descriptions and custom categories. Delete requires confirmation; failed saves keep the form open. Production stays read-only. Meta AI is stored once. Some JavaScript-only sites expose limited public text, so descriptions avoid unverified feature or pricing claims.

## Resource types

Resources include a `resourceType`: `website`, `youtube`, `telegram`, `movie`, `book`, or `github`. Older records without a type are treated as websites. Existing links remain in Websites; GitHub repositories are stored separately, independently of their topic category. Type navigation and category filters work together with search and counts. Empty sections are available for adding YouTube videos/channels, Telegram channels, movie links, and book links. The local form supports moving an existing resource between types.

The GitHub section includes [freeCodeCamp](https://github.com/freeCodeCamp/freeCodeCamp), [Developer Roadmap](https://github.com/nilbuild/developer-roadmap), [React](https://github.com/react/react), [Next.js](https://github.com/vercel/next.js), [Vite](https://github.com/vitejs/vite), and [Public APIs](https://github.com/public-apis/public-apis). Descriptions were checked against their repository pages; no changing star counts are stored.
