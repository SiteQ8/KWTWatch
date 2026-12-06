# KWTWatch: Gulf Threat Intelligence Ops Center

Live cyber threat intelligence dashboard focused on the GCC region (Kuwait, Saudi Arabia, UAE, Qatar, Bahrain, Oman). Built by Ali AlEnezi ([@SiteQ8](https://github.com/SiteQ8)).

**Live:** https://siteq8.github.io/KWTWatch/

## Features

- **Live Watch Feed**: auto-refresh every 60s from ransomware.live + AlienVault OTX, Gulf keyword/brand filter
- **Threat Actor Directory**: 30 Gulf-relevant groups (LockBit, Cl0p, APT33, MuddyWater, OilRig, Lazarus, Agrius, Moses Staff, …) with aliases, TTPs, MITRE techniques, known Gulf victims
- **Daily Briefing**: 24h rollup grouped by sector, exportable as Markdown or printable PDF
- **Sector Dashboards**: Banking, Energy, Government, Telecom, Aviation, Healthcare with per-country counts
- **30-Day Timeline**: stacked bar chart, Gulf-flagged vs global
- **IOC Extractor**: auto-pulls IPs, domains, SHA256, CVEs from feed descriptions
- **Bookmarks**: IndexedDB-backed event starring
- **Full-text Search**: across feed + actor database
- **Amber CRT / Dark themes**: persisted in localStorage
- **IndexedDB auth**: Sign In / Create Account / Demo mode
- **Keyboard shortcuts**: `g f/a/b/s/t/i/k`, `/` search, `?` help
- **Fullscreen ops view**: dedicated display mode for SOC monitors

## Modes

- **LIVE**: real API calls to ransomware.live and OTX
- **DEMO**: seeded with 40 realistic recent Gulf events + full actor DB

## Demo data

DEMO mode shows hardcoded sample events only; LIVE mode pulls real data from ransomware.live and OTX. Demo data: the results shown here are hardcoded samples that only show how the tool works. Every brand, domain and organisation in them is fictional.

## Stack

Pure HTML/CSS/JS, no build step. IndexedDB for auth, bookmarks, settings. Deploys as a static site via GitHub Pages (`/docs`).

## Structure

```
docs/
├── index.html      # shell + auth
├── css/app.css     # dark ops-center theme + amber CRT alt
└── js/
    ├── actors.js   # 30-group threat actor database
    └── app.js      # views, feeds, IOC extractor, IndexedDB
```

## Screenshots

> _Add screenshots to `docs/img/`, feed.png, actors.png, timeline.png, briefing.png_

| View | |
|---|---|
| Live Feed | `docs/img/feed.png` |
| Threat Actors | `docs/img/actors.png` |
| Timeline | `docs/img/timeline.png` |
| Daily Briefing | `docs/img/briefing.png` |

## Data Sources

- [ransomware.live](https://ransomware.live): recent victims API
- [AlienVault OTX](https://otx.alienvault.com): subscribed pulses
- Local threat actor database (Gulf-focused, 30 groups)

## Roadmap

- [ ] NVD CVE feed integration
- [ ] Gulf CERT RSS aggregator (Kuwait NCSC, UAE TDRA, Saudi NCA)
- [ ] MITRE ATT&CK Navigator grid
- [ ] Country deep-dive pages
- [ ] STIX 2.1 export

## License

MIT, © 2026 Ali AlEnezi
