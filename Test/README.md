# Gmail Mail Filters — `mailFilters.xml`

Export file for **Nicholas Eriser** (`nicholaseriser@gmail.com`). Import via Gmail → **Settings → See all settings → Filters and Blocked Addresses → Import filters**.

---

## How the filters work

Each company uses one of three matching strategies, in order of reliability:

| Strategy | When used |
|---|---|
| **Sender (`from`)** | Company has a unique recruiting domain or address |
| **Sender + keyword** | Company uses a broad domain (e.g. `@microsoft.com`, `@amazon.com`) shared with non-recruiting mail |
| **Keyword only** | Company uses a shared ATS platform (Greenhouse, iCIMS, Lever) with no unique sender address |

All filters apply the **Archive** action — matched emails skip the inbox and go directly to their label.

The old `doesNotHaveTheWord` job-board exclusion has been removed from every filter. Instead, a single upstream **Job Boards** filter catches LinkedIn, Indeed, Glassdoor, and ZipRecruiter first, so none of their emails ever reach the company filters.

---

## Filter catalog

### Job Boards
Catches and archives all mail from the four major job board platforms before any company filter can mislabel it.

| Platform | Method |
|---|---|
| LinkedIn, Indeed, Glassdoor, ZipRecruiter | Sender domain keyword match |

**Label:** `Job Boards`

---

### Aerospace & Defense

| Company | Method | Sender / Keyword |
|---|---|---|
| AeroVironment | Keyword | `"AeroVironment"`, `"avinc.com"` |
| Axient | Sender + keyword | `axient+autoreply@talent.icims.com` / `"Axient"` |
| Blue Origin | Sender + keyword | `blueorigin@myworkday.com` / `"Blue Origin"` |
| FIRST RF | Keyword | `"FIRST RF"` |
| General Dynamics Mission Systems | Sender + keyword | `gdms@nurture.icims.com` / `"General Dynamics"` |
| HII | Keyword | `"Huntington Ingalls"`, `"HII Talent"` |
| Jacobs / Amentum | Sender + keyword | `do_not_reply@invalidemail.com` / `"Amentum"` |
| Knight Federal Solutions | Keyword | `"Knight Federal Solutions"` |
| L3Harris Technologies | Keyword | `"L3Harris"`, `"L3 Harris"` |
| Leidos | Sender + keyword | `leidos@myworkday.com` / `"Leidos"` |
| Lockheed Martin | Sender + keyword | `@lmco.com`, `@lockheedmartin.vssend.com` / `"Lockheed Martin"` |
| METECS | Keyword | `"METECS"` |
| Northrop Grumman | Sender + keyword | `@northropgrumman.careers`, `@ngc.com` / `"Northrop Grumman"` |
| RTX / Raytheon | Keyword | `"Raytheon"`, `"RTX Careers"` |
| SAIC | Sender + keyword | `SAICCareers@invalidemail.com` / `"Science Applications International"` |
| Saronic | Keyword | `"Saronic"` |
| Scientific Research Corporation | Keyword | `"Scientific Research Corporation"` |
| Sierra Nevada Corporation | Keyword | `"Sierra Nevada Corporation"` |
| SpaceX | Keyword | `"SpaceX"` |
| Tactical Air Support | Keyword | `"Tactical Air Support"` |
| ZelTech | Keyword | `"ZelTechnologies"`, `"ZelTech"` |

---

### Colleges

| Institution | Method | Sender / Keyword |
|---|---|---|
| Florida Polytechnic University | Keyword | `"Florida Polytechnic"`, `"flpoly"` |
| UCF | Sender + keyword | `ucf@myworkday.com` / `"University of Central Florida"` |
| University of Florida | Keyword | `"University of Florida"`, `"UF Careers"` |
| USF | Sender + keyword | `no-reply@usf.edu` / `"University of South Florida"` |

---

### Delivery & Logistics

| Company | Method | Sender / Keyword |
|---|---|---|
| Delta Air Lines | Sender | `TalentAcquisitiondonotreply@delta.com`, `no-reply@panpowered.com` |
| DoorDash | Keyword | `"DoorDash"` (uses Greenhouse) |
| MTA | Sender + keyword | `mailer@transactional.talemetryservice.com` / `"Metropolitan Transportation Authority"` |
| Nike | Keyword | `"Nike Careers"`, `"NIKE, Inc."` (uses Workday) |

---

### Game Development & Entertainment

