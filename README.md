# SAS People — HRIS Prototype

Frontend-only HRIS prototype for PT Samudra Arunika Shipping (SAS), a Surabaya-based inter-island cargo shipping company.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production build: `npm run build`.

## Current milestone: Dashboard

- Indonesian-language dashboard with headcount against ideal staffing, attendance, pending leave, certificates, and HR cost visualizations.
- Five role simulations in the top-right selector; visible navigation and dashboard content adapt by role.
- Light/dark mode and role selection persist in browser `localStorage`.
- Leave approval actions update local prototype state; report button opens the browser print view.
- Mock data lives in `src/data/mock.ts`; no backend, API, or authentication is used.

## Test this milestone

1. Start the development server and open the dashboard.
2. Switch roles (HR Admin, Direksi, Keuangan, Supervisor, Karyawan) and check the role label and available menu items.
3. Toggle dark mode, refresh, and confirm the preference remains.
4. Approve or reject the sample leave requests; the count should decrease, then show the empty state.
5. Change the reporting period and use “Unduh laporan” to preview the print dialog.
6. Resize to a narrow viewport and check the collapsible sidebar and bottom navigation.

## Scaling notes

Mock data and local state are intentionally isolated. Replace these with API-backed repositories and server-side authorization when integrating a real system. `localStorage` is only for prototype preferences; it is not suitable for sensitive employee records. No real employee personal information is included.
