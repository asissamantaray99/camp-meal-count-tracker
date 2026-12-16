# Setup Guide

## 1. Create the Google Sheet
Create a new Google Sheet named "Camp Meal Count Tracker".

## 2. Add the Apps Script code
Open Extensions, then Apps Script. Delete the default code.
Create two files, `Config.gs` and `Code.gs`, and paste the code from the
`apps-script/` folder of this repository.

## 3. Configure
Edit `Config.gs`: your camp names, vendor names, food preferences and the
email addresses that should receive the daily summary.

## 4. Run setup
Run the `setupSheets()` function once and allow the permissions.
Three sheets are created: Daily Meal Count, Food Feedback, Weekly Summary.

## 5. Daily use
- Camp in-charge enters headcount before each meal.
- After the meal, enter quantity consumed.
- Collect a few food feedback entries every day, real comments from employees.
- Review the weekly summary with vendors. Wastage above 3 percent means
  ordered quantity should come down.

## 6. Automatic email (optional)
In Apps Script, open Triggers and add a daily time trigger for
`emailDailySummary()` in the evening.

## Tips from real operations
- Count by food preference, not just total headcount. Preference mismatch is
  the biggest hidden cause of wastage.
- Keep feedback honest. A small percentage of Average and Poor with real
  comments is more useful than 100 percent Good.
- Share the weekly summary with vendors. When vendors see the numbers,
  quality improves on its own.
