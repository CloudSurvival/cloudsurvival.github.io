const button = document.querySelector("#outage");
const preview = document.querySelector(".preview");
const result = document.querySelector("#result");
button.addEventListener("click", () => {
  const failed = preview.classList.toggle("outage");
  result.textContent = failed
    ? "Zone B is unavailable. The load balancer sends traffic to zone A."
    : "Both compute zones are healthy.";
  button.textContent = failed ? "Recover zone B" : "Simulate zone B outage";
});
