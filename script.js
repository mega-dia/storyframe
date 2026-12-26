document.querySelectorAll("[data-link]").forEach(a => { a.href = LINKS[a.dataset.link]; });

// Layout switcher
const picks = [...document.querySelectorAll("[data-layout]")];
picks.forEach(b => b.addEventListener("click", () => {
  document.getElementById("hint").hidden = true;
  picks.forEach(o => {
    const on = o === b, label = o.children[1];
    o.setAttribute("aria-pressed", on);
    o.children[0].style.outlineColor = on ? "#2563CC" : "transparent";
    label.style.color = on ? "#1F4F9A" : "#111418";
    label.style.fontWeight = on ? 600 : 400;
  });
  document.querySelectorAll("[data-shot]").forEach(i => {
    i.style.display = i.dataset.shot === b.dataset.layout ? "block" : "none";
  });
}));

// Theme switcher
const COLORS = [["#EBDDC5", "#3B2A1E"], ["#2B2D31", "#F2EFEA"], ["#D9E3E6", "#0E0E0E"], ["#DDF25C", "#2B2622"], ["#D5DEEA", "#16202C"]];
const look = document.getElementById("look");
const tabs = [...document.querySelectorAll("[data-theme]")], pages = [...document.querySelectorAll("[data-page]")];
function setTheme(n) {
  [look.style.backgroundColor, look.style.color] = COLORS[n];
  tabs.forEach((t, i) => {
    t.setAttribute("aria-pressed", i === n);
    t.style.borderBottomColor = i === n ? "currentColor" : "transparent";
  });
  pages.forEach((p, i) => {
    let d = i - n;
    if (d > 2) d -= 5;
    if (d < -2) d += 5;
    const a = Math.abs(d);
    p.style.zIndex = 5 - a;
    p.style.transform = `translateX(${d * 52}%) translateY(${a * 40}px) translateZ(${-a * 180}px) rotateY(${-d * 16}deg)`;
  });
}
tabs.forEach((t, i) => t.addEventListener("click", () => setTheme(i)));
pages.forEach((p, i) => p.addEventListener("click", () => setTheme(i)));
