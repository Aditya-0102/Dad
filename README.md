# Dad — The Original Legend

A responsive tribute website built with HTML, CSS and vanilla JavaScript.

## Run on your computer
1. Open this project folder in VS Code.
2. Open `index.html`.
3. Select **Go Live** in the VS Code status bar, or right-click the editor and select **Open with Live Server**. If neither option appears, install the **Live Server** extension.
4. The page should open in your browser at `http://127.0.0.1:5500/`.

Live Server previews the static page only; it does not run the password login functions.

## Deploy the password-protected site
1. Deploy this repository as a Cloudflare Pages project with no framework, build command `exit 0`, and build output directory `.` (the repository root).
2. In the Pages project settings, add `SITE_PASSWORD` and `SESSION_SECRET` as secrets for the Production environment. Use a unique random `SESSION_SECRET` with at least 32 characters; do not put real secret values in this repository.
3. Configure a Cloudflare rate-limiting rule for `POST /api/login` to slow password guessing.
4. Redeploy after setting the secrets. The `functions/` directory contains the login endpoint and access-control middleware.

The existing GitHub Pages URL does not run these server-side functions and remains public. Share the Cloudflare Pages URL only after deploying and verifying the login there.

## Open on Android Chrome
1. Connect your phone and computer to the same Wi-Fi network.
2. Start Live Server from `index.html`.
3. Find your computer's IPv4 address by running `ipconfig` in PowerShell.
4. On your phone, open `http://<computer-ip>:5500/`, replacing `<computer-ip>` with the computer's IPv4 address (for example, `http://192.168.1.25:5500/`).
5. If Windows Firewall prompts you, allow Live Server on private networks only.

The workspace is configured to let Live Server accept connections from your local network. Avoid using this setup on public Wi-Fi.

## Included
- Responsive layout for desktop and mobile
- CSS animations, hover effects and scroll reveals
- Interactive photo gallery with lightbox
- Smooth section navigation and back-to-top button
- Family photo gallery
