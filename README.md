# Hyphal Homes

[hyphal.homes](https://hyphal.homes/) is a single-page static site for fungal design, home goods and materials research. The current release collects product interest, project inquiries and proposals to host demonstrations.

## Project status

| Area | Current behavior | Next milestone |
| --- | --- | --- |
| Objects | Three illustrated cards feed the release form. | Add a featured piece when its photos, listing and inventory are ready. |
| Materials | Growth, Pattern and Craft introduce spalted wood. The project form covers wood and composites. | Reserve pigment comparisons and sample photography for future material pages. |
| Dwellings | South Texas installations are in planning. A mycelium wall is one possible demonstration. | Add venue and date details once confirmed. |
| Email | Formspark records requests and topic preferences. Follow-up is manual. | Connect a mailing service before automating release announcements. |
| Store | The hero’s **Get updates** button opens the release form. The Square link is commented out. | Enable checkout when the first listing is available. |

## Local development

Serve the repository root with any static HTTP server. There is no build step or package installation.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). Use `node --check assets/js/main.js` for a quick syntax check if Node.js is installed.

**Local forms use the production endpoint by default.** To exercise validation without sending data, add `data-preview` to the opening `<body>` tag in a local copy and keep JavaScript enabled. The handler will display a preview message before any request. Remove the attribute before deployment. To test delivery states, use a mock response or a separate test endpoint.

## Code and assets

The site uses the BootstrapMade UpConstruction template, Bootstrap 5.3.8 CSS, Bootstrap Icons 1.13.1 and vanilla JavaScript. Fonts and visual assets are served locally.

| Path | Responsibility |
| --- | --- |
| `index.html` | Metadata, GA4 setup, navigation, copy, inline hero artwork, material notes, inquiry fields and links |
| `assets/css/main.css` | Typography, layout, breakpoints, selected states, grain effects, animation and reduced motion |
| `assets/js/main.js` | Mobile menu, section reveals, wood study, card selections, form routing, submission and analytics events |
| `assets/img/` | Living Arch mark, Spalted House mark, icons, illustrations, grain texture and photographs |
| `assets/fonts/` | Manrope and Cormorant Garamond WOFF files with license notices |
| `assets/vendor/` | Bootstrap CSS and Bootstrap Icons styles and fonts |

### Common changes

- **Object categories.** Match the card and checkbox `data-topic` values. The current keys are `lighting`, `plates` and `art`. Public demos use `events` in the form only. The checkbox value is the label sent to Formspark.
- **Spalted wood.** Each topic button links to a paragraph inside `#study-note` through `aria-controls`. The pressed state determines which note is visible. All three paragraphs share a grid cell to keep the panel height stable. The button’s `data-tone` changes only the adjacent Spalted House artwork on `.wood-sample`. Update the artwork colors in CSS independently of the note text.
- **Photography.** Update both the WebP source and PNG fallback for `hero`, `composite`, `concept` or `farm`. Check the crop, intrinsic dimensions and alt text. The social preview uses `hero.png`.
- **Store launch.** Find the commented Square link in `#hero`. Check the destination and replace **Get updates** in the hero with the shop link. Keep the object cards connected to release updates. When a dedicated store opens, change the shop URL in that same anchor.

## Inquiry routing

The buttons and links use `data-route`. The `routes` object in `main.js` supplies the heading, submit label, email subject suffix and success message. The form disables inactive fields and keeps their drafts while visitors change routes.

| Route | Required fields | Optional fields | GA4 event |
| --- | --- | --- | --- |
| `updates` | Email | Product categories and public demos | `release_interest` |
| `project` | Name, email, focus, project description | Organization | `generate_lead` |
| `demo` | Name, email, city or region, format, venue and audience | Timing | `generate_lead` |

- **Formspark.** The `#inquiry-form` action points to `https://submit-form.com/xzh7SW6Oh`. The script posts JSON with a route-specific subject. An empty topic selection requests all releases and public demos. Failed requests keep the entered values for retry.
- **Analytics.** GA4 measurement ID `G-RZJ529WDTC` loads on `hyphal.homes` and `www.hyphal.homes`. The submission handler records a conversion event only after an HTTP success response. It passes the route as `inquiry_type` and excludes visitor-entered values.
- **Direct contact.** Update both the HTML and JavaScript error message if [contact@hyphal.homes](mailto:contact@hyphal.homes) changes.

## Release checklist

- [ ] Check the mobile menu, keyboard focus, section anchors and reduced-motion behavior.
- [ ] Select Growth, Pattern and Craft with a keyboard. Confirm the graphic changes to teal, black and pink respectively. The framed note should update without changing its background or shifting the layout.
- [ ] Check that **Get updates** opens the First releases form. Select two object cards, continue to signup and remove one selection in the form. Confirm both areas stay in sync.
- [ ] Test all three routes with mock responses. Verify required fields, hidden field exclusion, retry behavior and one event per successful submission.
- [ ] Confirm production form settings, canonical URL and image paths. Keep local test pages and preview flags out of the release.
- [ ] Publish `index.html` and `assets/` together from the site root. Preserve the existing domain and hosting configuration.
- [ ] Check the deployed site on mobile and desktop. If a release breaks the page, revert the release commit and redeploy the matching assets.
