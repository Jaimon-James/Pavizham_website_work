# Hosting on this PC via IIS (local network only)

This gets the site reachable from other devices on your home/office network
at `http://<this-PC's-IP>/`. It does **not** put it on the public internet —
that needs router port-forwarding, dynamic DNS and an SSL certificate, which
are separate steps for later.

IIS can't run a Next.js app directly. The setup is: IIS listens on port 80
and forwards ("reverse proxies") every request to the real Next.js server,
which runs separately on port 3000 via `npm start`.

Every step below needs an **administrator** PowerShell or File Explorer
window (right-click → "Run as administrator"). I can't run these myself —
this project's terminal doesn't have admin rights.

## 1. Enable IIS

In an admin PowerShell:

```powershell
Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole -All -NoRestart
```

This can take a few minutes. (Alternative: Control Panel → Programs → "Turn
Windows features on or off" → check "Internet Information Services".)

Check it worked: open `http://localhost/` in a browser on this PC — you
should see the default IIS welcome page.

## 2. Install URL Rewrite and Application Request Routing (ARR)

These are separate Microsoft downloads, not part of Windows itself:

- URL Rewrite: https://www.iis.net/downloads/microsoft/url-rewrite
- Application Request Routing: https://www.iis.net/downloads/microsoft/application-request-routing

Download and run each installer (both need admin rights; if either link has
moved, search "IIS URL Rewrite download" / "IIS Application Request Routing
download" — both are official microsoft/iis.net pages).

## 3. Turn on proxying in IIS

Open **IIS Manager** (search "IIS" in the Start menu). Click the server name
at the top of the left-hand tree (not a specific site) → double-click
**Application Request Routing Cache** → in the right-hand Actions pane click
**Server Proxy Settings...** → check **Enable proxy** → **Apply**.

## 4. Create the site

1. In File Explorer, create a folder, e.g. `C:\inetpub\pavizham-proxy`.
2. Copy `deploy/iis/web.config` (in this repo) into that folder.
3. In IIS Manager, right-click **Sites** → **Add Website**:
   - Site name: `Pavizham`
   - Physical path: `C:\inetpub\pavizham-proxy`
   - Binding: type `http`, IP `All Unassigned`, port `80`
     (if port 80 is already taken by the "Default Web Site", either stop
     that site first, or just pick a different port here, e.g. `8080`)
4. Click **OK**.

If Windows Firewall prompts you the first time IIS starts, allow access.

## 5. Start the Next.js server

In a normal (non-admin is fine) terminal, from this project folder:

```powershell
npm run build
npm start
```

Leave that terminal open — the site only responds while this is running.
(Later, if you want it to survive closing the terminal or restarting the
PC, that's what a tool like NSSM is for — ask me and I'll set that up when
you're ready.)

## 6. Test it

- On this PC: `http://localhost/` (via IIS) should now show the Pavizham
  site, proxied through to the Next.js server on port 3000.
- From another device on the same network: find this PC's local IP with
  `ipconfig` (look for "IPv4 Address", something like `192.168.1.106`),
  then visit `http://<that-IP>/` from a phone or laptop on the same Wi-Fi.

## Troubleshooting

- **IIS shows its own welcome page instead of the site** — you're hitting
  the "Default Web Site" (also on port 80) instead of the `Pavizham` site.
  Stop the Default Web Site in IIS Manager, or bind `Pavizham` to a
  different port.
- **502 / "bad gateway"-style error** — the Next.js server isn't running.
  Make sure `npm start` is running in a terminal and `http://localhost:3000`
  works directly in a browser first.
- **Nothing loads from another device** — check Windows Firewall allows
  inbound traffic on the port IIS is bound to, and that the other device is
  on the same network.
