# Md Prottoy Bhuyian — portfolio website

A one-page portfolio built with plain HTML, CSS and JavaScript. There is no build step.
All text and images live in `/content` and `/assets/uploads`, and you edit them from a
browser at `/admin`. You never need to touch the code.

## What is in this folder

| Path | What it is |
| --- | --- |
| `index.html` | The page. The hero (name, headline, summary) is written here so it shows instantly. |
| `content/*.json` | Every piece of text on the site. The admin panel edits these files. |
| `assets/css/style.css` | The design: colours, fonts and spacing are variables at the top. |
| `assets/js/main.js` | Reads `/content` and builds the page; modals, lightbox, form. |
| `assets/img`, `assets/files` | Headshot, share image, icons; CV and ExcelMania downloads. |
| `assets/uploads` | Everything you upload from the admin panel lands here. |
| `admin/` | The admin panel (Decap CMS) and its settings (`config.yml`). |
| `netlify.toml`, `robots.txt`, `sitemap.xml`, `404.html` | Hosting settings, search-engine files, error page. |

## Step 1: Put the code on GitHub

1. The code is already in your GitHub repository. Make sure the finished site is on the **`main`** branch
   (merge the working branch into `main` on github.com: **Pull requests → New pull request → Merge**).

## Step 2: Deploy on Netlify

1. Go to <https://app.netlify.com> and sign up with your GitHub account.
2. Click **Add new site → Import an existing project → GitHub** and choose this repository.
3. Leave **Build command** empty. Set **Publish directory** to `.` (a single dot). Branch: `main`.
4. Click **Deploy**. After about a minute you get an address like `random-name-123.netlify.app`.
5. Rename it: **Site configuration → Change site name** and type `prottoy-bhuyian`.
   Your site is now `https://prottoy-bhuyian.netlify.app`.

> If that name is taken and you pick another one, replace `prottoy-bhuyian.netlify.app` with your
> real address in these five files: `index.html`, `robots.txt`, `sitemap.xml`, `admin/config.yml`
> and `content/site.json`. (On github.com open each file, click the pencil, edit, commit.)

## Step 3: Switch on the login (Identity and Git Gateway)

1. In Netlify open your site, then **Site configuration → Identity → Enable Identity**.
2. Under **Registration preferences** choose **Invite only**. Nobody else can sign up.
3. Scroll to **Services → Git Gateway** and click **Enable Git Gateway**.
   This lets the admin panel save your edits to GitHub.

> Netlify now labels Identity as a legacy feature. It still works. If you cannot find it in your
> dashboard, tell me and the login can be switched to another free service (for example DecapBridge)
> by changing a few lines in `admin/config.yml`.

## Step 4: Invite yourself

1. Still in **Identity**, click **Invite users** and enter your own email address.
2. Open the email, click **Accept the invite**. It opens your site and moves you to `/admin`.
3. Choose a password. You are the only user.

## Step 5: Log in at /admin

1. Go to `https://prottoy-bhuyian.netlify.app/admin/`.
2. Click **Login with Netlify Identity** and enter your email and password.
3. On the left you see five groups: Hero and site settings, About, Roles/case studies/projects,
   Certificates and photos, Contact.

How editing works: open a file, change something, click **Publish**. Netlify rebuilds the site
in about a minute, then refresh the page to see the change.

**Live preview:** while you edit, the right-hand half of the screen shows your real site with your
unsaved changes, scrolled to the section you are editing (marked with a maroon line on the left).
Nothing goes live until you click **Publish**. Use the eye icon to hide or show the preview.

- **Hide an item** without deleting it: switch off **Visible on site**.
- **Reorder** items: drag them by the handle on the left of each list row.
- **Bold text**: wrap words in two asterisks, like `**TEDx SUST**`.
- **Replace your headshot or CV**: see "Update your CV" below.
- **Add a screenshot or file to a case study**: *Case studies* → open the case → *Screenshots* or *Downloads*.
- Change the **Last updated** date in *Site settings* whenever you edit the site.

## Step 6: Add a certificate

1. In `/admin` open **Certificates and photos → Certificates**.
2. Click **Add certificates**.
3. Click **Choose an image**, upload a JPG or PNG (keep it under 500 KB), and select it.
4. Fill in **Title**, **Issuer**, **Year** and, if you have one, a verification **Link**.
5. Click **Publish**. Wait about a minute and refresh your site.
   The Certificates section and its menu link appear automatically once there is one item.

Event photos work the same way under **Event photos**.

## Add a design to Design Work

The Design Work section and its menu link stay hidden until you add your first design.

1. In `/admin` open **Design work, certificates and photos → Design work**.
2. Click **Add designs**.
3. Fill in **Title**, **Category** (for example Poster, Social media, Presentation), **Year** and,
   if you like, **Tools** (for example Canva).
4. **Cover image** → **Choose an image** → **Upload** → pick the file → **Choose selected**.
   Use a JPG or PNG about 1600 px wide and under 500 KB.
5. Write a **Short description**: what it was for and what you did.
6. Optional: under **More images** click **Add more images** for extra pages or versions.
7. Optional: **Case file** → upload a PDF that explains the work (brief, process, result).
   A "Download case file" button appears on the card and in the viewer.
8. Optional: **Link** to the full project (Behance, Canva, Google Drive), starting with https://
9. Check the preview on the right, then click **Publish**.

Filter buttons appear on the site once your designs use two or more categories.
Drag designs in the list to change their order.

## Add videos and reels to a design

Do not upload big videos (anything over about 10 MB) to the site itself: GitHub refuses single files
over 100 MB, and large videos would use up the site's free bandwidth. Put them on a video site instead,
and paste the link. They still play inside your portfolio.

