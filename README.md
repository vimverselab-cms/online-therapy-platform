# Nirob Ghor

Online and in-person counselling in Bangla and English. See who fits your preferences and why, then request a session on WhatsApp.

A counselling practice theme with a preference matcher, therapist profiles, session requests and a crisis help page that hands over to WhatsApp. The name means "quiet room".

**Live preview:** https://vimverselab-cms.github.io/online-therapy-platform/

An [Astro](https://astro.build) theme for the Vimverse Lab CMS. Pages: `/book`, `/crisis`, `/`, `/match`, `/policy`, `/therapist`.

## 1. Fork

Open https://github.com/vimverselab-cms/online-therapy-platform and press **Fork**, choosing your own account or organization.
A fork of a public repository is also public.

## 2. Install in the CMS with the GitHub App

1. Sign in to your CMS admin as the site admin.
2. Open **Setup** and press **Connect GitHub**.
3. Install the CMS GitHub App on the account that holds your fork, and give it access to that repository.
4. Choose **Choose existing**, pick the fork and finish the wizard. The CMS detects the theme by
   `cms.config.json` and `src/cms/`, so it installs nothing over your files.
5. At the deploy step choose **hosting platform deploys it**.
   Leave **Run the CMS checks on GitHub Actions** off. This theme uses pnpm, and the workflows the CMS writes
   (CI, SSH, FTP) use npm. For your own server, use the files in `workflows/` of this repository instead.

One CMS admin manages one site, and one repository can belong to only one site.

## 3. Deploy

### GitHub Pages (already set up)

The workflow `.github/workflows/pages.yml` publishes the site on every push to `main`. In your fork open
**Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**, then run the workflow once from the
**Actions** tab. The address is `https://<your-account>.github.io/<repository>/`. If you add a custom domain under
**Settings → Pages**, the next run builds for the domain automatically.

### Vercel

1. At https://vercel.com/new import your fork. Vercel detects Astro (install `pnpm install`, build `pnpm build`, output `dist`).
2. Set the Node.js version to 22.
3. Add these environment variables, then deploy (no base path is needed):

| Variable | Value |
|---|---|
| `PUBLIC_SITE_URL` | your address, for example `https://www.example.com` |
| `PUBLIC_CMS_ADMIN_ORIGINS` | optional. The CMS admin addresses allowed to edit visually. Not set, `https://8000.syedamirali.me` and `https://cms.vimverselab.com` are allowed. Set your own list to replace them, or `none` to allow no admin |

## 4. Custom domain

1. In the Vercel project open **Settings → Domains** and add your domain.
2. At your DNS provider create the records Vercel shows (usually an `A` record for the root domain and a
   `CNAME` for `www`). Vercel issues the HTTPS certificate when they resolve.
3. In the CMS open **Settings → Live address** and enter the same address. Redeploy if you changed
   `PUBLIC_SITE_URL`.

### Which CMS admins may edit the site

The visual editor only answers a CMS admin whose address is on a list. By default that list is
`https://8000.syedamirali.me` and `https://cms.vimverselab.com`. Change it with the variable
`PUBLIC_CMS_ADMIN_ORIGINS` (comma-separated, replaces the defaults) or switch it off with `none`:

- GitHub Pages: repository **Settings → Secrets and variables → Actions → Variables**, name `CMS_ADMIN_ORIGINS`.
- Vercel: **Settings → Environment Variables**, name `PUBLIC_CMS_ADMIN_ORIGINS`.
- Locally: `.env`, see `.env.example`.

## Edit the content

| What | Where |
|---|---|
| Page texts, links, images | visual editor, stored in `content/data/` |
| Page titles and descriptions | `content/seo/` |
| Colours | `content/globals/theme.json` |
| Products and other lists, order number | the scripts in `public/` (not editable in the CMS) |

All businesses, people and organisations shown are fictional samples. Before going live, replace the sample names,
phone and payment numbers, addresses, prices and photos.

## Make it yours

- **Name, phone and WhatsApp:** edit `public/assets/js/config.js`.
- **Therapists:** edit `THERAPISTS` in `public/assets/js/data.js`. `availability` is a weekly pattern such as `"Sat 18:00"`. List only qualifications you can prove.
- **Session types and fees:** edit `sessions` and `fees` in `public/assets/js/config.js`, and each therapist's `fee` and `feeBand` in `public/assets/js/data.js`. Update the prices in the page text and policies too.
- **Cancellation terms:** edit `cancellationHours` in `public/assets/js/config.js` and the text in the page text (`content/data/policy.json`).
- **Matching:** each answer in `QUESTIONS` in `public/assets/js/data.js` has `weights`. They name a therapist attribute (`focus`, `language`, `format`, `feeBand`, `time`, `intro`) and how much a match counts. People who meet every preference come first, then the highest score. With fewer than `minScore` full matches, the page says "Closest matches" and shows what differs. It must stay a preference matcher. Do not add symptom questions or scores.
- **Slots:** the free and taken times are a demo worked out from the weekly pattern. They are not a live calendar, and the page says so.
- **Phone lines:** edit `helplines` in `public/assets/js/config.js`. See the next section.
- **Text, questions and quotes:** edit the page text (`content/data/home.json`).
- **Colours:** change the variables at the top of `public/assets/css/style.css`. `:root` is the light theme, `.dark` is the dark theme. The light colours also come from `content/globals/theme.json`, which wins over `:root`.
- **Fonts:** change the Google Fonts link in each file in `src/pages/` and the `--font-*` variables in `public/assets/css/style.css`.
- **Photos:** replace the Pexels number in `public/assets/js/data.js` or the `src` in the page, then update `CREDITS.md`.

## Verify the helplines before you publish

Numbers change, and a wrong one can cost somebody time they do not have. Call each number, check the hours, then update `helplinesChecked`. Set `verified: false` for a number you could not confirm. The page then shows it with a warning and without a call link. Leave `emergency.number` as 999. The pages also contain 999 as plain text, so that it shows without JavaScript.

These sources were read on 23 December 2026. Nobody phoned the numbers.

| Number | Line | Source |
|---|---|---|
| 999 | National Emergency Service: police, fire, ambulance | [National Institute of Mental Health](https://nimh.gov.bd/index_en.php), [Dhaka Tribune](https://www.dhakatribune.com/bangladesh/412748/national-emergency-service-999-receives-over-72.36), [TherapyRoute, for the hours](https://www.therapyroute.com/article/suicide-hotlines-and-crisis-lines-in-bangladesh-by-therapyroute) |
| 09612-119911 | Kaan Pete Roi, 15:00 to 03:00 daily | [Kaan Pete Roi helpline page](https://kaanpeteroi.org/helpline-service/), [LifeLine International](https://lifeline-international.com/?p=2624) |
| 1098 | Child Helpline, 24 hours | [Child Helpline International](https://childhelplineinternational.org/bangladesh-bangladesh-child-helpline-1098/), [National Institute of Mental Health](https://nimh.gov.bd/index_en.php) |
| 109 | Violence against women and children | [National Institute of Mental Health](https://nimh.gov.bd/index_en.php) |
| 16263 | Shasthyo Batayon health advice, reopened in December 2026 after a pause | [The Financial Express](https://thefinancialexpress.com.bd/health/bangladesh-health-hotline-back-in-service-after-month-long-suspension) |

The home page of kaanpeteroi.org redirected to an unrelated website on that date, so link only to the helpline page. The SHOJON line was left out because sources disagree on its number and hours.

## What stays on the visitor's device

Matching answers are saved as option IDs only. The booking draft keeps choices and contact details and never the note. The history keeps the reference and slot. "Clear my data on this device" in the footer and on the policy page removes every key listed in `storageKeys`.

## How WhatsApp works

Each form builds a message with a reference ID and opens `wa.me` with the text filled in. Nothing is sent until the visitor presses send in WhatsApp, and nothing is charged on the site. Messages are kept under about 1,800 encoded characters; long lists are shortened. The last 20 submissions stay in the visitor's own browser.

## Before you sell or launch

- [ ] Safety review: ask a qualified professional to read `crisis.html`, the notices and every therapist profile.
- [ ] Call every helpline number and update `helplinesChecked` in `public/assets/js/config.js`.
- [ ] Replace the sample portraits, and remove any claim you cannot prove.
- [ ] Check that opening hours match the time you really read WhatsApp.
- [ ] Replace the sample business name, people, reviews, prices and contact details.
- [ ] Read the page text (`content/data/policy.json`) with someone who knows your business. It is sample text, not legal advice.

## Licence

The theme is released under the [MIT licence](LICENSE). Third-party images, fonts, icons and libraries are not
covered by it and keep their own licences. Photo sources are listed in [CREDITS.md](CREDITS.md).

## Develop

Needs Node.js 22.12 or newer and [pnpm](https://pnpm.io) 10.

```bash
pnpm install
pnpm dev
pnpm cms:check && pnpm build
```

The original build brief is in [AGENT_PROMPT.md](AGENT_PROMPT.md).
Rules for developers and coding agents are in [AGENTS.md](AGENTS.md), and how the site works with the CMS in [CMS.md](CMS.md).
