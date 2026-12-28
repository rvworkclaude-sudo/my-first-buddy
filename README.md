# BuddyHub Offline — WFH Buddies

A build-free, offline-first Progressive Web App (PWA). No paid API, backend, account service, package manager or database is required. All app assets are included.

## Preview on your computer
Double-click **index.html** to try the interface in your browser. For installation and the service worker (offline cache), use the hosted HTTPS site. The app uses your browser's local storage, so treat a local-file preview and a hosted app as separate workspaces. Use Backup/Restore to transfer data.

## Publish for free with GitHub Pages
1. Create a free GitHub account at https://github.com if you do not already have one.
2. Create a **public** repository called `buddyhub`. Do not add private work records or backups.
3. Extract the ZIP. Upload the extracted files and the `icons` folder to the **root of the repository**, not the ZIP itself. Keep the filenames and folder structure. The root should contain index.html, styles.css, core.js, app.js, sw.js, manifest.webmanifest, icons/, README.md, and .nojekyll (if visible).
4. Commit the uploaded files to the main branch.
5. Open the repository's Settings, then Pages. Choose **Deploy from a branch**, select **main**, choose **/ (root)**, then Save. Wait until GitHub displays the published site link.
6. Open the HTTPS link, commonly `https://YOUR-USERNAME.github.io/buddyhub/`. The app has relative paths: it works in the repo subdirectory without any code changes or build command.

Do not commit time records, payslips, submissions, or backups to a public repository. GitHub hosts only the app files. Your local data never automatically uploads to GitHub.

## Install on Android
1. Open the HTTPS link using Google Chrome on your Android phone.
2. Tap the Chrome three-dot menu, then Install app or Add to Home screen. Or use the install control at the top of BuddyHub or under Settings.
3. Open the installed app while connected once and look for **Offline ready** in the top bar. Then try turning on airplane mode and reopening BuddyHub.
4. Clock in/out, read schedules, review payroll and save records offline. Data is saved automatically in the browser/PWA on that device.

The first visit, app updates, and installation require an internet connection. Offline caching and install availability depend on the browser. Do not clear browser storage or uninstall without a backup. If Android clears website data, the records may be lost.

## Set up your admin workspace
- Explore the demo workspace first, using **View as** to test the Buddy experience.
- Settings → Start fresh creates a blank workspace; a backup is downloaded first.
- Campaigns → New campaign: choose hourly, daily or flat shift rate and weekly, biweekly, semi-monthly or monthly cut-off. An optional Buddy rate override takes priority.
- Buddies → Add Buddy: assign one or several campaigns and a daily payable-hours limit.
- Schedules: create weekly shifts, repeated days, split shifts or time off. Copy weeks for recurring schedules.
- Payroll: select the dates/campaign, generate and check a payslip, then record payment or send it into the Buddy package. Print / Save PDF is available in the payslip view; Download saves a standalone HTML statement.
- Increments and deductions are in Incentives. Reports and Audit log provide CSV downloads.
- Back up after each cut-off using Settings → Backup JSON.

## Use multiple phones without a server
This app deliberately has no shared online database or live chat service. Each browser/device has its own workspace. Admin/Buddy modes are local roles, not secure server-enforced accounts. The clock uses the device's actual time and cannot prevent clock tampering. Imported work records require review.

1. On the admin device: Buddies → Package (or Data exchange → Send Buddy package). Download the JSON for a specific Buddy.
2. Send that JSON privately to the correct Buddy. They open the app on their phone, then Settings or Data exchange → Import Buddy package. Confirm the import.
3. The Buddy clocks in/out, sees their own schedule/pay, logs metrics, prepares correction/leave requests, and writes local messages.
4. Buddy: Data exchange → Download submission. Share that file privately with their admin.
5. Admin: Data exchange → Import submission. Review quantities and time records, approve requests, and generate payslips.
6. Admin: View payslip → Send to Buddy (queues the payslip). Export a new Buddy package, then send it to that Buddy, who imports it. This also delivers messages and revised schedules.

The import merges pending Buddy work for the same workspace, and prevents a submission overwriting an admin-edited or completed punch. It rejects submissions from other workspaces. Messages are delivered via package exchange, not instantaneously. No emails, bank transactions or automatic payments are initiated.

## Data backup and restore
- **Backup JSON** exports everything in this local workspace (including encrypted vault ciphertext). Keep the file privately in a safe place.
- **Restore JSON** validates the backup, asks for confirmation, downloads a backup of the currently open workspace, then replaces this device's data.
- A Buddy package is not a full backup; use the specific Import Buddy package action.
- A Buddy submission is not a full backup; use Import submission in the admin workspace.
- Data is stored per browser origin and deployment path; another browser, device, site URL or private browsing session has a different store. Use Backup/Restore to move data.
- Large files or browser storage policy may limit how much data the app can retain. Export backups regularly. The encrypted local vault requires a private passphrase, which cannot be recovered. Never share a vault passphrase.

## Payroll calculation assumptions
- Philippine time (UTC+8) and Philippine pesos.
- Actual completed time overlapping scheduled shifts is payable at the historical campaign rate stored with the punch. For unscheduled work, the recorded hours are payable, subject to the Buddy's daily cap. Overlap is flagged; duplicate time is not counted twice.
- Missing clock-out contributes zero hours until corrected. Late means more than 5 minutes after scheduled start. An overnight shift may extend into the next day.
- Daily pay is one amount per campaign/workday with payable time, shift pay is one flat amount per completed payable shift/punch. Hourly pay is payable hours × rate; each line is rounded to centavos. The daily limit is shared across campaigns.
- A payslip snapshots its figures. Paid slips are locked until explicitly marked unpaid. Sending queues the slip for the next package, not real-time delivery. Pay delays appear for campaign-specific payslips.
- Deductions/adjustments are manually entered; statutory tax, overtime/holiday rules, benefits, and actual transfers are not automated. Review and validate your policies before paying real Buddies.

## File list
- index.html: entry page
- styles.css: responsive UI and print layout
- core.js: data model, payroll and exchange logic
- app.js: interface, local saving and user workflows
- manifest.webmanifest: installation details
- sw.js: relative-path offline service worker
- icons/ : original application icon (192px, 512px and maskable)
- .nojekyll: optional GitHub Pages file

No programming required. Upload the ready-to-use files as-is.
