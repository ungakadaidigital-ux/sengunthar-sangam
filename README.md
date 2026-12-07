South India Sengunthar Mahajana Sangam — Website
A bilingual (Tamil/English), multi-page, responsive website for the South India Sengunthar Mahajana Sangam, Chennai. Pure HTML/CSS/JS — no build step required.
Structure
index.html              Home
about.html               About Sangam
history.html             History
vision-mission.html      Vision & Mission
leadership.html          Leadership Team
membership.html          Membership (registration form)
events.html               Events & News
gallery.html               Gallery (filterable)
publications.html          Publications / Digital Archive
services.html               Community Services, Youth/Women Wings, Chapters, Donation
contact.html                Contact (map + form)
maligai.html                Sengunthar Maligai (room rentals, booking request)
mithiran.html               Sengunthar Mithiran (monthly magazine, PDF reader, subscription)
partials/header.html        Shared nav (loaded via fetch)
partials/footer.html        Shared footer (loaded via fetch)
assets/css/style.css        Design system + all page styles
assets/js/script.js         Language toggle, nav, reveal animations, forms
Deploying to GitHub Pages
Create a new GitHub repository (e.g. sengunthar-sangam).
Push this folder's contents to the repo root (or to a docs/ folder).
In the repo: Settings → Pages → Source → select the branch (and /root or /docs) → Save.
Your site goes live at https://<username>.github.io/<repo-name>/.
No build tools, npm, or server are required — this is a static site.
Language toggle
Every piece of text is wrapped in two spans:
<span class="lang-ta">தமிழ் உரை</span><span class="lang-en">English text</span>
script.js sets data-lang="ta" or data-lang="en" on <body> and CSS shows only the matching span. The choice is remembered via localStorage across all 11 pages. Tamil is the default language.
What to replace before going live
Photos: all images currently use placehold.co placeholder blocks. Replace <img> src attributes with real photos in assets/img/.
Office bearer names/photos (leadership.html): sample names — replace with the actual current committee.
Address/phone/email: phone number is partially masked (XXXX) — fill in the real number in partials/footer.html and contact.html.
Google Map: the embed in contact.html searches "Armenian Street, Parrys, Chennai" by text. For pinpoint accuracy, replace the src with an embed URL generated from Google Maps for the exact building.
Forms (membership, donation, contact): these are front-end demo forms that show a success message but do not send data anywhere yet. Wire them to a backend, form service (e.g. Formspree, Google Forms), or a payment gateway (Razorpay/UPI) for donations before launch.
Documents (publications.html): links are placeholders — add real PDFs to assets/documents/ and update the href attributes.
Accessibility & SEO notes already built in
Skip-to-content link, visible focus states, prefers-reduced-motion support.
Semantic headings, alt text on all images, ARIA labels on icon-only controls.
Per-page <title> and <meta name="description"> for SEO.
Fully responsive from ~320px mobile up to desktop.
Adding magazine issues (Sengunthar Mithiran)
Name the PDF mithiran-YYYY-MM.pdf (e.g. mithiran-2027-01.pdf).
Upload it to assets/magazine/.
In mithiran.html, copy one .issue-card, update the title, cover image and the data-read-pdf / download paths.
Note: PDFs in a public GitHub repo are publicly downloadable. For subscriber-only access, a backend (e.g. Supabase auth + storage) is needed.
Not included on purpose
Matrimony and jobs are being built separately as "Sengunthar Connect" and are not part of this site.
