const VERSION_FILE = "version.json";
const FALLBACK_APK = "https://github.com/YOUR-USERNAME/PodsX/releases/latest/download/PodsX.apk";

async function loadReleaseInfo() {
  const versionEls = [document.getElementById("version-name"), document.getElementById("version-name-bottom")].filter(Boolean);
  const sizeEl = document.getElementById("file-size");
  const downloadEls = [document.getElementById("download-button"), document.getElementById("download-button-bottom")].filter(Boolean);

  try {
    const response = await fetch(`${VERSION_FILE}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error("Version file unavailable");
    const data = await response.json();

    if (data.versionName) versionEls.forEach(el => el.textContent = data.versionName);
    if (data.fileSize) sizeEl.textContent = `APK size: ${data.fileSize}`;
    const apkUrl = data.url || FALLBACK_APK;
    downloadEls.forEach(el => el.href = apkUrl);
  } catch (error) {
    // The fallback keeps the download button usable before version.json is configured.
    downloadEls.forEach(el => el.href = FALLBACK_APK);
    if (sizeEl) sizeEl.textContent = "APK size: see release";
  }
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
loadReleaseInfo();
