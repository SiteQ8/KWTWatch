# <img src="docs/about/mark.svg" width="36" height="36" alt="" align="center"> KWTWatch

<!-- film -->
![Ten seconds of KWTWatch: the name of a supplier is typed, the claim about it moves into the first list with its name underlined, and the briefing of the last 24 hours is copied](docs/about/flow.gif)

What ransomware groups claim about their victims, with the Gulf first. Open it when you hear that a gang has named someone you know, and read it as a claim.

**[Open it](https://siteq8.github.io/KWTWatch/)** | [How it works](https://siteq8.github.io/KWTWatch/about/) | [بالعربية](#بالعربية)
<!-- /film -->

The groups name their victims on sites of their own, and [ransomware.live](https://www.ransomware.live) collects what they write there. The page opens with a made-up sample, in which every group and organisation is invented. Choose **Live** and your browser asks ransomware.live for its latest claims, then again every half hour. Beside the claims it keeps a directory of 28 groups, with what public reports say about each one and a link to every report.

There is nothing to install and no account. To run your own copy:

```bash
git clone https://github.com/SiteQ8/KWTWatch.git
cd KWTWatch
python3 -m http.server 8000 --directory docs
```

## The views

| View | What it shows |
|---|---|
| Claims | The list, with the Gulf first. A claim you save stays, also after it has left the list |
| Briefing | The last 24 hours by sector, to copy as Markdown or to print |
| Sectors | The claims by sector and by each of the six Gulf states |
| 30 days | How many claims came on each day, the Gulf beside the rest |
| Indicators | IP addresses, domains, SHA-256 hashes and CVE numbers found in the texts of the claims |
| Groups | 22 groups that public reports have named in the Gulf, then 6 other names, each with its reports |
| Techniques | 19 techniques of MITRE ATT&CK version 20 and the groups that use them |
| Vulnerabilities | Of 50 entries that the NVD published in the last seven days, the ones scored 7 or higher |
| Saved | The claims you kept |

Search looks through claims and groups together. Above the list there is a field for names of your own, such as your organisation and its suppliers. A claim that mentions one of them moves up to the first list, and the counts keep it apart from the claims about the Gulf.

## What counts as the Gulf

A claim is about the Gulf when its country is Kuwait, Saudi Arabia, the UAE, Qatar, Bahrain or Oman, or when its text names one of them, one of their main cities or the GCC. Names are matched as whole words, so Romania is not taken for Oman.

## The directory of groups

The groups are in [`docs/js/actors.js`](docs/js/actors.js). Each entry has the other names of the group, what is published about it, the reports it was read from, and a few techniques with the page that lists them:

```js
{
  name: 'Group Z', aliases: ['Another name'],
  kind: 'Ransomware', gulf: true,
  known: 'Named a shipping company in Oman.',
  sources: [
    ['Example Labs', '3 March 2025', 'Group Z in the Gulf',
     'https://labs.example/group-z'],
  ],
  uses: ['T1566', 'T1105'], listed: 'G0000',
},
```

This entry is invented. A source is the publisher, the date, the title and the link. `gulf` is true when one of the sources names a target, a victim or a claim in the six Gulf states, and an entry can have `from`, the attribution of those sources. `listed` is the page that gives the techniques: the number of the group in ATT&CK, or the name and link of an advisory.

The directory was last checked against its sources on 22 December 2026. A statement without a source does not go in, and neither does the name of a private victim.

## Where the data comes from

| Source | What it gives | When it is asked |
|---|---|---|
| ransomware.live, `api.ransomware.live/v2` | The latest claims | In live mode, every half hour |
| National Vulnerability Database, `services.nvd.nist.gov` | New CVE entries | When you open Vulnerabilities in live mode, or when you press the button there |

Your browser asks both of them directly, so they see its address. Nothing you type is sent to either.

The free service of ransomware.live is for personal and non-commercial use. Its [terms](https://ransomware.live/t&c) ask that it is named with a link wherever its data is shown. It renews its list every 30 minutes, so the page does not ask more often. This product uses the NVD API but is not endorsed or certified by the NVD.

## Limits

- A claim is what the criminals say. It can be false, old or about another company with the same name, so confirm it before you name a victim.
- ransomware.live gives its latest claims only, so in live mode the first days of the 30 are empty.
- The indicators are picked out by pattern. A domain in a claim is often the victim's own.
- The directory gives a few reports for each group. It is a way in, not a full profile, and a group in the second list may well be active in the Gulf.
- Attribution, counts and shares are those of the reports. Two of them count Arab countries, or Iran and Iraq, together with the Gulf, and the line says so.
- What you save and the names you watch are kept in the browser, and anyone who uses the same browser can read them.

## Keys

`/` goes to the search. `g` and then a letter opens a view: `f` claims, `b` briefing, `s` sectors, `t` 30 days, `i` indicators, `a` groups, `k` saved.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

My textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), takes three things from this tool: the directory of groups for chapter 2, how to read a claim before anyone has confirmed it for chapter 19, and an exercise there in which the student writes the morning briefing.

KWTWatch is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
ما تقوله عصابات الفدية عن ضحاياها، والخليج العربي أولا، فافتحها حين تسمع أن عصابة ذكرت جهة تعرفها، واقرأ ما فيها على أنه ادعاء.

**[افتحها](https://siteq8.github.io/KWTWatch/)** | [شرحها](https://siteq8.github.io/KWTWatch/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

ينتقل من هذه الأداة إلى كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) دليل المجموعات في الفصل الثاني، وكيف يقرأ الادعاء قبل أن يؤكده أحد في الفصل الرابع عشر، ومعه تمرين يكتب فيه الطالب موجز الصباح.

&rlm;KWTWatch من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## Tests

`node --test` runs the page in a pretended document and reads what it writes. It needs Node and nothing else.

## Licence

MIT, see [LICENSE](LICENSE).
