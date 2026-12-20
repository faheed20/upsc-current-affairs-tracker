"use strict";
/* UPSC Current Affairs Tracker — daily cards, filters, revision status (localStorage). */
const KEY = "upsc-tracker-status-v1";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Add each day's briefing topics here (newest first). */
const TOPICS = [
  { id: "2026-12-20-un-sg", date: "2026-12-20", region: "International", subject: "International Relations",
    title: "UN Secretary-General succession deadlock",
    what: "Security Council members agreed in principle to propose Catherine Pollard of Guyana as caretaker after 11 informal votes failed to pick a successor to António Guterres (term ends 31 Dec). General Assembly makes the final decision.",
    remember: "Article 97: GA appoints on Security Council recommendation; needs 9 votes, no P-5 veto.",
    prelims: "UN Charter Article 97; P-5 veto.",
    mains: "GS-II: UN reforms and P-5 veto politics.",
    priority: "High", source: "https://www.dawn.com/news/2052484" },
  { id: "2026-12-20-bangladesh", date: "2026-12-20", region: "International", subject: "Security",
    title: "Bangladesh clashes over Sheikh Hasina's planned return",
    what: "Five people were reported killed and 60+ injured in clashes in Gopalganj and Madaripur between security forces and Hasina supporters (figures as reported, not independently verified).",
    remember: "Hasina fled to India in Aug 2024; Dhaka seeks extradition.",
    prelims: "India–Bangladesh neighbourhood facts.",
    mains: "GS-II: India and its neighbourhood.",
    priority: "High", source: "https://www.reuters.com/world/asia-pacific/five-people-killed-scores-hurt-bangladesh-clashes-ap-reports-2026-12-19/" },
  { id: "2026-12-20-parliament", date: "2026-12-20", region: "National", subject: "Polity and Governance",
    title: "Winter Session of Parliament, 21–30 December",
    what: "7 sittings; GST amendment bills, National Anti-Doping (Amendment), Banking Corporate Governance Reforms and supplementary demands listed. Opposition raised SIR of electoral rolls, tribal rights and price rise.",
    remember: "Business Advisory Committee decides discussion time.",
    prelims: "Parliament, BAC, supplementary demands for grants.",
    mains: "GS-II: legislative scrutiny in short sessions.",
    priority: "High", source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2352096&reg=48&lang=2" },
  { id: "2026-12-20-egypt", date: "2026-12-20", region: "National", subject: "International Relations",
    title: "India–Egypt defence talks announced",
    what: "Defence Minister Rajnath Singh to meet Egypt's Defence Minister in New Delhi on 21 Dec, with defence-industry interaction.",
    remember: "Defence MoU 2022; Strategic Partnership 2023.",
    prelims: "India–Egypt relations timeline.",
    mains: "GS-II/III: defence diplomacy and indigenisation.",
    priority: "Medium", source: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2352018&reg=48&lang=2" },
  { id: "2026-12-20-abs", date: "2026-12-20", region: "National", subject: "Environment and Ecology",
    title: "₹13.97 crore disbursed under Access and Benefit-Sharing",
    what: "National Biodiversity Authority disbursed ₹13.97 crore from 14 crops to 28 States, 5 UTs and 6 research institutions. Telangana ₹1.38 crore, Andhra Pradesh ₹63.11 lakh.",
    remember: "ABS: Biological Diversity Act 2002 + Nagoya Protocol; cumulative ₹278 cr collected, ₹244 cr disbursed.",
    prelims: "NBA, ABS, Nagoya Protocol, KMGBF Target 13.",
    mains: "GS-III: biodiversity conservation and community livelihoods.",
    priority: "High", source: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2352047&reg=48&lang=2" },
  { id: "2026-12-20-chinakuri", date: "2026-12-20", region: "National", subject: "Disaster Management",
    title: "Chinakuri coal mine recovery, West Bengal",
    what: "35 of 42 bodies located underground had been recovered by 20 Dec after the 13 Dec explosion near Asansol; rescue hampered by gases and flooding.",
    remember: "Private operator under revenue-sharing with Eastern Coalfields Ltd.",
    prelims: "Mine safety institutions.",
    mains: "GS-III: disaster management and industrial regulation.",
    priority: "Medium", source: "https://www.deccanherald.com/india/west-bengal/chinakuri-coal-mine-blast-army-divers-join-rescue-35-bodies-recovered-4261127" },
  { id: "2026-12-20-pharma", date: "2026-12-20", region: "National", subject: "Economy",
    title: "Pharma industry outlook: $60bn to $130bn by 2030",
    what: "At the 75th Indian Pharmaceutical Congress, the minister said India's pharma industry (over $60 billion) is projected to reach $130 billion by 2030; exports about ₹2.63 lakh crore in 2025–26.",
    remember: "India supplies generics to 200+ countries — 'Pharmacy of the World'.",
    prelims: "Sector facts and export figures (ministerial projection).",
    mains: "GS-III: industrial policy, R&D, health security.",
    priority: "Medium", source: "https://www.prokerala.com/news/articles/a1851345.html" },
  { id: "2026-12-20-tungabhadra", date: "2026-12-20", region: "AP-Telangana", subject: "Polity and Governance",
    title: "Tungabhadra sandbag bund removed amid AP–Telangana dispute",
    what: "An unauthorised sandbag barrage near Devamada, Kurnool, allegedly blocking flow to Telangana, was removed under officials and police. Motive is alleged, not established.",
    remember: "Tungabhadra is a Krishna tributary; Article 262 / Inter-State River Water Disputes Act.",
    prelims: "Krishna basin tributaries; Article 262.",
    mains: "GS-II/III: inter-State rivers, federalism, El Niño.",
    priority: "High", source: "https://www.newindianexpress.com/states/andhra-pradesh/2026/Dec/20/andhra-pradesh-telangana-farmers-face-off-over-tungabhadra-water" },
  { id: "2026-12-20-ts-assembly", date: "2026-12-20", region: "AP-Telangana", subject: "Polity and Governance",
    title: "Telangana Assembly winter session from 21 December",
    what: "Expected issues: delimitation, women's reservation, El Niño/drought, inter-State water disputes and farmers' distress. Yasangi plan 37 lakh acres vs normal 73.37; storage 383.26 TMC vs normal 870.97.",
    remember: "El Niño impact links monsoon, rabi acreage and reservoir storage.",
    prelims: "Delimitation and women's reservation basics.",
    mains: "GS-II/III: State legislature, drought and water security.",
    priority: "Medium", source: "https://telanganatoday.com/congress-brs-clash-likely-to-dominate-assembly-session" },
  { id: "2026-12-20-quantum", date: "2026-12-20", region: "AP-Telangana", subject: "Science and Technology",
    title: "AP Quantum Leap Day announced for 21 December",
    what: "Indigenous 10-qubit superconducting quantum processor, 24 MoUs and a proposed Quantum and AI University campus scheduled to be unveiled in Vijayawada (announcements to verify after 21 Dec).",
    remember: "Qubit = basic unit of quantum information.",
    prelims: "Qubit, superconducting processor, cryogenics.",
    mains: "GS-III: emerging technologies and State innovation policy.",
    priority: "Medium", source: "https://theprint.in/india/andhra-cm-to-attend-quantum-leap-day-conference-in-vijayawada-on-dec-21/3131828/" },
  { id: "2026-12-20-sse", date: "2026-12-20", region: "AP-Telangana", subject: "Economy",
    title: "AP plans Social Stock Exchange",
    what: "CM said AP is working out a Social Stock Exchange under SEBI supervision, alongside land-record and sanitation claims (government claims as reported).",
    remember: "Social Stock Exchange regulator = SEBI.",
    prelims: "SSE, SEBI, ODF Plus.",
    mains: "GS-II/III: social-sector financing and governance.",
    priority: "Medium", source: "https://www.thehindu.com/news/national/andhra-pradesh/andhra-pradesh-govt-working-out-a-plan-to-set-up-social-stock-exchange-says-chief-minister-chandrababu-naidu/article71835095.ece" }
];

const PRELIMS = [
  ["Under which Article is the UN Secretary-General appointed, and on whose recommendation?",
   "Article 97 — General Assembly appoints on the Security Council's recommendation."],
  ["Access and Benefit-Sharing in India is under which Act and protocol?",
   "Biological Diversity Act, 2002; Nagoya Protocol."],
  ["Tungabhadra is a tributary of which river?", "Krishna."],
  ["A Social Stock Exchange in India is supervised by which regulator?", "SEBI."],
  ["Which body disbursed ₹13.97 crore under ABS, from how many crops?",
   "National Biodiversity Authority; 14 crops (rice, cotton, 12 vegetables)."]
];

const MAINS = [
  "GS-II: Deadlock in selecting the UN Secretary-General exposes the limits of P-5 veto politics. Discuss reforms.",
  "GS-II/III: Inter-State river disputes in peninsular India are increasingly shaped by El Niño. Examine with reference to the Krishna basin.",
  "GS-III: Assess the role of Access and Benefit-Sharing in linking biodiversity conservation with community livelihoods.",
  "GS-III: Mine disasters point to gaps in safety regulation in outsourced operations. Suggest reforms.",
  "GS-II: Short parliamentary sessions affect legislative scrutiny. How can law-making quality improve?"
];

let status = {};
try { status = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { status = {}; }
const saveStatus = () => localStorage.setItem(KEY, JSON.stringify(status));

const subjects = [...new Set(TOPICS.map(t => t.subject))].sort();
$("#subjectFilter").innerHTML = '<option value="">All subjects</option>' +
  subjects.map(s => `<option>${esc(s)}</option>`).join("");

function render() {
  const q = $("#search").value.toLowerCase();
  const region = $("#regionFilter").value, subject = $("#subjectFilter").value;
  const pending = $("#pendingOnly").checked;
  const rows = TOPICS.filter(t =>
    (!region || t.region === region) && (!subject || t.subject === subject) &&
    (!pending || !status[t.id] || status[t.id] === "pending") &&
    (t.title + t.what + t.subject).toLowerCase().includes(q));

  const revised = TOPICS.filter(t => status[t.id] && status[t.id] !== "pending").length;
  $("#statTotal").textContent = TOPICS.length;
  $("#statHigh").textContent = TOPICS.filter(t => t.priority === "High").length;
  $("#statRevised").textContent = revised;
  $("#statProgress").textContent = TOPICS.length ? Math.round(revised / TOPICS.length * 100) + "%" : "0%";

  $("#cards").innerHTML = rows.map(t => `
    <article class="card">
      <div class="meta">
        <span class="badge">${esc(t.date)}</span><span class="badge">${esc(t.region)}</span>
        <span class="badge">${esc(t.subject)}</span>
        ${t.priority === "High" ? '<span class="badge high">High priority</span>' : ""}
      </div>
      <h3>${esc(t.title)}</h3>
      <p>${esc(t.what)}</p>
      <p class="remember"><strong>Remember this:</strong> ${esc(t.remember)}</p>
      <p><strong>Prelims:</strong> ${esc(t.prelims)}</p>
      <p><strong>Mains:</strong> ${esc(t.mains)}</p>
      <p><a href="${esc(t.source)}" target="_blank" rel="noopener">Source ↗</a></p>
      <div class="status" role="group" aria-label="Revision status">
        ${[["pending", "Not revised"], ["revised", "✓ Revised"], ["confident", "★ Confident"]]
          .map(([v, label]) => `<button data-status="${t.id}:${v}" class="${(status[t.id] || "pending") === v ? "on" : ""}">${label}</button>`).join("")}
      </div>
    </article>`).join("") || `<div class="empty">No topics match. Clear filters or search.</div>`;

  $("#prelims").innerHTML = PRELIMS.map(([q2, a]) =>
    `<details><summary>${esc(q2)}</summary><p>${esc(a)}</p></details>`).join("");
  $("#mains").innerHTML = MAINS.map(m => `<div class="card"><p>${esc(m)}</p></div>`).join("");
}

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-status]");
  if (!btn) return;
  const [id, value] = btn.dataset.status.split(/:(?=[^:]+$)/);
  status[id] = value; saveStatus(); render();
});
["search", "regionFilter", "subjectFilter", "pendingOnly"].forEach(id =>
  $("#" + id).addEventListener("input", render));

render();
