# Wealth With Sarode - new website starter

## Files
- `index.html` — complete responsive website with English, Marathi and Hindi.
- `Code.gs` — Google Apps Script endpoint for saving enquiries to Google Sheets.

## Existing asset folder
The HTML currently tries these image paths:
- `asset/Logo.png` (fallback: `assets/Logo.png`)
- `asset/advisor.jpg` (fallback: `assets/advisor.jpg`)

Keep your existing asset folder. If your advisor photo has a different filename, update the `src` on the two advisor `<img>` elements in `index.html`.

## Publish the website
1. Keep your existing `asset` folder in the repository.
2. Upload `index.html` to the repository root (same level as the asset folder).
3. Commit to the branch configured in GitHub Pages.
4. Open the GitHub Pages URL and hard-refresh with Ctrl+F5.

## Connect the lead form (Google Sheets)
1. Create a Google Sheet in your Google account.
2. Open Extensions > Apps Script.
3. Replace the editor contents with `Code.gs` from this package and save.
4. In Apps Script choose Deploy > New deployment > Web app.
5. Set Execute as: Me. Set Who has access: Anyone. Deploy and authorise the script.
6. Copy the Web app URL ending in `/exec`.
7. In `index.html`, find:
   `const SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";`
   Replace the placeholder with your actual `/exec` URL.
8. Commit the updated `index.html` to GitHub and test a sample enquiry. Confirm a row appears in the Google Sheet.

The frontend uses `fetch(..., mode: "no-cors")` for Apps Script compatibility. Browsers do not expose the Apps Script response in this mode, so the page shows a submission confirmation after the request is sent; verify the first test by checking the Google Sheet.

## Important
- Social profile URLs are set to the `@wealthwithsarode` handle pattern. If your actual channel/page URLs differ, update the three social `href` values.
- This is an independent advisor website, not LIC's official website.
- Claims such as 486+ families and 100% historical claim record are supplied by the advisor. The page labels the claim record as historical and not a guarantee.
- Plan categories are goal-based descriptions. Kanyadaan and child-marriage planning are not represented as official LIC product names. Product availability and terms must be verified against current LIC brochures.
