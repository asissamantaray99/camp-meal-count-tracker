# Camp Meal Count Tracker

A free, open-source toolkit for HR and camp administration teams who manage
daily meal counts for a large workforce across multiple camps and sites.

Built from real operations experience: when hundreds of technicians eat at
different camps, sites and meal times, manual counting wastes food and money.
This project gives you a simple system to collect counts, compare them with
vendor quantities, and track food feedback, using Google Sheets and Apps Script.
No paid software needed.

## What it does

- Daily meal count entry per camp, site, meal type and food preference
- Vendor quantity comparison: ordered vs actually consumed
- Food feedback log with Good / Average / Poor ratings and comments
- Weekly summary dashboard with wastage and feedback percentages
- Email summary of the day's counts to the HR team

## Who it is for

- HR and administration teams in construction, facilities and manpower companies
- Camp bosses and catering coordinators
- Anyone replacing paper registers and WhatsApp counts with a simple system

## Quick start

1. Copy the templates in the `templates/` folder into a Google Sheet.
2. Open Extensions, then Apps Script, and paste the code from `apps-script/`.
3. Set your camp names, vendor names and email list in `Config.gs`.
4. Run `setupSheets()` once. Start entering daily counts.

Full guide: see `docs/setup-guide.md`.

## Templates

- `templates/daily-meal-count.csv` - one row per camp, meal and preference
- `templates/food-feedback.csv` - employee feedback entries
- `templates/vendor-summary.csv` - vendor wise ordered vs consumed

## Roadmap

- [ ] Power Automate flow examples for Microsoft Forms
- [ ] WhatsApp count collection format
- [ ] Multi-language feedback form (English, Hindi, Urdu, Malayalam)
- [ ] Monthly cost saving report

## Contributing

Issues and pull requests are welcome. If you use this in your camp or company,
please open an issue and tell us how it helped. Real usage stories help the
project grow.

## License

MIT. Free to use, copy and modify.
