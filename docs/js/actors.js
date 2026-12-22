// The groups in the directory, last checked against the pages linked here on 22 December 2026.
// known is what the sources say, each one given as [publisher, date, title, link]. A title may be shortened.
// gulf is true when one of them names a target, a victim or a claim in the six Gulf states. from is their attribution, not ours.
// uses are techniques of MITRE ATT&CK version 20. listed is the page that gives them: the number of a group in ATT&CK, or [name, link].
const GROUPS = [
  {
    name: 'APT33', aliases: ['Elfin', 'Holmium', 'Peach Sandstorm', 'Refined Kitten'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'A business group in Saudi Arabia with aviation holdings, and lures that posed as jobs at a Saudi petrochemical company.',
    sources: [
      ['FireEye', 'September 2017', 'Operations and techniques of APT33', 'https://www.zawya.com/en/press-release/fireeye-reveals-operations-techniques-of-iranian-hacking-group-named-apt33-szjs958u'],
      ['CrowdStrike', '12 December 2019', 'Who is Refined Kitten?', 'https://www.crowdstrike.com/en-us/blog/who-is-refined-kitten/'],
    ],
    uses: ['T1566', 'T1110', 'T1059'], listed: 'G0064',
  },
  {
    name: 'MuddyWater', aliases: ['Static Kitten', 'Seedworm', 'Mercury', 'Mango Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Government agencies in Kuwait and the UAE.',
    sources: [
      ['Anomali', '10 February 2021', 'Static Kitten attacking Kuwait, UAE', 'https://www.anomali.com/press/irans-static-kitten-cyberespionage-group-actively-attacking-kuwait-uae'],
    ],
    uses: ['T1566', 'T1059', 'T1105'], listed: 'G0069',
  },
  {
    name: 'OilRig', aliases: ['APT34', 'Helix Kitten', 'Hazel Sandstorm', 'Earth Simnavaz'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Financial and technology organisations in Saudi Arabia in 2016, and critical infrastructure in the UAE in 2024, the energy sector above all.',
    sources: [
      ['Palo Alto Networks', '26 May 2016', 'The OilRig campaign', 'https://unit42.paloaltonetworks.com/the-oilrig-campaign-attacks-on-saudi-arabian-organizations-deliver-helminth-backdoor/'],
      ['UAE Cyber Security Council', '14 October 2024', 'Alert 533, Earth Simnavaz cyberattacks on the UAE and the Gulf', 'https://assets.adgm.com/download/assets/20241014+Cyber+Security+Council+Alert+533.pdf/c371d4e88b9511ef80921e9e7d40b323'],
    ],
    uses: ['T1566', 'T1195', 'T1505', 'T1071'], listed: 'G0049',
  },
  {
    name: 'APT35', aliases: ['Magic Hound', 'Charming Kitten', 'Phosphorus', 'Mint Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'People expected at the Think 20 summit in Saudi Arabia, reached with false invitations by email.',
    sources: [
      ['Microsoft', '28 October 2020', 'Cyberattacks target international conference attendees', 'https://blogs.microsoft.com/on-the-issues/2020/10/28/cyberattacks-phosphorus-t20-munich-security-conference/'],
    ],
    uses: ['T1566', 'T1190'], listed: 'G0059',
  },
  {
    name: 'APT42', aliases: [], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'A women\'s rights defender based in the Gulf, one of three people whose email, files and contacts were opened.',
    sources: [
      ['Human Rights Watch', '5 December 2022', 'State-backed hacking of activists, journalists, politicians', 'https://www.hrw.org/news/2022/12/05/iran-state-backed-hacking-activists-journalists-politicians'],
    ],
    uses: ['T1566'], listed: 'G1044',
  },
  {
    name: 'APT39', aliases: ['Chafer', 'Remix Kitten'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Air transport and government in Kuwait and Saudi Arabia.',
    sources: [
      ['Bitdefender', '21 May 2020', 'Iranian Chafer APT in Kuwait and Saudi Arabia', 'https://www.bitdefender.com/en-us/blog/labs/iranian-chafer-apt-targeted-air-transportation-and-government-in-kuwait-and-saudi-arabia'],
    ],
    uses: ['T1566', 'T1190', 'T1505', 'T1071'], listed: 'G0087',
  },
  {
    name: 'Fox Kitten', aliases: ['Pioneer Kitten', 'Parisite', 'UNC757', 'Lemon Sandstorm'], kind: 'Espionage, and access sold to ransomware groups', from: 'Iran', gulf: true,
    known: 'Organisations in the UAE are among its victims outside the United States.',
    sources: [
      ['FBI, CISA and DC3', '28 August 2024', 'Iran-based cyber actors enabling ransomware attacks, AA24-241A', 'https://www.ic3.gov/CSA/2024/240828.pdf'],
    ],
    uses: ['T1190', 'T1505', 'T1078'], listed: 'G0117',
  },
  {
    name: 'Scarred Manticore', aliases: ['DEV-0861', 'Storm-0861'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Government, military and telecom organisations, with victims in Saudi Arabia, the UAE, Kuwait and Oman. In Israel and Albania it handed networks over to Void Manticore.',
    sources: [
      ['Check Point', '31 October 2023', 'The Scarred Manticore is listening', 'https://research.checkpoint.com/2023/from-albania-to-the-middle-east-the-scarred-manticore-is-listening/'],
      ['Check Point', '20 May 2024', 'Bad Karma, No Justice', 'https://research.checkpoint.com/2024/bad-karma-no-justice-void-manticore-destructive-activities-in-israel/'],
    ],
    uses: ['T1059', 'T1505', 'T1071'],
    listed: ['IMDA Singapore, on the 2023 report', 'https://www.imda.gov.sg/-/media/imda/files/regulations-and-licensing/regulations/advisories/infocomm-media-cyber-security/scarred-manticore-advisory.pdf'],
  },
  {
    name: 'Void Manticore', aliases: ['Homeland Justice', 'Handala', 'Banished Kitten', 'Red Sandstorm'], kind: 'Sabotage', from: 'Iran', gulf: true,
    known: 'As Handala it claimed attacks on three government bodies in Dubai in April 2026, which could not be verified. As Homeland Justice it wiped systems of the government of Albania in July 2022.',
    sources: [
      ['bne IntelliNews', '12 April 2026', 'Hackers claim attack on Dubai government infrastructure', 'https://www.intellinews.com/iran-linked-hackers-claim-major-cyberattack-on-dubai-government-infrastructure-436840/'],
      ['Check Point', '12 March 2026', 'Handala Hack, modus operandi', 'https://research.checkpoint.com/2026/handala-hack-unveiling-groups-modus-operandi/'],
      ['FBI and CISA', '21 September 2022', 'Cyber operations against the government of Albania, AA22-264A', 'https://www.ic3.gov/CSA/2022/220921.pdf'],
    ],
    uses: ['T1190', 'T1505', 'T1485', 'T1486'], listed: 'G1055',
  },
  {
    name: 'Leafminer', aliases: ['Raspite'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Saudi Arabia, the UAE, Qatar, Kuwait and Bahrain are on its list of 809 targets.',
    sources: [
      ['Symantec', '25 July 2018', 'Leafminer, new espionage campaigns', 'https://www.security.com/threat-intelligence/leafminer-espionage-middle-east'],
    ],
    uses: ['T1189', 'T1110', 'T1003'], listed: 'G0077',
  },
  {
    name: 'Tortoiseshell', aliases: ['Imperial Kitten', 'Crimson Sandstorm', 'Yellow Liderc'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'IT providers in Saudi Arabia, as a way to reach their customers.',
    sources: [
      ['Symantec', '18 September 2019', 'Tortoiseshell group targets IT providers in Saudi Arabia', 'https://www.security.com/threat-intelligence/tortoiseshell-apt-supply-chain'],
      ['The Hacker News', '10 November 2023', 'Imperial Kitten targeting the Middle East', 'https://thehackernews.com/2023/11/iran-linked-imperial-kitten-cyber-group.html'],
    ],
    uses: ['T1189', 'T1566', 'T1505'], listed: 'G1012',
  },
  {
    name: 'Agrius', aliases: ['Pink Sandstorm', 'Agonizing Serpens'], kind: 'Sabotage', from: 'Iran', gulf: true,
    known: 'A critical facility owned by the state in the UAE, judging by the message inside its wiper Apostle.',
    sources: [
      ['SentinelOne', '25 May 2021', 'From wiper to ransomware, the evolution of Agrius', 'https://sentinelone.com/labs/from-wiper-to-ransomware-the-evolution-of-agrius/'],
    ],
    uses: ['T1190', 'T1505', 'T1485'], listed: 'G1030',
  },
  {
    name: 'Moses Staff', aliases: ['Abraham\'s Ax', 'Cobalt Sapling', 'Marigold Sandstorm'], kind: 'Sabotage', from: 'Iran', gulf: true,
    known: 'Under a second name, Abraham\'s Ax, it went after government ministries in Saudi Arabia and published what it said was their data.',
    sources: [
      ['Secureworks', '26 January 2023', 'Abraham\'s Ax likely linked to Moses Staff', 'https://www.sophos.com/en-us/blog/abrahams-ax-likely-linked-to-moses-staff'],
    ],
    uses: ['T1190', 'T1505', 'T1486'], listed: 'G1009',
  },
  {
    name: 'Molerats', aliases: ['Gaza Cybergang', 'TA402'], kind: 'Espionage', from: 'an Arabic speaking group', gulf: true,
    known: 'The UAE, Egypt and Yemen were the main countries it worked in, and the IT and incident response staff of government bodies its first targets.',
    sources: [
      ['Kaspersky', '28 September 2015', 'Government IT and incident response staff targeted', 'https://www.kaspersky.com/about/press-releases/kaspersky-lab-warning-government-it-and-incident-response-staff-targeted-by-cyberattacks-in-middle-east-north-africa'],
      ['Proofpoint', '14 November 2023', 'TA402 uses IronWind infection chains', 'https://www.proofpoint.com/us/blog/threat-insight/ta402-uses-complex-ironwind-infection-chains-target-middle-east-based-government'],
    ],
    uses: ['T1566', 'T1059'], listed: 'G0021',
  },
  {
    name: 'Volatile Cedar', aliases: ['Lebanese Cedar'], kind: 'Espionage', from: 'a Lebanese group', gulf: true,
    known: 'Telecom, IT and hosting companies, some of them in Saudi Arabia and the UAE.',
    sources: [
      ['ClearSky', '28 January 2021', 'Lebanese Cedar APT', 'https://www.clearskysec.com/cedar/'],
      ['SecurityWeek', '29 January 2021', 'Lebanese threat actor compromised hundreds of servers', 'https://www.securityweek.com/elusive-lebanese-threat-actor-compromised-hundreds-servers'],
    ],
    uses: ['T1190', 'T1505'], listed: 'G0123',
  },
  {
    name: 'Dark Caracal', aliases: [], kind: 'Espionage', from: 'Lebanon', gulf: true,
    known: 'Qatar and Saudi Arabia are among the more than 20 countries where people were hit.',
    sources: [
      ['EFF and Lookout', '18 January 2018', 'Malware espionage campaign infecting thousands', 'https://www.eff.org/press/releases/eff-and-lookout-uncover-new-malware-espionage-campaign-infecting-thousands-around'],
      ['SMEX', '20 January 2018', 'Beirut-based global cyber espionage campaign', 'https://smex.org/beirut-based-global-cyber-espionage-campaign-a-threat-to-local-freedoms/'],
    ],
    uses: ['T1566', 'T1189', 'T1005'], listed: 'G0070',
  },
  {
    name: 'Lazarus', aliases: ['Hidden Cobra', 'Diamond Sleet'], kind: 'Theft and espionage', from: 'North Korea', gulf: true,
    known: 'Kuwait is one of 17 countries where the UN was looking into North Korean attacks on banks and exchanges. Its BlueNoroff unit had victims in the UAE.',
    sources: [
      ['UN Panel of Experts', '30 August 2019', 'S/2019/691, paragraphs 57 to 60', 'https://documents.un.org/doc/undoc/gen/n19/243/04/pdf/n1924304.pdf'],
      ['Kaspersky', '13 January 2022', 'The BlueNoroff cryptocurrency hunt is still on', 'https://securelist.com/the-bluenoroff-cryptocurrency-hunt-is-still-on/105488/'],
    ],
    uses: ['T1566', 'T1059', 'T1105'], listed: 'G0032',
  },
  {
    name: 'Rhysida', aliases: [], kind: 'Ransomware', gulf: true,
    known: 'Listed Kuwait\'s Ministry of Finance on its site on 25 September 2023 and gave it seven days to pay.',
    sources: [
      ['The Record', '26 September 2023', 'Kuwait isolates some government systems', 'https://therecord.media/kuwait-isolates-systems-after-ransomware-attack'],
    ],
    uses: ['T1078', 'T1190', 'T1566', 'T1486'], listed: ['AA23-319A, November 2023', 'https://www.ic3.gov/CSA/2023/231115.pdf'],
  },
  {
    name: 'LockBit', aliases: ['Bitwise Spider'], kind: 'Ransomware', gulf: true,
    known: 'Behind more than a third of the ransomware attacks in the six Gulf states between March 2022 and February 2023. Police took over its services in February 2024, and by May it was trying to rebuild.',
    sources: [
      ['SOCRadar', 'May 2023', 'GCC Threat Landscape Report', 'https://socradar.io/wp-content/uploads/2023/05/Gcc-Report-v2-1.pdf'],
      ['National Crime Agency', '7 May 2024', 'LockBit leader unmasked and sanctioned', 'https://www.nationalcrimeagency.gov.uk/news/lockbit-leader-unmasked-and-sanctioned'],
      ['CrowdStrike', '1 October 2024', 'Indictment of Indrik Spider, ties to Bitwise Spider', 'https://crowdstrike.com/en-us/blog/authorities-indict-indrik-spider-members-detail-ties-bitwise-spider-russian-state'],
    ],
    uses: ['T1190', 'T1566', 'T1078', 'T1486', 'T1490'], listed: ['AA23-165A, June 2023', 'https://www.ic3.gov/CSA/2023/230614.pdf'],
  },
  {
    name: 'RansomHub', aliases: ['Cyclops', 'Knight'], kind: 'Ransomware', gulf: true,
    known: 'First among ransomware groups in the Gulf region with a share of 20.9 percent, in a report that counts Iran and Iraq as well. Rented to other crews, and known before as Cyclops and Knight.',
    sources: [
      ['SOCRadar', '18 August 2026', 'Gulf Region Threat Landscape Report 2026', 'https://socradar.io/resources/report/gulf-region-threat-landscape-report-2026/'],
      ['FBI, CISA and partners', '29 August 2024', 'RansomHub ransomware', 'https://www.ic3.gov/CSA/2024/240829.pdf'],
    ],
    uses: ['T1190', 'T1566', 'T1110', 'T1486', 'T1490'], listed: ['AA24-242A, August 2024', 'https://www.ic3.gov/CSA/2024/240829.pdf'],
  },
  {
    name: 'Cl0p', aliases: ['TA505', 'FIN11'], kind: 'Ransomware', gulf: true,
    known: 'Nine attacks in Arab countries in 2025, as many as Qilin and more than any other group, with Saudi Arabia, Kuwait and Oman among those countries. In 2023 it stole data through a new flaw in MOVEit Transfer.',
    sources: [
      ['Naif University Press', '2026', 'Ransomware Trends Report in Arab Countries 2025', 'https://nup.nauss.edu.sa/index.php/sr/catalog/download/378/312/4605?inline=1'],
      ['FBI and CISA', '7 June 2023', 'Cl0p exploits a MOVEit vulnerability', 'https://ic3.gov/CSA/2023/230607.pdf'],
      ['US Department of Health', '13 June 2023', 'Threat Actor Profile: FIN11', 'https://www.hhs.gov/sites/default/files/threat-profile-june-2023.pdf'],
    ],
    uses: ['T1190', 'T1505', 'T1041'], listed: ['AA23-158A, June 2023', 'https://ic3.gov/CSA/2023/230607.pdf'],
  },
  {
    name: 'Medusa', aliases: [], kind: 'Ransomware', gulf: true,
    known: 'With Embargo it came next after Everest among the ransomware groups that attacked the UAE in 2025. It had more than 500 victims in critical sectors by April 2026.',
    sources: [
      ['CYFIRMA', '8 October 2025', 'Cyber Threat Landscape Report, UAE', 'https://www.cyfirma.com/research/cyber-threat-landscape-report-united-arab-emirates-uae/'],
      ['CISA, FBI and HHS', '12 March 2025, updated 18 August 2026', 'Medusa ransomware', 'https://www.ic3.gov/CSA/2026/260818.pdf'],
    ],
    uses: ['T1566', 'T1190', 'T1486', 'T1490'], listed: ['AA25-071A, August 2026', 'https://www.ic3.gov/CSA/2026/260818.pdf'],
  },
  {
    name: 'Black Basta', aliases: ['UNC4393'], kind: 'Ransomware', gulf: false,
    known: 'Had hit more than 500 organisations by May 2024.',
    sources: [
      ['FBI, CISA and partners', '10 May 2024, updated 8 November 2024', 'Black Basta ransomware', 'https://www.ic3.gov/CSA/2024/240511.pdf'],
      ['Mandiant', '29 July 2024', 'UNC4393 goes gently into the Silentnight', 'https://cloud.google.com/blog/topics/threat-intelligence/unc4393-goes-gently-into-silentnight'],
    ],
    uses: ['T1566', 'T1190', 'T1486', 'T1490'], listed: ['AA24-131A, November 2024', 'https://www.ic3.gov/CSA/2024/240511.pdf'],
  },
  {
    name: 'Akira', aliases: ['Howling Scorpius', 'Punk Spider', 'Gold Sahara'], kind: 'Ransomware', gulf: false,
    known: 'Often comes in through a VPN that has no second factor. It had claimed about 244 million dollars in ransoms by September 2025.',
    sources: [
      ['FBI, CISA, Europol and partners', '18 April 2024, updated 13 November 2025', 'Akira ransomware', 'https://www.ic3.gov/CSA/2025/251113.pdf'],
    ],
    uses: ['T1133', 'T1190', 'T1078', 'T1486', 'T1490'], listed: ['AA24-109A, November 2025', 'https://www.ic3.gov/CSA/2025/251113.pdf'],
  },
  {
    name: 'Play', aliases: ['Playcrypt'], kind: 'Ransomware', gulf: false,
    known: 'Presumed to be a closed group, it leaves victims an email address in place of a price. About 900 organisations had been hit by May 2025.',
    sources: [
      ['FBI, CISA and ASD', '18 December 2023, updated 4 June 2025', 'Play ransomware', 'https://www.ic3.gov/CSA/2025/250604.pdf'],
    ],
    uses: ['T1190', 'T1133', 'T1078', 'T1486'], listed: ['AA23-352A, June 2025', 'https://www.ic3.gov/CSA/2025/250604.pdf'],
  },
  {
    name: 'BianLian', aliases: [], kind: 'Extortion', gulf: false,
    known: 'Steals data and threatens to publish it. It stopped encrypting around January 2024.',
    sources: [
      ['FBI, CISA and ASD', '16 May 2023, updated 20 November 2024', 'BianLian data extortion group', 'https://www.ic3.gov/CSA/2024/241120.pdf'],
    ],
    uses: ['T1133', 'T1078', 'T1567'], listed: ['AA23-136A, November 2024', 'https://www.ic3.gov/CSA/2024/241120.pdf'],
  },
  {
    name: '8Base', aliases: [], kind: 'Ransomware', gulf: false,
    known: 'Four people said to lead it were arrested and 27 servers taken down in February 2025.',
    sources: [
      ['Europol', '11 February 2025', 'Key figures behind Phobos and 8Base arrested', 'https://europol.europa.eu/media-press/newsroom/news/key-figures-behind-phobos-and-8base-ransomware-arrested-in-international-cybercrime-crackdown'],
      ['Help Net Security', '11 February 2025', '8Base leaders arrested, leak site seized', 'https://helpnetsecurity.com/2025/02/11/8base-ransomware-group-leaders-arrested-leak-site-seized-phobos'],
    ],
    uses: ['T1566', 'T1486', 'T1490'], listed: ['US Department of Health, November 2023', 'https://www.hhs.gov/sites/default/files/8base-ransomware-analyst-note.pdf'],
  },
  {
    name: 'DEV-0270', aliases: ['Nemesis Kitten', 'Storm-0270'], kind: 'Ransomware', from: 'Iran', gulf: false,
    known: 'A branch of APT35 that locks disks with BitLocker, the tool that comes with Windows, and asks for a ransom.',
    sources: [
      ['Microsoft', '7 September 2022', 'Profiling DEV-0270, ransomware operations of Phosphorus', 'https://www.microsoft.com/en-us/security/blog/2022/09/07/profiling-dev-0270-phosphorus-ransomware-operations/'],
    ],
    uses: ['T1190', 'T1053', 'T1486'], listed: 'G0059',
  },
];

// The techniques above, with the names and the order of MITRE ATT&CK for Enterprise. One that serves several tactics stands under the first.
const TECHNIQUES = [
  ['Initial access', 'T1078', 'Valid Accounts'],
  ['Initial access', 'T1133', 'External Remote Services'],
  ['Initial access', 'T1189', 'Drive-by Compromise'],
  ['Initial access', 'T1190', 'Exploit Public-Facing Application'],
  ['Initial access', 'T1195', 'Supply Chain Compromise'],
  ['Initial access', 'T1566', 'Phishing'],
  ['Execution', 'T1053', 'Scheduled Task/Job'],
  ['Execution', 'T1059', 'Command and Scripting Interpreter'],
  ['Persistence', 'T1505', 'Server Software Component'],
  ['Credential access', 'T1003', 'OS Credential Dumping'],
  ['Credential access', 'T1110', 'Brute Force'],
  ['Collection', 'T1005', 'Data from Local System'],
  ['Command and control', 'T1071', 'Application Layer Protocol'],
  ['Command and control', 'T1105', 'Ingress Tool Transfer'],
  ['Exfiltration', 'T1041', 'Exfiltration Over C2 Channel'],
  ['Exfiltration', 'T1567', 'Exfiltration Over Web Service'],
  ['Impact', 'T1485', 'Data Destruction'],
  ['Impact', 'T1486', 'Data Encrypted for Impact'],
  ['Impact', 'T1490', 'Inhibit System Recovery'],
];
