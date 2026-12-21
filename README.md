# Athens West Studios website

Five pages, ready for GitHub Pages:

| File | Page |
|---|---|
| index.html | Home |
| work.html | Work |
| how-we-work.html | How we work |
| about.html | About |
| inquire.html | Inquire (the intake brief) |
| site.js | Small script the pages share |
| images/ | Logo and Will's photo |

## Put it online with GitHub Pages (free, no coding)

1. **Make a GitHub account** at github.com/signup. Pick a username you like, because it shows up in the free web address (for example `athenswest.github.io`).
2. **Create a repository.** Click the **+** in the top right, then **New repository**. Name it `USERNAME.github.io` (your exact username) so the site lives at `https://USERNAME.github.io`. Set it to **Public**. Leave every other box unchecked and click **Create repository**.
3. **Upload the files.** On the new repository page, click **uploading an existing file**. Unzip this folder on your computer, open it, select everything inside it (all the .html files, site.js, README.md and the images folder) and drag it onto the page. Scroll down and click **Commit changes**.
4. **Turn on Pages.** Go to **Settings**, then **Pages** in the left sidebar. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**, then click **Save**.
5. **Wait a minute or two**, then visit `https://USERNAME.github.io`. The Pages settings screen shows the live link once it's ready.

## Make the inquiry form send you email

The form is set up for Formspree (free plan available).

1. Sign up at formspree.io and create a new form. It gives you an ID that looks like `xyzabcde`.
2. In your GitHub repository, click **inquire.html**, then the pencil icon to edit.
3. Find `YOUR_FORM_ID` (use Ctrl+F or Cmd+F) and replace it with your ID.
4. Click **Commit changes**. Submissions now arrive in your inbox, including the project type, budget, timing and where the film will run.

Until you do this, the Send button does nothing, so no inquiry is lost by accident.

## Use your own domain (optional)

1. Buy a domain, for example from Namecheap, Squarespace Domains or Cloudflare.
2. In GitHub, go to **Settings > Pages > Custom domain**, type your domain (for example `athensweststudios.com`) and click **Save**. Do this before changing DNS.
3. At your domain company, add four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, plus a **CNAME** record for `www` pointing to `USERNAME.github.io`.
4. DNS can take up to 24 hours. When GitHub shows the domain as working, check **Enforce HTTPS**.

## Before you launch

- Replace the sample films (A Quiet Craft, Under the Lights, The Long Pour). They are made up to show the layout.
- Add your email address on the Inquire page (search for `[EMAIL ADDRESS]`) and the turnaround days on How we work (search for `[X]`).
- Point the Instagram and Vimeo links in the footer at your real accounts.
- The grey "FILM STILL" and "SHOWREEL STILL" boxes are placeholders for your own stills and the reel video.

## Updating later

Edit any file on GitHub with the pencil icon and commit, or upload a new version of a file with the same name. The site refreshes in about a minute.

## Search and sharing

- Every page ships fully rendered, so search engines and visitors without JavaScript see the real content. The interactive version takes over in the browser.
- Each page has its own title, description, canonical URL, share image (images/og-image.jpg) and schema.org structured data.
- `sitemap.xml` and `robots.txt` live at the site root. After a new upload, resubmit the sitemap in Google Search Console.
- Film pages (work/<film>.html) are only built and listed in the sitemap once a film is confirmed as real, published work.

## Performance and accessibility

- Fonts (fonts/) and the page script (js/petite-vue.js) are served from this site, with no third-party requests.
- The portrait ships as AVIF and WebP in three sizes, with a JPEG fallback. The logo is an optimized SVG.
- Keyboard: a skip link, a focus trap and Escape-to-close for the film viewer and phone menu, with focus returned afterwards.
- Motion is switched off for visitors who ask for reduced motion.
