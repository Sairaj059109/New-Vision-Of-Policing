# Legacy Thane City Police Portal parity

This branch restores the old portal's navigation and overview patterns in the New Vision prototype while keeping the old repository untouched.

## Navigation carried over

- Overview
- Complaints & FIR workflow
- Case & investigation
- Station registers
- Beat & patrol
- Personnel & duty
- Courts & compliance
- Law & case-law library
- Topic PDF Library
- Document vault
- Leave management
- Tasks & deadlines
- Security & access
- User management
- Admin & audit

The new prototype also retains its Station e-Diary, e-Tapal, CP Office e-File and Traffic Command workspaces. The AI module and Integration Hub are intentionally excluded.

## Police station directory

The old portal reads the exact station directory from the Supabase table `police_stations` (columns `name` and `zone`). Those rows are not included in the GitHub repository source tree, so they cannot be copied from repository code alone.

To load the exact catalogue into this prototype:
1. Export `public.police_stations` from the old Supabase project as CSV with `name` and `zone` columns.
2. Open **Admin & audit** in the new prototype and import the CSV.
3. The catalogue is stored only in this browser's local storage and is used by the entry forms. It does not write to the old project or any database.
4. The built-in four station names are only an unverified demo fallback and must not be treated as an authoritative zone mapping.

## Data and security boundary

- No old Supabase URL/key, profiles, operational records, storage objects, or user accounts are connected/copied.
- The law PDFs are linked to their public source files in the old repository; they are not duplicated in this repo.
- Topic PDFs uploaded to the old private Supabase Storage bucket are not in GitHub. They require an authorised export before they can be migrated.
- All new record changes are temporary browser-session demo data. This is not an operational police records system.


## Section-specific demo record entry options

The record-type dropdown is scoped to the selected section. Complaints & FIR includes complaint intake, NC/FIR/Zero FIR workflow references and status updates; Case & investigation includes assignment, investigation milestones, witness/evidence paperwork and charge-sheet preparation; Station registers includes station diary, NC, arrest, property, process and lost/found register indexes; Beat & patrol includes beat plans, patrol rounds, night rounds, checkpoints, incidents and handovers; Personnel & duty includes rosters, handovers, attendance, leave, training and equipment handover; Courts & compliance includes hearing dates, summons, warrants, charge-sheet deadlines, bail/remand and court-order compliance. Options are workflow templates only, not legal advice or an official records system.

## Zone-wise station directory status

The exact Zone 1–Zone 5 station assignments still cannot be verified from this repository source. Do not invent or label station-zone mappings as official. Import an authorised CSV from the old portal's `police_stations` table, or supply the exact list, before treating the directory as complete.
