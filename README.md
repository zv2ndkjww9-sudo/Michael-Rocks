# Michael Rocks! — Uncle Mike's Elvis page

This folder is the whole website. Everything uses relative links, so it works at
`https://<your-github-name>.github.io/elvis/`.

## What's inside

| File / folder | What it is |
|---|---|
| `index.html` | Homepage: the M icon, "Michael Rocks!" and the big ELVIS tile |
| `elvis/index.html` | Elvis main page: ELVIS banner, big photo, PICTURES and SONGS & VIDEOS cards |
| `elvis/photos.html` | 50 guitar photos + 100 Elvis photos, tap any photo for full screen |
| `elvis/videos.html` | 50 video buttons (Hound Dog first, Blue Suede Shoes second), plays inside the page |
| `elvis/images/guitars/` | g01.jpg – g50.jpg |
| `elvis/images/elvis/` | e01.jpg – e100.jpg |
| `assets/` | The M icons, iPad home-screen icon, and fonts |
| `styles.css`, `manifest.json` | Look and feel, and the home-screen app settings |

No audio clip is included (on hold for now).

---

## Put it online with GitHub Pages (about 10 minutes)

You only need a web browser. No coding.

### Step 1 — Make a free GitHub account
1. Go to **https://github.com** and click **Sign up**.
2. Pick a username. It becomes part of the web address, for example
   `robert-fontana` gives `robert-fontana.github.io/elvis`.

### Step 2 — Create a repository (a folder on GitHub)
1. Click the **+** at the top right, then **New repository**.
2. **Repository name:** type `elvis`
3. Choose **Public** (GitHub Pages is free for public repositories).
4. Tick **Add a README file**.
5. Click **Create repository**.

### Step 3 — Upload the website files
1. Unzip `michael-rocks-site.zip` on your computer. You get a folder called `site`.
2. Open the folder `site` so you can see what's **inside** it:
   `index.html`, `styles.css`, `manifest.json`, `README.md`, `assets`, `elvis`.
3. On GitHub, in your `elvis` repository, click **Add file**, then **Upload files**.
4. Select everything inside `site` (the files **and** the `assets` and `elvis` folders)
   and drag it onto the GitHub page. Upload the **contents**, not the `site` folder itself,
   so `index.html` ends up at the top level of the repository.
5. Wait until all files finish uploading (the photos are about 26 MB, so give it a minute).
6. Click the green **Commit changes** button.

### Step 4 — Turn on GitHub Pages
1. In the repository, click **Settings** (top menu).
2. In the left menu click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
5. Wait 1–3 minutes and refresh the page. GitHub shows
   **"Your site is live at https://<your-username>.github.io/elvis/"**.
6. Open that link to check it works.

### Step 5 — Put it on Mike's iPad home screen
1. On the iPad, open the link in **Safari**.
2. Tap the **Share** button (the square with an arrow pointing up).
3. Scroll down and tap **Add to Home Screen**.
4. The name shows as **Michael Rocks!** with the gold M icon. Tap **Add**.
5. Now Mike just taps the M icon on his home screen. It opens full-screen like an app.

---

## Updating the site later
- To replace a photo or file: open the repository on GitHub, go into the folder,
  click **Add file → Upload files**, upload the new file **with the same name**,
  and click **Commit changes**. GitHub swaps the old file for the new one.
- To change a page: click the file (for example `index.html`), click the pencil
  icon, edit, then **Commit changes**.
- Changes usually show up within a few minutes. The iPad shortcut uses the same
  address, so Mike doesn't need a new icon. If the iPad shows the old version,
  close the app completely and open it again.

## Adding another artist later
On the homepage, copy the `<a class="artist-tile" ...> ... </a>` block inside
`<div class="artist-grid">` and paste it right after, then change the photo,
the name and the link. The tiles center themselves automatically.

## Photo credits
Photos come from Wikimedia Commons. The ones under Creative Commons licenses are
credited in the small **Photo Credits** button at the bottom of the Pictures page.
This is a private family page; please don't sell or advertise it.
