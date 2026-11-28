function extractYouTubeId(input) {
  if (!input || typeof input !== "string") return "";
  const value = input.trim();
  if (!value) return "";

  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) {
    return value;
  }

  try {
    const url = new URL(value);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace(/^\//, "").split("/")[0];
    }
    const vParam = url.searchParams.get("v");
    if (vParam) return vParam;
    const parts = url.pathname.split("/").filter(Boolean);
    const embedIdx = parts.indexOf("embed");
    if (embedIdx !== -1 && parts[embedIdx + 1]) {
      return parts[embedIdx + 1];
    }
  } catch {
    return "";
  }

  return "";
}

document.addEventListener("DOMContentLoaded", async () => {
  const toggleBtn = document.querySelector("[data-sidebar-toggle]");
  const sidebar = document.querySelector("[data-sidebar]");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const videoSection = document.querySelector("[data-video-module]");
  if (!videoSection) return;

  const moduleKey = videoSection.getAttribute("data-video-module");
  const wrapper = videoSection.querySelector("[data-video-wrapper]");
  const iframe = videoSection.querySelector("[data-video-iframe]");
  const watchLink = videoSection.querySelector("[data-video-link]");
  const placeholder = videoSection.querySelector("[data-video-placeholder]");

  try {
    const res = await fetch("../videos.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const rawValue = data?.dt101?.[moduleKey] || "";
    const videoId = extractYouTubeId(rawValue);

    if (videoId && wrapper && iframe && watchLink) {
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
      watchLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
      wrapper.hidden = false;
      watchLink.hidden = false;
      if (placeholder) placeholder.hidden = true;
    }
  } catch {
    // Keep placeholder visible if videos.json is unavailable or empty
  }
});
