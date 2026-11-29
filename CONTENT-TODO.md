# Content checklist

There are no placeholders on the site. Anything empty in the content files is hidden, and a section with nothing in it disappears. Fill something in and it shows up. Only add what is true.

## Done

- [x] Cover photo (`public/images/cover.png`) and About photo (`public/images/portrait.jpeg`)
- [x] Education 2023 to 2027, no minor degree
- [x] Tefora internship, May to June 2024
- [x] Email (hashim@tascbar.com) and LinkedIn. No Instagram, no message form
- [x] Timeline: joined IEEE (Sep 2023), IEDC (2023), SIGHT Secretary (Mar 2024), SIGHT Chair (Mar 2025), Tascbar (Apr 2025), IEDC Student Lead (2026), GateBuddy (Sep 2026)
- [x] Tascbar: tascbar.com, logo, team photos, ₹25 lakh+ net revenue, 16+ clients, 30+ projects, 7 in-house plus 25+ on a project basis
- [x] Case studies for all 10 projects, with screenshots for each
- [x] Education ERP marked "Not launched yet" · Goldenfork links to goldenforkfurniture.com · Zolution year 2025 · HeyFarmer "My contribution" removed
- [x] Community kept short: 400+ students taught (180+ tribal), Eu-Reka 2024 top 15 of 300+, IEDC lead with a 60-member execom, 2 startups mentored
- [x] Outside work intro in your words
- [x] Journal removed · personal projects section hidden until there's one to show

## Before launch

- [ ] **GitHub** profile URL, or leave it out → `site.socials.github`
- [ ] **Domain** (or the Vercel URL) → `NEXT_PUBLIC_SITE_URL`

## Optional, whenever you have it

These sections are hidden right now and appear as soon as they're filled in.

- [ ] **Tascbar story** in your words: how the team came together, how you found the first clients, what was hard, what you learned → `tascbar.journey` in `src/content/experience.ts`
- [ ] **GateBuddy** screenshots, and links once it launches (then set `status: "live"`)
- [ ] **Techspecto 3.0** photo and a line about what happened there → `public/images/impact/techspecto-3/`, `src/content/impact.ts`
- [ ] Real photos for **SmartAge** to replace the two stock photos (tagged "Stock photo")
- [ ] Photos of **IEDC** events or school sessions
- [ ] **Tefora** certificate scan and date → `tefora.certificate` and `certifications`
- [ ] Coursework and academic projects → `education.coursework`, `education.academicProjects` in `src/content/profile.ts`
- [ ] Any other certificates → `certifications`
- [ ] Projects you built yourself → `personalProjects` in `src/content/projects.ts`

## Where images go

Drop images into these folders and they appear automatically, sorted by file name. The first one is the cover. No code changes needed.

| What | Folder |
| --- | --- |
| A project | `public/images/projects/<project-slug>/` (e.g. `speedego/`, `gatebuddy/`) |
| Eu-Reka 2024 | `public/images/impact/eu-reka-2024/` |
| Techspecto 2.0 / 3.0 | `public/images/impact/techspecto-2/` · `techspecto-3/` |
| SmartAge · school sessions · tech events | `public/images/impact/smartage/` · `educational-outreach/` · `technical-events/` |
| IEDC | `public/images/impact/iedc/` |
| Talks | `public/images/impact/talks/` |
| Outside work photos | `public/images/impact/gallery/` |
| Tascbar team | `public/images/tascbar/team/` |
| Tascbar logo | `public/images/tascbar/logo.png` |
| About photo | `public/images/portrait.jpeg` |
| Homepage cover | `public/images/cover.png` |

Tips: every photo is shown at its own shape, so any size works. Website screenshots look best wide (desktop, about 1600px or more). JPG, PNG or WebP. If you swap an image, give the new file a new name, or the old one can show until caches clear. Files whose names start with `illustrative` get a "Stock photo" tag.
