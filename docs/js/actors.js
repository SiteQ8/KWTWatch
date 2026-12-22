// The groups in the directory. Each one gives what a public report says about it, who said it and when.
// gulf is true when that report is about the Gulf. from is the attribution of the report, not ours.
const GROUPS = [
  {
    name: 'APT33', aliases: ['Elfin', 'Refined Kitten', 'Peach Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'A Saudi group with aviation holdings, and lures that posed as jobs at a Saudi petrochemical company.',
    source: 'FireEye, September 2017', uses: ['T1566', 'T1110', 'T1059'],
  },
  {
    name: 'MuddyWater', aliases: ['Static Kitten', 'Mercury', 'Mango Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Government agencies in Kuwait and the UAE.',
    source: 'Anomali, February 2021', uses: ['T1566', 'T1059', 'T1105'],
  },
  {
    name: 'OilRig', aliases: ['APT34', 'Helix Kitten', 'Hazel Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Financial and technology organisations in Saudi Arabia in 2016, government bodies in the UAE in 2024.',
    source: 'Palo Alto Networks, May 2016, and Trend Micro, October 2024', uses: ['T1566', 'T1505', 'T1071'],
  },
  {
    name: 'APT35', aliases: ['Charming Kitten', 'Phosphorus', 'Mint Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'People expected at the Think 20 summit in Saudi Arabia.',
    source: 'Microsoft, October 2020', uses: ['T1566', 'T1190'],
  },
  {
    name: 'APT42', aliases: [], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'A women\'s rights defender based in the Gulf, whose accounts were opened.',
    source: 'Human Rights Watch, December 2022', uses: ['T1566'],
  },
  {
    name: 'APT39', aliases: ['Chafer', 'Remix Kitten'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Air transport and government in Kuwait and Saudi Arabia.',
    source: 'Bitdefender, May 2020', uses: ['T1566', 'T1190', 'T1505', 'T1071'],
  },
  {
    name: 'Fox Kitten', aliases: ['Pioneer Kitten', 'Parisite', 'UNC757', 'Lemon Sandstorm'], kind: 'Espionage, and access sold to ransomware groups', from: 'Iran', gulf: true,
    known: 'Organisations in the UAE are among its victims outside the United States.',
    source: 'FBI, CISA and DC3, August 2024', uses: ['T1190', 'T1505', 'T1078'],
  },
  {
    name: 'Scarred Manticore', aliases: ['Storm-0861'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Government, military and telecom organisations in Saudi Arabia, the UAE, Kuwait and Oman.',
    source: 'Check Point, October 2023', uses: ['T1190', 'T1505', 'T1071'],
  },
  {
    name: 'Leafminer', aliases: ['Raspite'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'Its list of targets covers Saudi Arabia, the UAE, Qatar, Kuwait and Bahrain.',
    source: 'Symantec, July 2018', uses: ['T1189', 'T1110', 'T1003'],
  },
  {
    name: 'Imperial Kitten', aliases: ['Tortoiseshell', 'Crimson Sandstorm'], kind: 'Espionage', from: 'Iran', gulf: true,
    known: 'IT providers in Saudi Arabia, as a way to reach their clients.',
    source: 'Symantec, September 2019', uses: ['T1195', 'T1189'],
  },
  {
    name: 'Agrius', aliases: ['Pink Sandstorm'], kind: 'Sabotage', from: 'Iran', gulf: true,
    known: 'A critical facility owned by the state in the UAE.',
    source: 'SentinelOne, May 2021', uses: ['T1190', 'T1505', 'T1485'],
  },
  {
    name: 'Moses Staff', aliases: ['Cobalt Sapling', 'Marigold Sandstorm'], kind: 'Sabotage', from: 'Iran', gulf: true,
    known: 'The UAE is one of the countries outside Israel where it had victims.',
    source: 'Cybereason, February 2022', uses: ['T1190', 'T1505', 'T1486'],
  },
  {
    name: 'Molerats', aliases: ['Gaza Cybergang', 'TA402'], kind: 'Espionage', from: 'an Arabic speaking group', gulf: true,
    known: 'The UAE was one of the three countries where it was most active.',
    source: 'Kaspersky, September 2015', uses: ['T1566', 'T1059'],
  },
  {
    name: 'Volatile Cedar', aliases: ['Lebanese Cedar'], kind: 'Espionage', from: 'Lebanon', gulf: true,
    known: 'Telecom and internet providers in Saudi Arabia and the UAE.',
    source: 'ClearSky, January 2021', uses: ['T1190', 'T1505'],
  },
  {
    name: 'Dark Caracal', aliases: [], kind: 'Espionage', from: 'Lebanon', gulf: true,
    known: 'Qatar and Saudi Arabia are among the more than 20 countries where victims were found.',
    source: 'Lookout and EFF, January 2018', uses: ['T1566', 'T1189', 'T1005'],
  },
  {
    name: 'Lazarus', aliases: ['Hidden Cobra', 'Diamond Sleet'], kind: 'Theft and espionage', from: 'North Korea', gulf: true,
    known: 'Kuwait is one of 17 countries where attacks on banks and exchanges were under investigation.',
    source: 'UN Panel of Experts, August 2019', uses: ['T1566', 'T1059', 'T1105'],
  },
  {
    name: 'Rhysida', aliases: [], kind: 'Ransomware', gulf: true,
    known: 'Listed Kuwait\'s Ministry of Finance on its site on 25 September 2023.',
    source: 'The Record, September 2023', uses: ['T1133', 'T1566', 'T1486'],
  },
  {
    name: 'LockBit', aliases: ['Bitwise Spider'], kind: 'Ransomware', gulf: false,
    known: 'Police seized its servers in February 2024, and by May it was trying to rebuild.',
    source: 'National Crime Agency, May 2024', uses: ['T1190', 'T1566', 'T1078', 'T1486', 'T1490'],
  },
  {
    name: 'Black Basta', aliases: ['UNC4393'], kind: 'Ransomware', gulf: false,
    known: 'Had hit more than 500 organisations by May 2024.',
    source: 'CISA and FBI, May 2024', uses: ['T1566', 'T1190', 'T1486', 'T1490'],
  },
  {
    name: 'Cl0p', aliases: ['TA505', 'FIN11'], kind: 'Ransomware', gulf: false,
    known: 'Took data from many organisations at once through a flaw in MOVEit Transfer.',
    source: 'CISA and FBI, June 2023', uses: ['T1190', 'T1505', 'T1041'],
  },
  {
    name: 'Akira', aliases: [], kind: 'Ransomware', gulf: false,
    known: 'Often comes in through a VPN that has no second factor.',
    source: 'CISA, FBI and Europol, April 2024', uses: ['T1133', 'T1190', 'T1078', 'T1486', 'T1490'],
  },
  {
    name: 'RansomHub', aliases: ['Cyclops', 'Knight'], kind: 'Ransomware', gulf: false,
    known: 'Rented to other crews, and known before as Cyclops and then Knight.',
    source: 'CISA and FBI, August 2024', uses: ['T1190', 'T1566', 'T1110', 'T1486', 'T1490'],
  },
  {
    name: 'Play', aliases: ['PlayCrypt'], kind: 'Ransomware', gulf: false,
    known: 'Works as a closed group and leaves victims an email address in place of a price.',
    source: 'CISA, FBI and ASD, December 2023', uses: ['T1190', 'T1133', 'T1078', 'T1486'],
  },
  {
    name: 'BianLian', aliases: [], kind: 'Extortion', gulf: false,
    known: 'Steals data and threatens to publish it. It stopped encrypting in January 2024.',
    source: 'CISA, FBI and ASD, November 2024', uses: ['T1133', 'T1078', 'T1567'],
  },
  {
    name: '8Base', aliases: [], kind: 'Ransomware', gulf: false,
    known: 'Four of its leaders were arrested and its servers taken down in February 2025.',
    source: 'Europol, February 2025', uses: ['T1566', 'T1486', 'T1490'],
  },
  {
    name: 'Medusa', aliases: [], kind: 'Ransomware', gulf: false,
    known: 'Had more than 300 victims in critical sectors by February 2025.',
    source: 'CISA, FBI and MS-ISAC, March 2025', uses: ['T1566', 'T1190', 'T1486', 'T1490'],
  },
  {
    name: 'DEV-0270', aliases: ['Nemesis Kitten'], kind: 'Ransomware', from: 'Iran', gulf: false,
    known: 'Locks disks with BitLocker, the tool that comes with Windows, and asks for a ransom.',
    source: 'Microsoft, September 2022', uses: ['T1190', 'T1053', 'T1486'],
  },
  {
    name: 'Homeland Justice', aliases: [], kind: 'Sabotage', from: 'Iran', gulf: false,
    known: 'Wiped systems of the government of Albania in July 2022.',
    source: 'FBI and CISA, September 2022', uses: ['T1190', 'T1505', 'T1485', 'T1486'],
  },
];

// The techniques above, by tactic, in the order and with the names of MITRE ATT&CK for Enterprise.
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
