<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/about/logo-dark.svg">
    <img src="docs/about/logo.svg" height="84" alt="KWTWatch">
  </picture>
</p>
<!-- /logo -->

# KWTWatch

Ransomware groups name their victims on sites of their own. KWTWatch is a page that reads those claims from [ransomware.live](https://www.ransomware.live), puts the ones about the Gulf first, and keeps a directory of 28 groups with what public reports say about each one and a link to every report.

**[Open the page](https://siteq8.github.io/KWTWatch/)**

![The claims about the Gulf, in the made-up sample](docs/about/shot-en.webp)

It opens with a made-up sample, in which every group and organisation is invented. Choose **Live** and your browser asks ransomware.live for its latest claims, then again every half hour.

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

Search looks through claims and groups together. Above the list there is a field for names of your own, such as your organisation and its suppliers. A claim that mentions one of them moves up to the first list.

## What counts as the Gulf

A claim is about the Gulf when its country is Kuwait, Saudi Arabia, the UAE, Qatar, Bahrain or Oman, or when its text names one of them, one of their main cities or the GCC. Names are matched as whole words, so Romania is not taken for Oman.

## The directory of groups

The groups are in [`docs/js/actors.js`](docs/js/actors.js). Each entry has the other names of the group, what is published about it, the reports it was read from, and a few techniques with the page that lists them:

```js
{
  name: 'MuddyWater', aliases: ['Static Kitten', 'Seedworm', 'Mercury', 'Mango Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
  known: 'Government agencies in Kuwait and the UAE.',
  sources: [
    ['Anomali', '10 February 2021', 'Static Kitten attacking Kuwait, UAE', 'https://www.anomali.com/press/irans-static-kitten-cyberespionage-group-actively-attacking-kuwait-uae'],
  ],
  uses: ['T1566', 'T1059', 'T1105'], listed: 'G0069',
},
```

A source is the publisher, the date, the title and the link. `gulf` is true when one of the sources names a target, a victim or a claim in the six Gulf states, and `from` is the attribution of those sources. `listed` is the page that gives the techniques: the number of the group in ATT&CK, or the name and link of an advisory.

The directory was last checked against its sources on 22 December 2026. A statement without a source does not go in, and neither does the name of a private victim.

## Where the data come from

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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="docs/about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

KWTWatch is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). Every line in the directory of groups carries its source and date. A new report about a group active in the Gulf changes the line, and with it what the chapter says about that group. It adds:

- A directory of 28 groups, with a source, a date and a link for every statement (chapter 2, Threat Actors and Landmark Incidents)
- How to read a claim on a leak site before anyone has confirmed it (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- An exercise in which the student writes the morning briefing from the claims of the last 24 hours (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/KWTWatch/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="docs/about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

صفحة تقرأ ما تعلنه عصابات الفدية عن ضحاياها وتضع ما يخص الخليج العربي في أعلاها، وفيها دليل بالمجموعات وما قالته التقارير المنشورة عن كل منها.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

لكل سطر في دليل المجموعات مصدره وتاريخه، فإذا نشر تقرير جديد عن مجموعة نشطت في الخليج العربي تغير السطر وتغير ما يقوله الفصل عنها.

- دليل يضم 28 مجموعة ولكل معلومة فيه مصدر وتاريخ ورابط إلى التقرير (الفصل 2، التهديدات والمهاجمون)
- كيف يقرأ ادعاء عصابة الفدية على موقعها قبل أن يؤكده أحد (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- تمرين يكتب فيه الطالب موجز الصباح من ادعاءات آخر 24 ساعة (الفصل 14، مراقبة الأمن والعمليات الأمنية)

في [صفحة عن الأداة](https://siteq8.github.io/KWTWatch/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## Licence

MIT, see [LICENSE](LICENSE).
