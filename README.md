# UPSC Current Affairs Tracker

A clean, mobile-friendly website to revise daily UPSC current affairs — updated every day at 6pm IST.

Built by [Faheed Baba Shaik](https://github.com/faheed20) · Hyderabad, India · UPSC CSE aspirant

## Features

- **Daily topic cards** — International, National, Andhra Pradesh & Telangana
- Each card: what happened, **Remember this**, Prelims fact, Mains angle, priority, source link
- **Revision tracking** — Not revised / Revised / Confident, saved in your browser, with progress stats
- **Filters & search** — by region, subject, pending-only
- **Prelims practice** — tap to reveal answers
- **Possible Mains questions** — GS-II / GS-III
- Works on **Android, iPhone, tablet and computer**

## Run it

Open `index.html` in any browser. No build step — vanilla HTML/CSS/JavaScript.

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Updating daily

Add new topics at the top of the `TOPICS` array in `app.js` (newest first), and refresh `PRELIMS` / `MAINS`.

## Sources

Official sources first (PIB, government, international organisations), supplemented by reputable news outlets. Every card links its source; allegations and projections are labelled as such.
