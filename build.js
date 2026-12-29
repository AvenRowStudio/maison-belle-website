const fs = require("fs"), c = require("./src/config.js");
const e = s => String(s).replace(/[&<>"]/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const slug = s => s.toLowerCase().replace(/[^a-z]+/g, "-");
const src = (id, w) => id.includes("/") ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72&w=${w}`;
const img = (k, sizes = "(min-width:800px) 33vw, 100vw", eager) => { const [id, alt] = c.photos[k];
  return `<img src="${src(id,900)}" srcset="${[500,900,1600].map(w=>src(id,w)+" "+w+"w").join(", ")}" sizes="${sizes}" alt="${e(alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`; };
const book = s => c.bookingUrl || "booking.html" + (s ? "?service=" + slug(s) : "");
const btn = (label = "Book an appointment", s, cls = "") => `<a class="btn ${cls}" href="${e(book(s))}">${label}</a>`;
const time = h => `${h%12||12} ${h<12?"am":"pm"}`;
const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const hours = () => `<dl class="hours">${[1,2,3,4,5,6,0].map(i=>`<dt>${days[i]}</dt><dd>${c.hours[i]?c.hours[i].map(time).join(" to "):"Closed"}</dd>`).join("")}</dl>`;
const icons = { Instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>', Facebook: '<path d="M14 21v-8h3l.5-3H14V8.5c0-1 .5-1.500 1.7-1.500H18V4.200C17.500 4.100 16.500 4 15.500 4 13 4 11 5.500 11 8.200V10H8v3h3v8"/>' };
const social = () => `<p class="social">${Object.entries(c.social).map(([n,u])=>`<a href="${e(u)}" aria-label="${n} (placeholder)"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]||""}</svg></a>`).join("")}</p>`;
const visit = () => `<section class="wrap three"><div><h2>Visit us</h2><p>${e(c.address)}<br><small>Placeholder address</small></p></div><div><h3>Sample hours</h3>${hours()}</div><div><h3>Contact</h3><p><a href="tel:${c.phone.replace(/\D/g,"")}">${c.phone}</a><br><a href="mailto:${c.email}">${c.email}</a></p>${social()}</div></section>`;
const gallery = list => `<div class="grid">${list.map(([cat,k])=>`<figure data-cat="${cat}">${img(k)}<figcaption>${cat}</figcaption></figure>`).join("")}</div>`;
const head = (h, p) => `<header class="wrap title"><h1>${h}</h1><p>${p}</p></header>`;
const nav = [["index","Home"],["services","Services"],["gallery","Gallery"],["about","About"],["contact","Contact"]];
const page = (file, title, desc, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title} | ${c.name} ${c.suffix}</title><meta name="description" content="${e(desc)}">
<meta property="og:title" content="${e(title+" | "+c.name)}"><meta property="og:description" content="${e(desc)}"><meta property="og:image" content="${src(c.photos.hero[0],1200)}">
${c.allowIndexing?"":'<meta name="robots" content="noindex">'}${c.siteUrl?`<link rel="canonical" href="${c.siteUrl}/${file==="index"?"":file+".html"}">`:""}
<link rel="preconnect" href="https://images.unsplash.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Jost:wght@300;400;500&display=swap"><link rel="stylesheet" href="styles.css">
<style>:root{${Object.entries(c.colors).map(([k,v])=>`--${k}:${v}`).join(";")}}</style></head><body class="${file}">
<a class="skip" href="#main">Skip to content</a>
<nav class="bar" aria-label="Main"><a class="logo" href="index.html">${c.name}<small>${c.suffix}</small></a><button id="menu" aria-expanded="false" aria-controls="links">Menu</button>
<div id="links">${nav.map(([f,n])=>`<a href="${f}.html"${f===file?' aria-current="page"':""}>${n}</a>`).join("")}${btn("Book",null,"small")}</div></nav>
<main id="main">${body}</main>
<footer><p class="logo">${c.name}</p><p>${c.city}</p><p><small>${c.demoNote}</small></p></footer>
${file==="booking"?"":`<a class="btn sticky" href="${e(book())}">Book an appointment</a>`}
<script src="site.js" defer></script></body></html>`;

const pages = {
index: ["Hair, nails, brows and lashes in Ashburn", `A beauty studio in ${c.city} offering manicures, hair, brow and lash services.`,
`<section class="hero">${img("hero","100vw",1)}<div><h1>Beauty, thoughtfully refined.</h1><p>Hair, nails, brows and lashes in ${c.city}.</p>${btn()}</div></section>
<section class="wrap split"><div class="arch">${img("interior","50vw")}</div><div><h2>A quieter kind of salon</h2><p>${c.name} is a studio for people who like to be listened to. Each visit begins with a conversation and leaves room to do the work properly.</p><a href="about.html">Read about the studio</a></div></section>
<section class="wrap"><h2>Our services</h2><div class="four">${c.featured.map(([n,k,d])=>`<a class="card" href="services.html#${slug(n)}">${img(k,"(min-width:800px) 25vw, 50vw")}<h3>${n}</h3><p>${d}</p></a>`).join("")}</div></section>
<section class="wrap"><h2>From the studio</h2>${gallery(c.gallery.slice(4,10))}<p><a href="gallery.html">See the full gallery</a></p><p><small>Stock photography for demonstration.</small></p></section>
<section class="band"><div class="wrap"><h2>Kind words</h2><p>Illustrative testimonials, not from real clients.</p><div class="three">${c.testimonials.map(([q,w])=>`<blockquote><p>“${q}”</p><cite>${w} (illustrative)</cite></blockquote>`).join("")}</div></div></section>${visit()}`],
services: ["Services and pricing", "Sample prices for manicures, pedicures, haircuts, balayage, brows and lash lifts.",
head("Services & pricing","Sample pricing for demonstration.") + Object.entries(c.services).map(([cat,list])=>`<section class="wrap menu" id="${slug(cat)}"><div><h2>${cat}</h2>${img(c.featured.find(f=>f[0]===cat)?.[1]||"hero")}</div><ul>${list.map(([n,p,d])=>`<li><h3><span>${n}</span><span>${p}</span></h3><p>${d}</p>${btn(`Book<span class="sr"> ${n}</span>`,n,"line")}</li>`).join("")}</ul></section>`).join("")],
gallery: ["Portfolio gallery", "Browse nail, hair, brow and lash inspiration.",
head("Gallery","Stock photography shown for demonstration.") + `<section class="wrap"><div class="filters" role="group" aria-label="Filter gallery">${["All","Nails","Hair","Brows","Lashes"].map((f,i)=>`<button data-filter="${f}" aria-pressed="${!i}">${f}</button>`).join("")}</div>${gallery(c.gallery)}</section>`],
about: ["About the studio", "Our philosophy: attention to detail and a personal approach to beauty.",
head("Made to suit you","Good beauty work starts with listening.") + `<section class="wrap split"><div class="arch">${img("interior","50vw")}</div><div><h2>Our philosophy</h2><p>The best result looks like it belongs to you. We ask how you live, how much time you give your mornings and what you want to keep.</p><h3>Attention to detail</h3><p>Clean tools, careful preparation and a last look before you leave the chair.</p><h3>A personal approach</h3><p>Your shape, shade and length are chosen for you, with honest advice on upkeep.</p>${btn()}</div></section>`],
booking: ["Request an appointment", "Request a salon appointment. This demonstration does not submit real bookings.",
head("Request an appointment","This is a simulation. Nothing is sent or stored, and no appointment is booked.") + (c.bookingUrl?`<p class="wrap">${btn("Continue to online booking")}</p>`:
`<form class="wrap" id="booking" data-hours='${JSON.stringify(c.hours)}'><label class="full">Service<select name="service" required><option value="">Choose a service</option>${Object.entries(c.services).map(([cat,l])=>`<optgroup label="${cat}">${l.map(([n,p])=>`<option value="${slug(n)}">${n}, ${p}</option>`).join("")}</optgroup>`).join("")}</select></label>
<label>Preferred date<input type="date" name="date" required></label><label>Preferred time<select name="time" required><option value="">Choose a date first</option></select></label>
<label>Name<input name="name" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" required></label>
<label class="full">Phone number<input type="tel" name="phone" autocomplete="tel" required></label><label class="full">Additional requests (optional)<textarea name="notes" rows="4"></textarea></label>
<button class="btn full">Send demo request</button><p class="full" id="result" role="status" tabindex="-1"></p></form>`)],
contact: ["Contact and hours", `Sample hours and contact details for our ${c.city} studio.`, head("Contact","All details below are placeholders.") + visit()]
};
fs.mkdirSync("dist", {recursive:true});
for (const [f,[t,d,b]] of Object.entries(pages)) fs.writeFileSync(`dist/${f}.html`, page(f,t,d,b));
for (const f of ["styles.css","site.js"]) fs.copyFileSync("src/"+f, "dist/"+f);
