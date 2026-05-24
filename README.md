# STM Journal

Aesthetic static trading journal built with HTML, CSS, and vanilla JavaScript.

## Features

- Dashboard KPIs: total trades, wins, losses, win rate, net R, profit factor, average R, max drawdown, current month result.
- Charts: equity curve, wins/losses, monthly R, pair R.
- Add/edit/delete trades.
- Dropdowns for pair, session, direction, setup, and mistake tags.
- Search/filter trade history.
- Auto-save using browser localStorage.
- Export styled Excel workbook with Dashboard, Trade Log, Summary, Inputs, and How to Use sheets.
- JSON backup/import.

## Important storage note

This is a static Vercel-friendly app. It saves data in the browser using localStorage.

That means:

- Same browser/device: your previous data stays visible when you come back days later.
- Different browser/device/incognito: the data will not appear unless you import a JSON backup.
- For cloud sync and login accounts, connect Supabase, Firebase, or another database later.

## Deploy on Vercel

1. Create a new folder named `stm-journal`.
2. Put these files inside it:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `vercel.json`
3. Push the folder to GitHub.
4. Go to Vercel > Add New Project > Import GitHub Repo.
5. Framework Preset: `Other`.
6. Deploy.

No build command is required.
