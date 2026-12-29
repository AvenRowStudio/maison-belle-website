const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
$("#menu").onclick = e => e.target.setAttribute("aria-expanded", $("#links").classList.toggle("open"));
all("[data-filter]").forEach(b => b.onclick = () => {
  all("[data-filter]").forEach(x => x.setAttribute("aria-pressed", x === b));
  all("figure[data-cat]").forEach(f => f.hidden = b.dataset.filter !== "All" && f.dataset.cat !== b.dataset.filter);
});
const form = $("#booking");
if (form) {
  const hours = JSON.parse(form.dataset.hours), { date, time, service } = form.elements;
  const now = new Date(), today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  date.min = today;
  service.value = new URLSearchParams(location.search).get("service") || "";
  if (service.selectedIndex < 0) service.value = "";
  date.onchange = () => {
    const h = date.value && hours[new Date(date.value + "T12:00").getDay()];
    time.length = 1;
    date.setCustomValidity(date.value && !h ? "We are closed that day. Please choose another date." : "");
    if (h) for (let t = h[0]; t < h[1]; t++)
      if (date.value !== today || t > now.getHours()) time.add(new Option(`${t % 12 || 12}:00 ${t < 12 ? "am" : "pm"}`, t));
    time.options[0].text = time.length > 1 ? "Choose a time" : "No times on this date";
    date.reportValidity();
  };
  form.onsubmit = e => {
    e.preventDefault();
    $("#result").textContent = `Demo complete. Your request for ${service.selectedOptions[0].text} on ${date.value} at ${time.selectedOptions[0].text} was not sent, and no appointment is booked.`;
    $("#result").focus();
  };
}
