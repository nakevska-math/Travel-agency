// Destinations: trip data, card illustrations, and the "Where to?" form options
{
const trips=[
  {name:"Amalfi Coast, Italy",tag:"Coast & food",days:8,price:1890,text:"Lemon groves, cliffside villages and a boat day to Capri, with a cooking class in Ravello.",sky:["#ffb38a","#ffe3b8"],land:"#c9745e",sea:"#1f9aa8",kind:"cliff"},
  {name:"Kyoto & Tokyo, Japan",tag:"Culture",days:12,price:3450,text:"Temples and tea houses, then neon and food halls. Rail passes and guides arranged.",sky:["#f7c6d0","#fff0e8"],land:"#6d4c63",sea:"#e48aa0",kind:"temple"},
  {name:"Iceland Ring Road",tag:"Self-drive",days:10,price:2650,text:"Waterfalls, black beaches and hot springs, with a 4x4 hire and cosy guesthouses.",sky:["#4c6c8f","#a9c7d8"],land:"#2e3f4f",sea:"#7fb7c9",kind:"mountain"},
  {name:"Zanzibar, Tanzania",tag:"Beach",days:9,price:2190,text:"Stone Town spice tours, then a barefoot beach lodge on the island's east coast.",sky:["#ffcf7a","#fff3cf"],land:"#3e7a4f",sea:"#18b3b8",kind:"palm"}
];
const art=t=>`<svg viewBox="0 0 320 200" aria-hidden="true"><defs><linearGradient id="g${t.kind}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient></defs>
<rect width="320" height="200" fill="url(#g${t.kind})"/><circle cx="235" cy="80" r="28" fill="#fff6dc" opacity=".9"/>${{
cliff:`<path d="M0 90c40-10 70 10 90 40v70H0z" fill="${t.land}"/><rect x="18" y="98" width="16" height="14" fill="#fff"/><rect x="40" y="108" width="14" height="12" fill="#ffe7a8"/><rect x="24" y="120" width="18" height="12" fill="#fff"/>`,
temple:`<path d="M140 80h60l-10 10h-40z" fill="${t.land}"/><rect x="152" y="90" width="36" height="22" fill="#b5524f"/><path d="M134 112h72l-12 12h-48z" fill="${t.land}"/><rect x="148" y="124" width="44" height="26" fill="#b5524f"/><circle cx="60" cy="150" r="36" fill="#f29bb0"/><circle cx="90" cy="160" r="26" fill="#f7b5c4"/>`,
mountain:`<path d="M0 150l70-80 50 50 60-70 90 100H0z" fill="${t.land}"/><path d="M180 50l22 26-12-4-10 10-10-8-12 4z" fill="#eef4f7"/><path d="M70 70l14 16-8-2-6 6-6-6-8 2z" fill="#eef4f7"/>`,
palm:`<path d="M60 160c0-40 6-70 16-90" stroke="#6b4a3a" stroke-width="6" fill="none"/><path d="M76 70c-18-8-38-2-46 10 16-4 30-4 46-10zm0 0c10-16 28-22 44-18-16 4-30 10-44 18zm0 0c-10-14-28-18-40-12 14 2 28 4 40 12zm0 0c16-4 34 2 42 14-16-6-30-8-42-14z" fill="${t.land}"/>`
}[t.kind]}<rect y="150" width="320" height="50" fill="${t.sea}"/><path d="M0 150h320v6H0z" fill="#fff" opacity=".25"/></svg>`;
document.getElementById('dests').innerHTML=trips.map(t=>`<article class="dest">${art(t)}<div><span class="tag">${t.tag} · ${t.days} days</span><h3>${t.name}</h3><p>${t.text}</p><span class="price"><span>From</span><strong>£${t.price.toLocaleString('en-GB')}</strong></span></div></article>`).join('');
document.getElementById('f-dest').insertAdjacentHTML('beforeend',trips.map(t=>`<option>${t.name}</option>`).join(''));
}
