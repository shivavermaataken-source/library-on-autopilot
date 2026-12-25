# Library On Autopilot — Enterprise SaaS Dashboard

Standalone multi-tenant study library management dashboard rebuilt from the Google Sites embed with all views, calculators, workflows, and bug fixes completed.

## Features
- **Multi-Tenant Auth Gate**: Owner Sign In, Owner Registration (with Super Admin approval workflow), and Student Self-Service Portal.
- **3-Way Language Switcher**: English (`EN`), Hindi (`हिं`), and `Hinglish`.
- **Overview & Profit Analytics**: Real-time KPI cards, interactive Revenue vs Expenses vs Net Profit chart, editable Rent/WiFi/Bijli/Custom expenses, and 4-month rolling P&L growth comparison & backup.
- **Live Seat Map**: Configurable capacity (`1–500` seats), shift filters (`All`, `Full-Day`, `Morning`, `Evening`, `Night`), color-coded Paid/Due/Available status tiles, and hover tooltips.
- **Pro-Rata Fee Calculator**: Local-timezone date calculation for remaining days in the month, direct seat assignment, and WhatsApp quote sharing.
- **Fee Due & WhatsApp Automation**: 1st & 4th Tarikh rule toggles, one-click monthly due cycle trigger, Mark Paid workflow, printable/PDF digital receipts, and WhatsApp invoice links.
- **Broadcast Hub**: Quick notice templates (Fee Due, Holiday, WiFi) with broadcast history log and WhatsApp sharing.
- **Student Registry & Profile Drawer**: Searchable directory with guardian/emergency details, ID verification tracking, WhatsApp/call quick actions, payment history, and CSV export.
- **Student Chat & Subscription Requests**: Built-in owner ↔ student messaging and owner-approved renewal request workflow.
- **Branding, Security & Audit**: Library logo upload (auto-resized for storage efficiency), salted SHA-256 passwords, optional webhook sync, audit feed, and tenant JSON backup/restore.

## Usage Notes
- Triple-tap the brand logo (or press `Ctrl+Shift+A`) to open the **Super Admin Console** to approve newly registered library accounts, manage expiry dates, or rotate the 6-digit control key.
- Initial default control key: `849206` (stored as a SHA-256 hash; rotate it in the Super Admin Console).
- **Important**: Because this site is deployed statically on GitHub Pages, all tenant records, accounts, and chats are stored client-side in your browser's `localStorage` / `sessionStorage`. Use **Audit & Backup → Backup JSON / Export CSV** regularly to back up your data or move it across devices.
