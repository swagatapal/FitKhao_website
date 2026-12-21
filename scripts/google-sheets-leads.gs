/**
 * FitKhao website leads → Google Sheet.
 *
 * Setup (once):
 *  1. Create a Google Sheet (e.g. "FitKhao website leads").
 *  2. In the sheet: Extensions → Apps Script. Delete the sample code and paste this file.
 *  3. Project Settings (gear icon) → Script properties → Add property:
 *       SECRET = a long random string (the same value goes in the website's GOOGLE_SHEETS_SECRET)
 *  4. Deploy → New deployment → type "Web app":
 *       Execute as: Me      Who has access: Anyone
 *     Authorise when asked, then copy the Web app URL (ends in /exec).
 *  5. On the website server set:
 *       GOOGLE_SHEETS_WEBHOOK_URL=<that URL>
 *       GOOGLE_SHEETS_SECRET=<the same SECRET>
 *     and restart the site.
 *
 * The "Enquiries" and "Callbacks" tabs are created with headers on the first submission.
 * If you edit this script later, use Deploy → Manage deployments → Edit → New version,
 * so the URL stays the same.
 */
var SHEET_ID = "1XGbH-8TEZsLPyf0PojOIa_Oy8A3MncxVslxkkNJkIYI";

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "bad json" });
  }

  var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || body.secret !== secret) return reply({ ok: false, error: "unauthorised" });

  var name = body.sheet;
  var headers = body.headers;
  var values = body.values;
  if (["Enquiries", "Callbacks"].indexOf(name) < 0 || !headers || !values) {
    return reply({ ok: false, error: "bad request" });
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    // Works both when opened from the sheet (Extensions → Apps Script)
    // and as a standalone project created at script.google.com.
    var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SHEET_ID);
    var sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name);
      sh.getRange(1, 1, 1, headers.length)
        .setValues([headers])
        .setFontWeight("bold")
        .setFontColor("#ffffff")
        .setBackground("#245c36");
      sh.setFrozenRows(1);
    }
    // Store as plain text so phone numbers keep leading zeros / "+".
    var row = sh.getLastRow() + 1;
    sh.getRange(row, 1, 1, values.length).setNumberFormat("@").setValues([values]);
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