1. Upload the video to **YouTube** (as a Short or a normal video). Set it to **Public** or **Unlisted**
   (Unlisted means only people with the link can find it). Copy the link from **Share**.
   Vimeo links and Google Drive links (shared as "Anyone with the link") work too.
2. In `/admin` open **Design work**, open or add the design, and scroll to **Videos and reels**.
3. Click **Add videos and reels**, paste the link into **Video link**, and write a **Caption**.
4. Leave **Vertical video (reel or Short)** on for reels; switch it off for wide videos.
5. Publish. The card shows a play button; clicking it plays the video in the viewer.

- YouTube videos bring their own thumbnail. For Vimeo, Drive or Instagram, add a **Thumbnail image**.
- **Instagram or Facebook reels** cannot play inside other sites. Paste the link anyway and add a
  thumbnail: the viewer shows the picture with a **Watch on Instagram** button.
- A very short MP4 (under 10 MB) can be uploaded directly in **Or upload a short clip**.
- A design can be video only: the cover image is optional.

## Add start and end dates to your roles

1. In `/admin` open **Roles, case studies, projects → Campus Impact (roles)** and open a role.
2. Pick **Start month** and **Start year**.
3. If you still hold the role, set **Status tag** to **Current** and leave the end empty:
   the site shows "January 2025 – Present · 1 year 11 months", and the length updates by itself.
4. If the role has ended, set **Status tag** to **Past** and pick **End month** and **End year**:
   the site shows "March 2024 – August 2024 · 6 months".
5. Publish. Dates appear under the organisation name; a role without a start year shows no dates.

## Add a location to a role

Open the role in **Campus Impact (roles)** and type it in **Location**, for example "SUST, Sylhet",
"Remote" or "Dhaka (hybrid)". It shows next to the dates with a pin icon.

## File buttons: show your work in any section

Every file or link you add becomes one button. With no files, no button shows.

1. Open the item you want to attach work to. **Files and links** is on every item in:
   Campus Impact (roles), Case studies, Design work, Projects, Skills (inside each skill),
   Competitions, Extracurricular, Education and Research interests.
2. Under **Files and links** click **Add files and links**.
3. Type the **Button text**, for example "View sales dashboard".
4. Either upload a **File** (image, PDF, Excel…, under 10 MB) or paste **Or a link**
   (Power BI, Tableau, Google Drive, GitHub).
5. Add as many as you like: one button each. Publish.

What a click does: an **image** opens in the site's viewer; a **PDF** or a **link** opens in a new tab;
an **Excel, Word, PowerPoint or other file** downloads. On a skill, the buttons appear under
"Work samples" in that skill's card, and the skill's chip gets a small document icon.

## Add logos to your Campus Impact roles

1. Save each organisation's logo as a **square PNG**, about 200 x 200 px, ideally with a transparent
   or white background (from their website, Facebook page or official materials).
2. In `/admin` open **Roles, case studies, projects → Campus Impact (roles)**.
3. Open a role, find **Logo**, click **Choose an image** → **Upload** → pick the file → **Choose selected**.
4. Repeat for the other roles, then **Publish**. Roles without a logo simply show none.

## Add a file or screenshot to a case study

1. Open **Roles, case studies, projects → Case studies** and expand the case.
2. **Screenshots → Add screenshots** → upload the image and describe it in a few words.
3. **Downloads → Add downloads** → write the button text (for example "Download slides (PDF)")
   and upload the file.
4. Publish. The pop-up for that case shows the screenshot and a download button.

## Update your CV

1. Save your new CV as a PDF. A clear name helps, for example `Prottoy_Bhuyian_CV.pdf`.
2. In `/admin` open **Hero and site settings → Profile (hero, headshot, CV)**.
3. Under **CV file (PDF)** click **Choose different file** → **Upload** → pick the PDF → **Choose selected**.
4. Click **Publish**. Every Download CV button on the site (header, hero, footer) now gives the new file.
5. After about a minute, open the site and click **Download CV** to check it is the new version.
   If the old one still opens, refresh the page once (your browser may have kept the old copy).

Your headshot is replaced the same way, in the **Headshot** field of the same file.
When your CV changes, also check that the site still matches it: roles in *Campus Impact (roles)*,
numbers in *Proof bar*, and the Last updated date in *Site settings*.

## Step 7: Check a contact-form submission

1. Open your live site, fill in the contact form and send a test message.
   You should see "Thank you. Your message has been sent…".
2. In Netlify open **Forms**. You will see a form called **contact**; click it to read messages.
   (If the Forms page asks you to **Enable form detection**, do that and then redeploy once:
   **Deploys → Trigger deploy → Deploy site**.)
3. To get an email for each message: **Forms → Form notifications → Add notification → Email notification**.

## Placeholders to review

- **Site address**: `prottoy-bhuyian.netlify.app` is assumed (see Step 2).
- **ExcelMania dashboard screenshot**: add it in the case study's *Screenshots* list.
- **IPESPHERE "What I learned"**: three draft points for you to refine.
- **"How I work with AI" lines** (Skills): drafted from your brief; reword them in your own voice.
- **Role dates**: every role has an empty *Period* field you can fill in.
- **Certificates, Event photos and Design work**: empty, so these sections are hidden until you add items.

## Good to know

- Photos you upload are not compressed automatically. Resize large images before uploading
  (about 1600 px wide is plenty) so the site stays fast.
- To preview the site on your own computer, run `python3 -m http.server` in this folder and
  open <http://localhost:8000>. The admin login only works on the live Netlify site.
- Colours and fonts: edit the variables at the top of `assets/css/style.css`.
