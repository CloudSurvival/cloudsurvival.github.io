const theme = document.querySelector("#theme");
const root = document.documentElement;
const themeKey = "cloudsurvival.site.appearance";
theme.value = root.dataset.theme || "system";
theme.closest(".theme-control").hidden = false;
theme.addEventListener("change", () => {
  const value = theme.value;
  if (value === "system") delete root.dataset.theme;
  else root.dataset.theme = value;
  try {
    if (value === "system") localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, value);
  } catch {
    // Keep the current choice for this page.
  }
});

const button = document.querySelector("#outage");
const preview = document.querySelector(".preview");
const zone = document.querySelector("#zone-b");
const result = document.querySelector("#result");
button.addEventListener("click", () => {
  const failed = preview.classList.toggle("outage");
  zone.textContent = failed ? "Unavailable" : "Healthy";
  result.textContent = failed
    ? "Zone B is unavailable. The load balancer sends traffic to Zone A."
    : "Both compute zones are healthy.";
  button.textContent = failed ? "Recover Zone B" : "Simulate Zone B outage";
});
