// Services: icon helper and the "What we take care of" cards
{
const ic=d=>`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="var(--sand)"/><g fill="none" stroke="var(--sea)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const svc=[
  ["Flights & transfers",'<path d="M12 28l24-10-4 14-6-4-4 6-2-8z"/>',"The best routes and times, seats chosen, and someone waiting with your name on arrival."],
  ["Hand-picked stays",'<path d="M13 34V20l11-8 11 8v14M20 34v-8h8v8"/>',"Small hotels and guesthouses we know well, matched to your style and budget."],
  ["Tours & experiences",'<circle cx="24" cy="24" r="10"/><path d="M28 20l-3 7-5 1 3-7z"/>',"Private guides, cooking classes, boat days and quiet days off, all booked ahead."],
  ["Insurance & paperwork",'<path d="M24 12l10 4v8c0 6-4 10-10 12-6-2-10-6-10-12v-8z"/><path d="M20 24l3 3 5-6"/>',"Travel insurance options, visa reminders and one tidy folder of documents."]
];
document.getElementById('svc').innerHTML=svc.map(([h,d,p])=>`<div>${ic(d)}<h3>${h}</h3><p>${p}</p></div>`).join('');
}
