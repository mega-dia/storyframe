// Opens the 3D model in an overlay. Without JavaScript the buttons still open 3d/ as a normal page.
const viewer = document.getElementById("viewer"), frame = viewer.querySelector("iframe");
document.querySelectorAll('a[href^="3d/"]').forEach(a => a.addEventListener("click", e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || !viewer.showModal) return;
  e.preventDefault();
  if (!frame.src) frame.src = a.href;
  else if (a.hash) frame.contentWindow.postMessage("show-3d:" + a.hash.slice(1), "*");
  viewer.showModal();
  document.body.classList.add("locked");
}));
document.getElementById("viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => document.body.classList.remove("locked"));
addEventListener("message", e => { if (e.source === frame.contentWindow && e.data === "close-3d") viewer.close(); });
