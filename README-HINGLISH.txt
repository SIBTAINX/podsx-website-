PODSX WEBSITE — PHONE SETUP GUIDE
================================

Website files included:
- index.html          Main website
- style.css           Design and responsive layout
- script.js           Reads version.json and updates download links
- version.json        Current app release details
- privacy.html        Privacy policy
- terms.html          Terms and disclaimer
- support.html        Support page
- favicon.svg         Website icon
- assets/             Social image and screenshot folder

IMPORTANT BEFORE PUBLISHING
---------------------------
1. The site currently shows app version 1.7.0 (versionCode 15).
2. Replace YOUR-USERNAME in version.json and script.js with your GitHub username.
3. Create a GitHub repository named PodsX. It will host APK releases.
4. Create a GitHub Release and upload your APK with the exact asset filename:
   PodsX.apk
5. The stable download URL format is:
   https://github.com/YOUR-USERNAME/PodsX/releases/latest/download/PodsX.apk
6. Replace YOUR-EMAIL@example.com in privacy.html, terms.html and support.html.
7. Confirm the APK's actual minSdk before claiming Android 8+ compatibility.
8. Confirm all privacy statements match the real app behaviour before publishing.

RECOMMENDED FREE SETUP
----------------------
Website: Cloudflare Pages (free pages.dev subdomain)
APK: GitHub Releases
Version file: version.json on the website

Why separate APK hosting?
Cloudflare Pages has a maximum single static asset size of 25 MiB. A roughly 25 MB APK may exceed that limit. Keep the APK in GitHub Releases and the small website/version.json on Cloudflare Pages.

PHONE-ONLY PUBLISHING — OVERVIEW
--------------------------------
A. Create GitHub account or sign in.
B. Create a public repository named PodsX.
C. Open the repository in Chrome. If needed, use Chrome menu > Desktop site.
D. Upload the APK through Releases:
   - Open Releases > Create a new release.
   - Add a tag such as v1.7.0.
   - Upload your APK.
   - Before uploading, make sure its filename is exactly PodsX.apk.
   - Publish the release.
E. Update the YOUR-USERNAME text in version.json and script.js.
F. Create a separate public repository named podsx-website.
G. Upload the website files and folders from this ZIP after extracting it on your phone.
   Keep index.html, style.css, script.js, version.json and the three HTML pages in the repository root.
   Upload favicon.svg and assets folder too.
H. Sign in to Cloudflare Dashboard.
I. Go to Workers & Pages > Create > Pages > Connect to Git.
J. Choose the podsx-website repository.
K. For a plain HTML site, set:
   Framework preset: None
   Build command: leave empty
   Build output directory: /
   If Cloudflare asks for a directory path and "/" is rejected, use the repository root option shown in the dashboard.
L. Deploy. Cloudflare will provide a pages.dev address. Try to choose the project name "podsx".
M. Open the site URL and test the Download button, privacy, terms and support pages.

CUSTOM DOMAIN LATER
-------------------
A free pages.dev subdomain is enough to start. A custom .com domain is usually paid.
When you own a domain, add it in Cloudflare Pages > your project > Custom domains and follow Cloudflare's DNS instructions. HTTPS is provided automatically after the domain is correctly configured.

HOW TO RELEASE AN APP UPDATE
----------------------------
1. Build the new APK using the same signing key as the previous app version.
2. Keep the APK filename exactly PodsX.apk.
3. Create a new GitHub Release and upload the new PodsX.apk asset.
4. Edit version.json on the podsx-website repository:
   - Increase versionCode (must be higher than 15).
   - Update versionName (example 1.7.1).
   - Keep the URL pattern unchanged.
   - Update notes.
   - Set force only if your app's updater correctly supports that field.
5. Update any manually written version text if you add it later. The main page reads versionName automatically from version.json.
6. Wait for Cloudflare Pages to deploy, then open the website and test the APK link.

VERSION.JSON FORMAT
-------------------
{
  "versionCode": 15,
  "versionName": "1.7.0",
  "url": "https://github.com/YOUR-USERNAME/PodsX/releases/latest/download/PodsX.apk",
  "fileSize": "about 25 MB",
  "notes": "Initial public release.",
  "force": false
}

IMPORTANT ABOUT THE APP UPDATER
-------------------------------
Your Android app must request the same version.json URL from the final website domain. If the app currently points to a different URL, update its configuration in a later app build. The website cannot change the URL already hardcoded inside an installed APK.

The app's update checker must compare versionCode, handle network errors, and let the user open the APK download URL. Android generally does not allow silent APK installation by an ordinary app.

SECURITY
--------
Do not tell visitors to ignore all Android warnings. Users should install only if they trust the source. Keep Play Protect enabled. If possible, publish a SHA-256 checksum for each APK release and provide a way for users to verify it.

MIN SDK CHECK
-------------
The requested Android 8+ claim is provisional. Check the actual app module's minSdk value or inspect the APK manifest. If minSdk is greater than 26, change the website copy to the actual minimum Android version.
