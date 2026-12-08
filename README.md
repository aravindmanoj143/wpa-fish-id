# WPA Schedule I Fish ID — app

The fisher app (an installable web app that works offline), weather alerts, fisher observations and an admin panel, all in one Node.js server.
Built from `sample.html`, which is kept unchanged as the original.

## Run it

```bash
npm install
npm start
```

- Fisher app: http://localhost:3000/
- Admin panel: http://localhost:3000/admin/. On first start the password is generated and saved in `data/admin-password.txt`. To use your own password instead, set `ADMIN_PASSWORD=... npm start`.

Needs Node.js 22.13 or newer (it uses the built-in SQLite).

## What is where

| Path | What |
|---|---|
| `server.js` | API, admin login, push notifications, serves the app |
| `public/` | Fisher app: `index.html`, `app.js` (logic), `strings.js` (English/Marathi text), `sw.js` (offline + notifications) |
| `admin/index.html` | Admin panel: weather alerts, observations review + CSV, species editor, contacts, ID key |
| `seed/` | Starting species, key and contacts, loaded into the database on first run only |
| `data/` | **Live data — back this up.** `wpa.db` (SQLite), `uploads/` (observation photos), `media/` (species photos added by admin), `vapid.json` (push keys), admin password |
| `scripts/extract.js` | Re-creates `seed/`, `public/img/` and `public/strings.js` from `sample.html` |

## Going live (phones need HTTPS)

Phones only allow offline mode and notifications on an `https://` site (or on `localhost`). So for fishers to use it:

1. Put the folder on a server (a CMFRI server, or a small cloud VM) and run `npm start`, for example with `pm2` or systemd.
2. Put it behind HTTPS (Caddy or nginx with a Let's Encrypt certificate) on a domain.
3. Set `VAPID_SUBJECT=mailto:<an office email>` so push services can contact the operator.
4. Keep `data/` backed up, and never commit it.

Fishers open the link once with signal, then tap **Install app** (Android) or **Share → Add to Home Screen** (iPhone). From then on, the key and species pages work with no signal. Observations made at sea are sent automatically when signal returns.

### Notifications on iPhone
iOS (16.4+) shows web notifications only after the app has been added to the Home Screen and opened from there. The Weather tab explains this to iPhone users.

## Later: Android / iOS store apps
The API (`/api/bootstrap`, `/api/alerts`, `/api/observations`, `/api/push/*`) works for native apps as-is. The quickest path is to wrap `public/` with Capacitor and switch push to Firebase Cloud Messaging / APNs.

## Before distributing
- Fill in the contact numbers (Admin → Contacts). Three are still placeholders.
- Have a native speaker review the Marathi text added for this app (alerts, report form, weather tab, in `public/app.js` and the alert templates in `admin/index.html`).
- Clubnose guitarfish: the colour text contradicts its key characters. Fix it in Admin → Species.
