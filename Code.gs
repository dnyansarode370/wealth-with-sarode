/**
 * Wealth With Sarode - Google Apps Script lead capture backend
 * 1. Create a new Google Sheet.
 * 2. Extensions > Apps Script.
 * 3. Paste this file into Code.gs and save.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Copy the Web app URL ending in /exec into SCRIPT_URL in index.html.
 *
 * This endpoint stores enquiry details in the spreadsheet.
 * Do not collect policy numbers, identity documents, bank details or sensitive data.
 */
const SHEET_NAME = "Website Leads";

function doPost(e) {
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    const required = ["firstName", "lastName", "phone", "email", "ageGroup", "goal", "consent"];
    for (const key of required) {
      if (!String(p[key] || "").trim()) {
        return output({ ok: false, message: "Missing required field: " + key });
      }
    }

    const phone = String(p.phone).replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return output({ ok: false, message: "Invalid mobile number" });
    }
    if (String(p.consent) !== "Yes") {
      return output({ ok: false, message: "Consent is required" });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      if (!ss) throw new Error("No spreadsheet is bound to this Apps Script project.");
      let sheet = ss.getSheetByName(SHEET_NAME);
      if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow([
          "Timestamp", "First Name", "Last Name", "Contact Number",
          "Email Address", "Age Group", "Interested In", "Language",
          "Consent", "Source"
        ]);
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([
        new Date(),
        safeCell(p.firstName),
        safeCell(p.lastName),
        phone,
        safeCell(p.email),
        safeCell(p.ageGroup),
        safeCell(p.goal),
        safeCell(p.language),
        "Yes",
        safeCell(p.source || "Website")
      ]);
    } finally {
      lock.releaseLock();
    }
    return output({ ok: true });
  } catch (err) {
    console.error(err);
    return output({ ok: false, message: "Unable to save enquiry" });
  }
}

function safeCell(value) {
  const s = String(value || "").trim().slice(0, 500);
  // Prevent spreadsheet formula injection.
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function output(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
