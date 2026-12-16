// Camp Meal Count Tracker - main Apps Script
// Paste Config.gs and this file into your Google Sheet Apps Script project.

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  createSheetIfMissing_(ss, CONFIG.sheetNames.counts,
    ["Date", "Camp", "Site", "Meal Type", "Food Preference", "Headcount",
     "Vendor", "Quantity Ordered", "Quantity Consumed", "Remarks"]);
  createSheetIfMissing_(ss, CONFIG.sheetNames.feedback,
    ["Date", "Employee ID", "Employee Name", "Camp", "Meal Type",
     "Food Preference", "Rating", "Comment"]);
  createSheetIfMissing_(ss, CONFIG.sheetNames.summary,
    ["Week", "Vendor", "Total Ordered", "Total Consumed", "Wastage",
     "Wastage %", "Good %", "Average %", "Poor %"]);
}

function createSheetIfMissing_(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Totals for one date: ordered, consumed, wastage per vendor.
function dailyTotals(dateString) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName(CONFIG.sheetNames.counts);
  const rows = sheet.getDataRange().getValues();
  const totals = {};
  for (let i = 1; i < rows.length; i++) {
    const rowDate = Utilities.formatDate(new Date(rows[i][0]),
      Session.getScriptTimeZone(), "yyyy-MM-dd");
    if (rowDate !== dateString) continue;
    const vendor = rows[i][6];
    if (!totals[vendor]) totals[vendor] = { ordered: 0, consumed: 0 };
    totals[vendor].ordered += Number(rows[i][7]) || 0;
    totals[vendor].consumed += Number(rows[i][8]) || 0;
  }
  return totals;
}

// Feedback percentages for a date range, e.g. feedbackStats("2026-01-01", "2026-01-07")
function feedbackStats(fromDate, toDate) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName(CONFIG.sheetNames.feedback);
  const rows = sheet.getDataRange().getValues();
  const counts = { Good: 0, Average: 0, Poor: 0 };
  for (let i = 1; i < rows.length; i++) {
    const d = Utilities.formatDate(new Date(rows[i][0]),
      Session.getScriptTimeZone(), "yyyy-MM-dd");
    if (d < fromDate || d > toDate) continue;
    if (counts.hasOwnProperty(rows[i][6])) counts[rows[i][6]]++;
  }
  const total = counts.Good + counts.Average + counts.Poor;
  const pct = n => total ? Math.round(n * 1000 / total) / 10 : 0;
  return { total: total, goodPct: pct(counts.Good),
           averagePct: pct(counts.Average), poorPct: pct(counts.Poor) };
}

// Email today's totals to the HR team. Schedule with a time trigger.
function emailDailySummary() {
  const today = Utilities.formatDate(new Date(),
    Session.getScriptTimeZone(), "yyyy-MM-dd");
  const totals = dailyTotals(today);
  let body = "Meal count summary for " + today + "\n\n";
  Object.keys(totals).forEach(vendor => {
    const t = totals[vendor];
    body += vendor + ": ordered " + t.ordered + ", consumed " + t.consumed +
            ", wastage " + (t.ordered - t.consumed) + "\n";
  });
  MailApp.sendEmail(CONFIG.summaryEmails.join(","),
    "Daily Meal Count Summary - " + today, body);
}