| Company | Method | Sender / Keyword |
|---|---|---|
| Aspyr | Keyword | `"Aspyr"` |
| Disney | Sender + keyword | `@disney.com`, `@lucasfilm.com`, `@pixar.com`, `@ilm.com`, `@espn.com` / `"Walt Disney"` |
| Electronic Arts | Keyword | `"Electronic Arts"`, `"EA Careers"` |
| Epic Games | Keyword | `"Epic Games"` (uses Greenhouse) |
| Hasbro | Keyword | `"Hasbro"` |
| Live Events x Pyrotecnico | Keyword | `"Pyrotecnico"`, `"liveevents.com"` |
| Nintendo | Keyword | `"Nintendo"` |
| PlayStation / Sony Interactive Entertainment | Sender + keyword | `@sony.com` / `"PlayStation"`, `"Sony Interactive Entertainment"` |
| Pokémon Company International | Keyword | `"The Pokémon Company"` |
| Rockstar Games | Sender + keyword | `@rockstargames.com` / `"Rockstar Games"` |
| Spotify | Keyword | `"Spotify"`, `"lifeatspotify.com"` (uses Lever) |
| Twitch | Keyword | `"Twitch" recruiting/careers/hiring` (Amazon subsidiary, can't isolate sender) |
| Warner Bros. Discovery | Sender + keyword | `@wbd.com` / `"Warner Bros. Discovery"` |
| ZeniMax | Keyword | `"ZeniMax"`, `"zenimax.com"` |

---

### Technology & Software

| Company | Method | Sender / Keyword |
|---|---|---|
| Adobe | Sender + keyword | `adobe@myworkday.com` / `"Adobe Careers"` |
| Amazon | Sender + keyword | `recruiting-systems-prod@amazon.com`, `noreply-ops-jobs@amazon.com` / `"Amazon Jobs"` |
| AMD | Keyword | `"AMD Careers"`, `"Advanced Micro Devices"` (uses iCIMS) |
| Azure Summit | Keyword | `"Azure Summit"` |
| DiSTI Corporation | Keyword | `"DiSTI"`, `"The DiSTI Corporation"` |
| IBM | Keyword | `"IBM Careers"`, `"IBM Talent"` |
| Microsoft | Sender + keyword | `@microsoft.com` + careers/recruiting keyword / `"Microsoft Careers"` |
| OpenAI | Sender + keyword | `@openai.com`, `@email.openai.com` + careers keyword / `"OpenAI Careers"` |
| Rovex Technologies | Keyword | `"Rovex Technologies Corporation"` |

---

## Notes on specific companies

**Microsoft & OpenAI** — their domains send far too much non-recruiting mail to match by sender alone, so the sender-based filters also require a careers-related keyword (`careers`, `recruiting`, `talent`, `application`, `interview`, `hiring`).

**Twitch** — owned by Amazon, so recruiting emails come from `@amazon.com`. The filter matches `"Twitch"` in combination with recruiting terms to avoid catching general Amazon emails.

**IBM** — the old filter matched bare `IBM`, which could hit anything. The new filter requires `"IBM Careers"` or `"IBM Talent"` to reduce false positives.

**SAIC** — the keyword fallback uses `"Science Applications International"` (the full legal name) instead of bare `SAIC` to avoid short-string false positives.

**EA** — `"Electronic Arts"` is used instead of bare `EA` for the same reason.

---

## Label structure

```
Job Boards/

Jobs/
├── Aerospace & Defense/
│   ├── AeroVironment
│   ├── Axient
│   ├── Blue Origin
│   ├── FIRST RF
│   ├── General Dynamics Mission Systems
│   ├── HII
│   ├── Jacobs/Amentum
│   ├── Knight Federal Solutions
│   ├── L3Harris Technologies
│   ├── Leidos
│   ├── Lockheed Martin
│   ├── METECS
│   ├── Northrop Grumman
│   ├── RTX
│   ├── SAIC
│   ├── Saronic
│   ├── Scientific Research Corporation
│   ├── Sierra Nevada Corporation
│   ├── SpaceX
│   ├── Tactical Air Support
│   └── ZelTech
├── Colleges/
│   ├── Flpoly
│   ├── UCF
│   ├── UF
│   └── USF
├── Delivery & Logistics/
│   ├── Delta Air Lines
│   ├── DoorDash
│   ├── MTA
│   └── Nike
├── Game Development & Entertainment/
│   ├── Aspyr
│   ├── Disney
│   ├── EA
│   ├── Epic Games
│   ├── Hasbro
│   ├── Live Events x Pyrotecnico
│   ├── Nintendo
│   ├── PlayStation
│   ├── Pokemon
│   ├── Rockstar
│   ├── Spotify
│   ├── Twitch
│   ├── Warner Bros. Discovery
│   └── ZeniMax
└── Technology & Software/
    ├── Adobe
    ├── Amazon
    ├── AMD
    ├── Azure Summit
    ├── DiSTI
    ├── IBM
    ├── Microsoft
    ├── OpenAI
    └── Rovex Technologies
```

---

## Importing into Gmail

1. Open [Gmail Settings](https://mail.google.com) → **See all settings**.
2. Go to the **Filters and Blocked Addresses** tab.
3. Click **Import filters** at the bottom.
4. Select `mailFilters.xml` and click **Open file**.
5. Review and click **Create filters**.

**Important:** Create the labels listed above in Gmail before importing, otherwise Gmail will create them automatically but may not nest them correctly under `Jobs/`.
