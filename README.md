# Michael Rocks! — Uncle Mike's music page

This folder is the whole website. Everything uses relative links, so it works at
https://zv2ndkjww9-sudo.github.io/Michael-Rocks/ (or any other folder or web address).

## What's inside

| File / folder | What it is |
|---|---|
| index.html | Homepage: the M icon, "Michael Rocks!" and five big artist tiles (Elvis, Johnny Cash, Buddy Holly, Peter, Paul & Mary, Michael Bublé) |
| elvis/index.html | Elvis main page: ELVIS banner, big photo, PICTURES and SONGS & VIDEOS cards |
| elvis/photos.html | 50 guitar photos + 100 Elvis photos (150 total), tap any photo for full screen |
| elvis/videos.html | 50 video buttons (Hound Dog first, Blue Suede Shoes second), plays inside the page |
| elvis/images/guitars/, elvis/images/elvis/ | g01.jpg – g50.jpg, e01.jpg – e100.jpg |
| johnny-cash/index.html | Johnny Cash main page: banner, big photo, PICTURES and SONGS & VIDEOS cards |
| johnny-cash/photos.html | 25 guitar photos + 50 Johnny Cash photos (75 total) |
| johnny-cash/videos.html | 25 video buttons (Ring of Fire first), plays inside the page |
| johnny-cash/images/guitars/, johnny-cash/images/johnny-cash/ | g01.jpg – g25.jpg, a01.jpg – a50.jpg |
| buddy-holly/index.html | Buddy Holly main page: banner, big photo, PICTURES and SONGS & VIDEOS cards |
| buddy-holly/photos.html | 25 guitar photos + 50 Buddy Holly photos (75 total) |
| buddy-holly/videos.html | 25 video buttons (Peggy Sue on The Ed Sullivan Show first), plays inside the page |
| buddy-holly/images/guitars/, buddy-holly/images/buddy-holly/ | g01.jpg – g25.jpg, a01.jpg – a50.jpg |
| peter-paul-and-mary/index.html | Peter, Paul & Mary main page: banner, big photo, PICTURES and SONGS & VIDEOS cards |
| peter-paul-and-mary/photos.html | 44 guitar photos + 31 Peter, Paul & Mary photos (75 total) |
| peter-paul-and-mary/videos.html | 40 video buttons (Puff, The Magic Dragon first), plays inside the page |
| peter-paul-and-mary/images/guitars/, peter-paul-and-mary/images/peter-paul-and-mary/ | g01.jpg – g44.jpg, a01.jpg – a31.jpg |
| michael-buble/index.html | Michael Bublé main page: banner, big photo, PICTURES and SONGS & VIDEOS cards |
| michael-buble/photos.html | 44 on-stage photos + 31 Michael Bublé photos (75 total) |
| michael-buble/videos.html | 40 video buttons (Feeling Good first), plays inside the page |
| michael-buble/images/michael-buble/ | s01.jpg – s44.jpg, a01.jpg – a31.jpg |
| assets/ | The M icons, iPad home-screen icon, and fonts |
| styles.css, manifest.json | Look and feel, and the home-screen app settings |
| jukebox.js | Round Jukebox button on each artist's Pictures page. Plays that artist's songs one after another, audio only |
| .nojekyll | Tells GitHub Pages to serve every file exactly as uploaded |

Each artist page works the same way: the home button goes back to the homepage,
PICTURES opens the photo gallery (2 photos per row, tap one for full screen with
Prev / Next / Close and swipe), and SONGS & VIDEOS opens the video buttons, which
play inside the page with a big ✕ CLOSE button.

On each artist's Pictures page, a round Jukebox button plays that artist's songs one after another (audio only, no video on screen). Tap it again to stop. It is not on the homepage, the artist main pages, or the video pages.

---

## Put it online with GitHub Pages (about 10 minutes)

You only need a web browser. No coding.

### Step 1 — Make a free GitHub account
1. Go to https://github.com and click **Sign up**.
2. Pick a username. It becomes part of the web address.

### Step 2 — Create a repository (a folder on GitHub)
1. Click the **+** at the top right, then **New repository**.
2. **Repository name:** type Michael-Rocks
3. Choose **Public** (GitHub Pages is free for public repositories).
4. Tick **Add a README file**.
5. Click **Create repository**.

### Step 3 — Upload the website files
1. Unzip michael-rocks-site.zip on your computer. You get a folder called site.
2. Open the folder site so you can see what's **inside** it:
   index.html, styles.css, manifest.json, README.md, assets, elvis,
   johnny-cash, buddy-holly, peter-paul-and-mary, michael-buble.
3. On GitHub, in your repository, click **Add file**, then **Upload files**.
4. Select everything inside site (the files **and** the folders)
   and drag it onto the GitHub page. Upload the **contents**, not the site folder itself,
   so index.html ends up at the top level of the repository.
5. Wait until all files finish uploading (give it a minute).
6. Click the green **Commit changes** button.

### Step 4 — Turn on GitHub Pages
1. In the repository, click **Settings** (top menu).
2. In the left menu click **Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Under **Branch**, choose **main** and **/ (root)**, then click **Save**.
5. Wait 1–3 minutes and refresh the page. GitHub shows your live site address.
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
- To change a page: click the file (for example index.html), click the pencil
  icon, edit, then **Commit changes**.
- Changes usually show up within a few minutes. The iPad shortcut uses the same
  address, so Mike doesn't need a new icon. If the iPad shows the old version,
  close the app completely and open it again.

## Adding another artist later
On the homepage, copy an artist tile block inside the artist grid and paste it
right after, then change the photo, the name and the link. Then copy one of the
artist folders and swap in the new artist's photos and videos.

## Photo credits
Photos come from Wikimedia Commons. The ones under Creative Commons licenses are
credited in the small **Photo Credits** button at the bottom of each artist's
Pictures page. This is a private family page; please don't sell or advertise it.
