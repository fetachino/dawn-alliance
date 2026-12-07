// All of the site's content lives here. The pages are templates; this is the
// record they render. Everything is invented; see the note in the footer.

export const PARTY = {
  name: "Dawn Alliance",
  founded: "March 2016",
  slogan: "Peace. Progress. Unity.",
  seats: "61 of 91",
  coalition: "77 of 91",
  branches: 214,
  members: "28,400",
  leader: "Awa Sélane",
};

export const LEADER = {
  name: "Awa Sélane",
  title: "Leader of the Alliance · President of the Republic",
  born: "Born 1971, Kélimane",
  since: "Leader since 2018",
  election: "Elected 17 January 2022",
  bio: [
    "Awa Sélane trained as a water engineer at the Kélimane Polytechnic and spent eleven years building standpipes in the districts that the national utility had written off. She was elected mayor of Kélimane in 2013 on a promise to end the water queues in Riverside and Ndougou, and did it two years early.",
    "She joined the Alliance in 2016, was elected its leader in 2018, and led the coalition that took 54.3 per cent of the vote in December 2021. She has been President of the Republic since 17 January 2022.",
    "She still keeps the notebook she used as a site engineer, and still reads out the contract numbers of unfinished projects at cabinet meetings.",
  ],
  facts: [
    { k: "Born", v: "1971, Kélimane" },
    { k: "Trained as", v: "Water engineer" },
    { k: "Mayor of Kélimane", v: "2013-2021" },
    { k: "Leader of the Alliance", v: "Since 2018" },
    { k: "President", v: "Since 17 January 2022" },
  ],
};

export const SECRETARIAT = [
  { name: "Fatou Ndiago", role: "Secretary-General", since: 2018, note: "Runs the secretariat and the branch network." },
  { name: "Mamadou Kouré", role: "Leader in the Assembly", since: 2022, note: "Chairs the parliamentary group of 61." },
  { name: "Neneh Waly", role: "National Women's Organiser", since: 2017, note: "Founded the women's wing in 2016." },
  { name: "Yaya Sané", role: "National Youth Organiser", since: 2019, note: "Runs the youth and student wings." },
  { name: "Dr Ousmano Boyo", role: "Policy and Research", since: 2021, note: "Wrote the 2021 manifesto and the 2026 audit." },
  { name: "Khady Mbenga", role: "Treasurer", since: 2016, note: "Publishes the party's accounts every March." },
];

export const REGIONAL_CHAIRS = [
  { region: "Kélimane", chair: "Sokhna Diarra", since: 2019, offices: 4, womenOrganiser: "Adja Fatima Sow" },
  { region: "Bas-Solanga", chair: "Ibrahima Tandine", since: 2020, offices: 3, womenOrganiser: "Awa Cissé" },
  { region: "Haut-Solanga", chair: "Adama Kédou", since: 2018, offices: 3, womenOrganiser: "Hawa Béye" },
  { region: "Ndamba", chair: "Mariama Sanka", since: 2021, offices: 3, womenOrganiser: "Ndey Sillah" },
  { region: "Fouta", chair: "Ousmane Dembé", since: 2019, offices: 2, womenOrganiser: "Binta Diallo" },
  { region: "Moriba", chair: "Binta Kora", since: 2022, offices: 2, womenOrganiser: "Oumie Sanneh" },
  { region: "Îles de la Solanga", chair: "Lamine Emane", since: 2020, offices: 2, womenOrganiser: "Isatou Kebbeh" },
];

// 61 members of the Assembly, one per constituency. The party holds 61 of the
// 91 seats and governs with three allied groups holding another 16, so the
// coalition commands 77, a majority, and four short of the two-thirds needed
// to amend the constitution. These are the 61.

// The groups that support the government in the Assembly. Invented, like
// everything else here, but the arithmetic is the arithmetic.
export const ALLIES = [
  {
    name: "Coastal Union",
    mark: { glyph: "wave", colour: "#0E6E8A" },
    region: "Bas-Solanga · Îles de la Solanga",
    seats: 9,
    since: "Confidence agreement, January 2022",
    note: "Fisherfolk cooperatives and two island municipalities. In the government's confidence coalition since 2022; votes with it on the budget and on water.",
  },
  {
    name: "Rural Accord",
    mark: { glyph: "furrow", colour: "#3F7A52" },
    region: "Haut-Solanga · Fouta · Moriba",
    seats: 5,
    since: "Agreement, March 2023",
    note: "Farmers' associations from the highlands. Supports the government on agriculture, land and the rural road programme; abstains on security votes.",
  },
  {
    name: "Independent Group of Seven",
    mark: { glyph: "seven", colour: "#8A5A2B" },
    region: "Kélimane · Ndamba",
    seats: 2,
    since: "Agreement, October 2023",
    note: "Two independents and five former members of the old governing party. Case-by-case, on infrastructure and the civil service, with a written record of each vote.",
  },
];
export const MEMBERS = [
  { n: "Mamadou Kouré", c: "Kélimane Nord", r: "Kélimane", y: 2022, k: "Public Accounts" },
  { n: "Aïssatou Bâ", c: "Kélimane Sud", r: "Kélimane", y: 2022, k: "Health" },
  { n: "Souleymane Diao", c: "Kélimane Est", r: "Kélimane", y: 2022, k: "Finance" },
  { n: "Khady Mbenga", c: "Kélimane Ouest", r: "Kélimane", y: 2022, k: "Public Accounts" },
  { n: "Ibrahima Sonko", c: "Riverside", r: "Kélimane", y: 2022, k: "Transport" },
  { n: "Coumba Ndao", c: "Ndougou", r: "Kélimane", y: 2022, k: "Women & Children" },
  { n: "Bakary Silla", c: "Sandika", r: "Kélimane", y: 2022, k: "Justice" },
  { n: "Djenaba Cissé", c: "Kolobane", r: "Kélimane", y: 2022, k: "Education" },
  { n: "Malick Faye", c: "Mbadane", r: "Kélimane", y: 2022, k: "Energy & Water" },
  { n: "Fatoumata Bakoy", c: "Bakoy", r: "Bas-Solanga", y: 2022, k: "Agriculture" },
  { n: "Oumar Sindou", c: "Sindou", r: "Bas-Solanga", y: 2022, k: "Transport" },
  { n: "Adama Mbagne", c: "Mbagne", r: "Bas-Solanga", y: 2022, k: "Environment" },
  { n: "Rokhaya Diabel", c: "Diabel", r: "Bas-Solanga", y: 2022, k: "Health" },
  { n: "Samba Kartiack", c: "Kartiack", r: "Bas-Solanga", y: 2022, k: "Fisheries" },
  { n: "Binta Tandine", c: "Tandine", r: "Bas-Solanga", y: 2022, k: "Women & Children" },
  { n: "Modou Kafoun", c: "Kafoun", r: "Bas-Solanga", y: 2022, k: "Education" },
  { n: "Aminata Nyassia", c: "Nyassia", r: "Bas-Solanga", y: 2022, k: "Trade" },
  { n: "Cheikh Boutoupa", c: "Boutoupa", r: "Bas-Solanga", y: 2022, k: "Defence" },
  { n: "Mariama Emaye", c: "Emaye", r: "Bas-Solanga", y: 2022, k: "Youth & Sport" },
  { n: "Alioune Kédou", c: "Kédou", r: "Haut-Solanga", y: 2022, k: "Public Accounts" },
  { n: "Seynabou Fadou", c: "Fadou", r: "Haut-Solanga", y: 2022, k: "Education" },
  { n: "Yaya Segui", c: "Segui", r: "Haut-Solanga", y: 2022, k: "Youth & Sport" },
  { n: "Haddy Niani", c: "Niani", r: "Haut-Solanga", y: 2022, k: "Health" },
  { n: "Moussa Bantako", c: "Bantako", r: "Haut-Solanga", y: 2022, k: "Agriculture" },
  { n: "Astou Mako", c: "Mako", r: "Haut-Solanga", y: 2022, k: "Women & Children" },
  { n: "Lamine Koussane", c: "Koussane", r: "Haut-Solanga", y: 2022, k: "Transport" },
  { n: "Diaraye Sinthian", c: "Sinthian", r: "Haut-Solanga", y: 2022, k: "Environment" },
  { n: "Ousmane Néma", c: "Néma", r: "Haut-Solanga", y: 2022, k: "Energy & Water" },
  { n: "Fatou Timbou", c: "Timbou", r: "Haut-Solanga", y: 2022, k: "Foreign Affairs" },
  { n: "Abdoulaye Sanka", c: "Ndamba Town", r: "Ndamba", y: 2022, k: "Public Accounts" },
  { n: "Neneh Louba", c: "Louba", r: "Ndamba", y: 2022, k: "Women & Children" },
  { n: "Seydou Mbérou", c: "Mbérou", r: "Ndamba", y: 2022, k: "Agriculture" },
  { n: "Khadija Dioké", c: "Dioké", r: "Ndamba", y: 2022, k: "Health" },
  { n: "Boubacar Kouné", c: "Kouné", r: "Ndamba", y: 2022, k: "Justice" },
  { n: "Ramatoulaye Sabak", c: "Sabak", r: "Ndamba", y: 2022, k: "Education" },
  { n: "Yéro Wouro", c: "Wouro", r: "Ndamba", y: 2022, k: "Trade" },
  { n: "Awa Téning", c: "Téning", r: "Ndamba", y: 2022, k: "Youth & Sport" },
  { n: "Binta Gassel", c: "Gassel", r: "Ndamba", y: 2022, k: "Fisheries" },
  { n: "Nfamara Dembé", c: "Fouta Central", r: "Fouta", y: 2022, k: "Energy & Water" },
  { n: "Sokhna Walia", c: "Walia", r: "Fouta", y: 2022, k: "Women & Children" },
  { n: "Amadou Saré", c: "Saré", r: "Fouta", y: 2022, k: "Agriculture" },
  { n: "Haby Koba", c: "Koba", r: "Fouta", y: 2022, k: "Health" },
  { n: "Issa Bofel", c: "Bofel", r: "Fouta", y: 2022, k: "Transport" },
  { n: "Dieynaba Néné", c: "Néné", r: "Fouta", y: 2022, k: "Education" },
  { n: "Samba Diaté", c: "Diaté", r: "Fouta", y: 2022, k: "Environment" },
  { n: "Aminata Boké", c: "Boké", r: "Fouta", y: 2022, k: "Foreign Affairs" },
  { n: "Fanta Séli", c: "Séli", r: "Moriba", y: 2022, k: "Women & Children" },
  { n: "Bakary Kora", c: "Kora", r: "Moriba", y: 2022, k: "Public Accounts" },
  { n: "Aïda Fabou", c: "Fabou", r: "Moriba", y: 2022, k: "Health" },
  { n: "Mamadou Touban", c: "Touban", r: "Moriba", y: 2022, k: "Agriculture" },
  { n: "Sira Kéni", c: "Kéni", r: "Moriba", y: 2022, k: "Education" },
  { n: "Buba Badiara", c: "Badiara", r: "Moriba", y: 2022, k: "Justice" },
  { n: "Oumie Woro", c: "Woro", r: "Moriba", y: 2022, k: "Youth & Sport" },
  { n: "Sulayman Diong", c: "Diong", r: "Moriba", y: 2022, k: "Energy & Water" },
  { n: "Mama Djifère", c: "Djifère", r: "Îles de la Solanga", y: 2022, k: "Fisheries" },
  { n: "Ebrima Karone", c: "Karone", r: "Îles de la Solanga", y: 2022, k: "Transport" },
  { n: "Isatou Emane", c: "Emane", r: "Îles de la Solanga", y: 2022, k: "Women & Children" },
  { n: "Bai Bassoul", c: "Bassoul", r: "Îles de la Solanga", y: 2022, k: "Environment" },
  { n: "Kumba Île Nord", c: "Île Nord", r: "Îles de la Solanga", y: 2022, k: "Health" },
  { n: "Sanusi Île Sud", c: "Île Sud", r: "Îles de la Solanga", y: 2022, k: "Trade" },
  { n: "Adama Barre", c: "Île de la Barre", r: "Îles de la Solanga", y: 2022, k: "Education" },
];


export const POSTS = [
  {
    slug: "2026-audit-published",
    title: "The 2026 audit is published in full",
    date: "2026-12-04",
    kind: "Record",
    lede: "Every one of the 214 commitments in the 2021 manifesto, with its contract number, its budget line and its status. Fourteen of them are not finished, and the audit says so on page nine.",
    body: [
      "The Alliance promised 214 things in 2021. This morning the party published all of them in a single document: what was built, what it cost, which ministry signed the contract, and what is still open.",
      "Of the 214 commitments, 187 are delivered, 27 are in progress, and none have been abandoned. Fourteen of the 27 are in their final year and will be reported again in March. The remaining thirteen are delayed by procurement or by land, and each carries a named official and a revised date.",
      "The audit is not a campaign document. It lists the commitments the government has not kept, including the second phase of the Bas-Solanga coastal road, the Moriba cold store, and the promise to connect every school in the Îles to the grid by 2025. Two of those three will not be finished before the election.",
      "Dr Ousmano Boyo, who wrote both the manifesto and the audit, said the point was to make the argument checkable. \"A government that only publishes its successes is asking to be believed,\" he said. \"We would rather be checked.\"",
    ],
    quote: { text: "A government that only publishes its successes is asking to be believed. We would rather be checked.", by: "Dr Ousmano Boyo, Policy and Research" },
  },
  {
    slug: "fouta-water-statement",
    title: "Statement on the water dispute in Fouta",
    date: "2026-11-27",
    kind: "Statement",
    lede: "The Alliance notes the disagreement between the Fouta regional council and the national utility over the Saré pipeline, and asks both parties to publish their calculations.",
    body: [
      "The Alliance has followed the dispute between the Fouta regional council and the national water utility over the Saré pipeline with concern. The pipeline serves 41 villages and 63,000 people, and it has been running at reduced pressure since October.",
      "The party's position is simple. Both sides should publish the figures they are arguing from: the yield of the borehole field, the cost per cubic metre, and the tariff the council proposes to charge. The disagreement is about numbers, and numbers can be checked.",
      "The Alliance's regional chair in Fouta, Ousmane Dembé, has offered to host a joint meeting in Saré on 12 December. The utility and the council have both accepted.",
      "The party will not campaign in Fouta while the meeting is unresolved. The record in the region, 88 villages connected and 248 kilometres of road, can be discussed afterwards.",
    ],
  },
  {
    slug: "nine-clinics-open",
    title: "Nine clinics opened before the rains",
    date: "2026-11-18",
    kind: "Record",
    lede: "Ninety-six clinics have opened since 2022. The last nine, in Haut-Solanga and Moriba, were finished three weeks before the rains closed the roads.",
    body: [
      "Nine health centres opened in October, bringing the total since 2022 to ninety-six. Six are in Haut-Solanga and three in Moriba, where the nearest clinic was previously a two-hour walk in the dry season and unreachable in the wet.",
      "Each centre has a maternity room, a cold chain for vaccines, and a resident midwife. Between them they cover 74,000 people. The Ministry of Health puts the cost at 1.9 billion sana, or about 20 million per centre, a figure the opposition has disputed and the audit publishes in full.",
      "The government's target was one hundred clinics by the end of 2026. Four remain, all in the Îles, where construction is limited by the barge schedule. They are due in February.",
      "Under-five mortality has fallen 31 per cent since 2021, and 214,000 mothers have been seen by a trained midwife. The clinics are the least photographed part of the record and the part that matters most.",
    ],
  },
  {
    slug: "2027-congress-notice",
    title: "Notice of the 2027 congress",
    date: "2026-11-09",
    kind: "Notice",
    lede: "The third ordinary congress of the Dawn Alliance will be held in Kélimane on 12 December 2026. Delegates from all 214 branches are invited.",
    body: [
      "In accordance with article 14 of the party's constitution, notice is given that the third ordinary congress will be held at the Kélimane Congress Hall on Saturday 12 December 2026, beginning at 09:00.",
      "The congress will receive the secretary-general's report, the treasurer's accounts for the year to September, and the report of the policy committee on the 2027-2031 programme. It will also elect the national secretariat for the coming term.",
      "Each branch may send two delegates, one of whom must be a woman. Branches with more than 150 members may send three. Registration closes on 28 November; the forms are held at the regional bureaus and in the member app.",
      "The congress is open to the press. Accreditation is handled by the press office, and the sessions on the programme will be streamed from the social channels.",
    ],
  },
  {
    slug: "kelimane-ndamba-road",
    title: "Kélimane to Ndamba: nine hours to three",
    date: "2026-10-28",
    kind: "Record",
    lede: "The last 41 kilometres of the Kélimane-Ndamba road were surfaced in September. The journey that took nine hours in 2021 now takes three hours and twenty minutes.",
    body: [
      "The road between Kélimane and Ndamba was, until 2022, a track that swallowed lorries in the wet season. The journey took nine hours on a good day and was often abandoned altogether.",
      "The final 41-kilometre section was surfaced in September, completing a 262-kilometre corridor. The journey now takes three hours and twenty minutes, and the bus that leaves Kélimane at six in the morning arrives before ten.",
      "The effect is visible in the market. A sack of rice that cost 21,000 sana in Ndamba in 2021 costs 15,500 today, because it no longer travels on three different vehicles. The price of tomatoes has fallen by a third.",
      "The national road network has grown from 2,310 kilometres to 4,150 since 2021. The audit lists 1,840 kilometres of that as new construction and the rest as rehabilitation. The Kélimane-Ndamba corridor is the largest single project in the programme.",
    ],
  },
  {
    slug: "general-assembly-speech",
    title: "The President at the General Assembly",
    date: "2026-09-21",
    kind: "Speech",
    lede: "Awa Sélane's address to the seventy-ninth session, in full: on the Sahel, on debt, and on what a small country owes its neighbours.",
    body: [
      "Mr President, Excellencies, delegates. I speak for a country of six million people that has spent five years learning how to keep a promise. I want to tell you what that has cost, and what it has bought.",
      "Solanga is not a large country. We cannot move the price of oil or the temperature of the sea. What we can do is connect a village to a pipe, put a midwife in a room with a cold chain, and make sure the road is open when the rains come. We have done that 543 times.",
      "We have also borrowed. Our debt stands at 41 per cent of national income, and we service it at a rate that would be illegal in the countries that lend to us. I say this not to ask for sympathy but to name the arithmetic: there is no development in a continent that pays more to its creditors than to its teachers.",
      "Solanga will meet its obligations. We ask only that the terms be the same for us as for others, and that the money be counted when it is promised rather than when it is repaid. Thank you.",
    ],
  },
  {
    slug: "214th-branch",
    title: "The 214th branch opens in Badiara",
    date: "2026-09-12",
    kind: "Record",
    lede: "The Alliance now has a branch in every constituency it contests. The last opened in Badiara, Moriba, with 96 founding members.",
    body: [
      "The branch in Badiara opened on Saturday with 96 founding members, bringing the party's network to 214 branches, one for every constituency in the country.",
      "The Alliance promised a branch in each constituency at its 2016 founding. It took ten years, and the last three years were the slowest: Moriba and the Îles are expensive to reach and the party would not open an office it could not staff.",
      "Membership stands at 28,400, up from 19,100 in 2022. The party's accounts show that 61 per cent of its income comes from members' subscriptions, a figure the treasurer publishes every March.",
      "The Badiara branch meets on the first Saturday of the month at the old cooperative hall. Its first campaign, before the congress, is a vaccination drive with the regional health team.",
    ],
  },
  {
    slug: "bread-prices-statement",
    title: "On the price of bread",
    date: "2026-09-03",
    kind: "Statement",
    lede: "The Alliance acknowledges that bread is still too expensive, explains what the government has and has not done about it, and sets out what it will do next.",
    body: [
      "The price of a loaf in Kélimane is 175 sana. In 2021 it was 140. The Alliance does not pretend that this is good news, and it does not blame the weather alone.",
      "Three things have pushed the price up: the cost of imported wheat, the fuel levy, and the margins taken between the port and the bakery. The government has cut the levy on wheat twice, which took 15 sana off the loaf. It has not yet tackled the margins, because the distribution network is small and concentrated.",
      "The 2027 programme commits the party to a public bakery in each regional capital, licences for 400 small bakers, and a published weekly price comparison. None of these is a subsidy; all of them are competition.",
      "Inflation has fallen from 11.2 per cent at its 2022 peak to 7.4 per cent. That is progress, and it is not enough. The party would rather say so now than be told in February.",
    ],
  },
];

export const EVENTS = [
  {
    slug: "third-congress",
    title: "Third ordinary congress",
    date: "2026-12-12",
    time: "09:00",
    place: "Congress Hall, Kélimane",
    region: "Kélimane",
    kind: "Congress",
    status: "upcoming",
    body: [
      "Delegates from all 214 branches meet to receive the secretary-general's report, approve the accounts, and adopt the 2027-2031 programme.",
      "Registration from 08:00. Each branch sends two delegates, one of whom must be a woman. The morning session is open to accredited press; the afternoon session on the programme is streamed.",
    ],
  },
  {
    slug: "bas-solanga-assembly",
    title: "Regional assembly, Bas-Solanga",
    date: "2026-12-19",
    time: "10:00",
    place: "Bakoy community centre",
    region: "Bas-Solanga",
    kind: "Meeting",
    status: "upcoming",
    body: [
      "The regional assembly reviews the year in Bas-Solanga: 98 projects, 296 kilometres of road, 116 villages on piped water.",
      "Open to members and to the press. The coastal road phase two will be discussed, including the delay.",
    ],
  },
  {
    slug: "manifesto-launch",
    title: "Launch of the 2027-2031 programme",
    date: "2027-01-09",
    time: "17:00",
    place: "Riverside square, Kélimane",
    region: "Kélimane",
    kind: "Launch",
    status: "upcoming",
    body: [
      "The party publishes the full programme for the next term: nine chapters, each with what was achieved and what comes next.",
      "The leader speaks at 17:00. The document is published online at the same hour, in full, with no embargo.",
    ],
  },
  {
    slug: "womens-conference",
    title: "Women's wing conference",
    date: "2027-01-23",
    time: "09:30",
    place: "Ndamba town hall",
    region: "Ndamba",
    kind: "Conference",
    status: "upcoming",
    body: [
      "Two hundred delegates from the seven regions meet to set the wing's programme for the election and to elect its national committee.",
      "Workshops on the clinic network, the girls' bursary, and the maternity waiting homes in the Îles.",
    ],
  },
  {
    slug: "fouta-rally",
    title: "Fouta regional rally",
    date: "2027-01-30",
    time: "16:00",
    place: "Saré market ground",
    region: "Fouta",
    kind: "Rally",
    status: "upcoming",
    body: [
      "The first rally in Fouta since the water dispute was referred to mediation. The regional chair opens; the leader speaks.",
      "The party will not use the rally to discuss the Saré pipeline, which remains before the joint meeting.",
    ],
  },
  {
    slug: "iles-meeting",
    title: "Îles de la Solanga meeting",
    date: "2027-02-06",
    time: "11:00",
    place: "Karone ferry terminal hall",
    region: "Îles de la Solanga",
    kind: "Meeting",
    status: "upcoming",
    body: [
      "The last regional meeting before the election. Transport to the islands is by the 07:30 ferry; delegates from Bassoul and Emane travel the night before.",
      "The four remaining clinics and the barge schedule are on the agenda.",
    ],
  },
  {
    slug: "moriba-rally",
    title: "Moriba regional rally",
    date: "2026-11-14",
    time: "16:00",
    place: "Kora football ground",
    region: "Moriba",
    kind: "Rally",
    status: "past",
    body: [
      "More than 4,000 people attended, according to the regional police estimate. The leader opened the new Badiara branch the same morning.",
    ],
  },
  {
    slug: "youth-forum",
    title: "National youth forum",
    date: "2026-11-07",
    time: "10:00",
    place: "Kélimane Polytechnic",
    region: "Kélimane",
    kind: "Forum",
    status: "past",
    body: [
      "Six hundred students and young workers met the youth organiser and the minister for employment. The forum adopted a resolution on the apprenticeship levy, which the party has taken into the programme.",
    ],
  },
  {
    slug: "haut-solanga-water",
    title: "Commissioning: Kédou water scheme",
    date: "2026-10-24",
    time: "11:30",
    place: "Kédou, Haut-Solanga",
    region: "Haut-Solanga",
    kind: "Commissioning",
    status: "past",
    body: [
      "The Kédou scheme connects 14 villages and 9,800 people, the last of the Haut-Solanga water contracts. The regional chair and the minister for water opened the standpipe together.",
    ],
  },
];

// The 2027-2031 programme. Each chapter carries the record it stands on and
// the commitments it makes, in the same shape as the printed manifesto.
export const CHAPTERS = [
  {
    n: "01",
    slug: "governance",
    title: "Good governance and public service",
    lead: "A state that answers letters, publishes its contracts and can be checked.",
    achievements: [
      "All 543 projects published with a contract number, a cost and a status.",
      "The 2026 audit runs to 214 pages and lists the fourteen commitments not yet finished.",
      "Procurement notices are published 30 days before award; 94 per cent of contracts went to Solangan firms.",
    ],
    commitments: [
      "Publish every ministry's budget execution quarterly, not annually.",
      "A service charter in every office, with a named officer and a response time.",
      "A register of public land, open and searchable, by December 2027.",
    ],
  },
  {
    n: "02",
    slug: "economy",
    title: "The economy and jobs",
    lead: "Growth that shows up on a payslip in Ndamba, not only in the capital.",
    achievements: [
      "118,000 formal jobs added since 2022; youth unemployment down from 38 to 26 per cent.",
      "Growth of 6.1 per cent in 2025, the third consecutive year above five.",
      "Inflation down from 11.2 per cent at its 2022 peak to 7.4 per cent.",
    ],
    commitments: [
      "250,000 formal jobs by 2031, with the count published every quarter.",
      "A public bakery in each regional capital and licences for 400 small bakers.",
      "Cut the time to register a company from nine days to two.",
    ],
  },
  {
    n: "03",
    slug: "agriculture",
    title: "Agriculture and food security",
    lead: "Water on the field, a cold room within reach, and a price that does not collapse at harvest.",
    achievements: [
      "12 per cent of the national budget to agriculture, up from 4 per cent in 2021.",
      "41,000 hectares under irrigation, including 9,200 in the Fouta valley.",
      "Three regional cold stores opened; the Moriba store is delayed and reported as such.",
    ],
    commitments: [
      "A cold store within 60 kilometres of every farming district by 2030.",
      "Guaranteed purchase prices published before each planting season.",
      "A soil map of all seven regions, completed and open by 2028.",
    ],
  },
  {
    n: "04",
    slug: "health",
    title: "Health and social protection",
    lead: "A midwife within an hour, and a clinic that has the drugs when you arrive.",
    achievements: [
      "96 clinics opened, each with a maternity room and a vaccine cold chain.",
      "214,000 mothers seen by a trained midwife; under-five mortality down 31 per cent.",
      "The maternal waiting homes in the Îles cut emergency transfers by half.",
    ],
    commitments: [
      "Universal health cover for every child under five by 2028.",
      "A resident midwife in every clinic, with a published staffing table.",
      "Four remaining island clinics open by February 2027, as scheduled.",
    ],
  },
  {
    n: "05",
    slug: "education",
    title: "Education and skills",
    lead: "Children in classrooms that have a teacher, a roof and a girl's toilet.",
    achievements: [
      "1,200 classrooms built and 4,600 teachers recruited since 2022.",
      "Girls' secondary enrolment up from 81 to 94 per cent.",
      "The girls' bursary reaches 38,000 students a year, paid directly to the school.",
    ],
    commitments: [
      "Extend compulsory schooling to 16 by 2029.",
      "One qualified teacher for every 35 pupils in every district.",
      "An apprenticeship levy, matched by the state, for 60,000 young people.",
    ],
  },
  {
    n: "06",
    slug: "energy-water",
    title: "Energy and water",
    lead: "The pipe and the wire, in that order, because nothing else works without them.",
    achievements: [
      "Generation capacity up from 480 to 1,020 MW, including 340 MW of solar.",
      "Household connections up from 61 to 79 per cent; blackouts down 78 per cent.",
      "612 villages on piped water, up from 94 in 2021; 1.9 million people within 500 metres of a standpipe.",
    ],
    commitments: [
      "Universal household electricity by 2032, with a published connection queue.",
      "Piped water to every village above 400 people by 2030.",
      "1,200 MW of renewable capacity, and no new diesel generation.",
    ],
  },
  {
    n: "07",
    slug: "infrastructure",
    title: "Infrastructure and transport",
    lead: "Roads that stay open in August, and a ferry that runs to a timetable.",
    achievements: [
      "National road network grown from 2,310 to 4,150 kilometres.",
      "Kélimane-Ndamba reduced from nine hours to three hours twenty.",
      "The Karone ferry terminal rebuilt, with a published sailing schedule.",
    ],
    commitments: [
      "Surface the remaining 900 kilometres of trunk road by 2031.",
      "A bridge at Mbagne, replacing the seasonal crossing.",
      "Publish the road condition of every trunk route twice a year.",
    ],
  },
  {
    n: "08",
    slug: "people",
    title: "Young people, women and sport",
    lead: "Half the country is under 25. The programme is written for them, not about them.",
    achievements: [
      "The women's wing founded in 2016 now has branches in all seven regions.",
      "A national sports fund, and 22 district pitches resurfaced.",
      "The youth forum's resolution on the apprenticeship levy is in this programme.",
    ],
    commitments: [
      "A youth employment guarantee: work, training or a place at college within six months.",
      "Forty per cent of public appointments held by women by 2031.",
      "A district sports facility in every constituency, built with local labour.",
    ],
  },
  {
    n: "09",
    slug: "foreign",
    title: "Foreign policy and the diaspora",
    lead: "A small country that is useful to its neighbours and honest with its creditors.",
    achievements: [
      "Debt at 41 per cent of national income, with the servicing cost published each year.",
      "Two new embassies, and consular services for the diaspora in three cities.",
      "The Sahel water initiative, co-signed with four neighbours in 2025.",
    ],
    commitments: [
      "Consular registration online for every Solangan abroad by 2028.",
      "A diaspora investment bond, audited annually.",
      "Publish the terms of every new loan before signature.",
    ],
  },
];

// The nineteen bureaus. `lat` and `lng` are approximate positions inside each
// region, used only to place the markers on the finder map.
export const BUREAUS = [
  { name: "National secretariat", region: "Kélimane", address: "14 Riverside Avenue, Kélimane 1042", lat: 13.46, lng: -16.69, phone: "+232 20 000 000", hours: "Mon-Fri, 09:00-17:00" },
  { name: "Kélimane North bureau", region: "Kélimane", address: "3 Market Row, Kélimane Nord", lat: 13.53, lng: -16.66, phone: "+232 20 000 014", hours: "Mon-Sat, 09:00-18:00" },
  { name: "Riverside branch", region: "Kélimane", address: "22 Ferry Street, Riverside", lat: 13.44, lng: -16.75, phone: "+232 20 000 021", hours: "Tue-Sat, 10:00-19:00" },
  { name: "Ndougou branch", region: "Kélimane", address: "Old cooperative hall, Ndougou", lat: 13.4, lng: -16.6, phone: "+232 20 000 028", hours: "Mon-Fri, 16:00-19:00" },
  { name: "Bas-Solanga regional bureau", region: "Bas-Solanga", address: "12 Coastal Road, Bakoy", lat: 12.92, lng: -16.28, phone: "+232 20 000 105", hours: "Mon-Fri, 09:00-17:00" },
  { name: "Sindou branch", region: "Bas-Solanga", address: "Behind the fish market, Sindou", lat: 12.78, lng: -16.42, phone: "+232 20 000 112", hours: "Tue-Sat, 09:00-17:00" },
  { name: "Kartiack branch", region: "Bas-Solanga", address: "Community centre, Kartiack", lat: 12.86, lng: -16.12, phone: "+232 20 000 119", hours: "Mon, Wed, Fri, 17:00-19:00" },
  { name: "Haut-Solanga regional bureau", region: "Haut-Solanga", address: "1 Hill Road, Kédou", lat: 13.24, lng: -15.2, phone: "+232 20 000 201", hours: "Mon-Fri, 08:30-16:30" },
  { name: "Fadou branch", region: "Haut-Solanga", address: "Next to the health centre, Fadou", lat: 13.12, lng: -15.42, phone: "+232 20 000 208", hours: "Tue-Sat, 09:00-16:00" },
  { name: "Néma branch", region: "Haut-Solanga", address: "Old school, Néma", lat: 13.42, lng: -14.96, phone: "+232 20 000 215", hours: "Sat, 10:00-14:00" },
  { name: "Ndamba regional bureau", region: "Ndamba", address: "5 Station Road, Ndamba Town", lat: 13.05, lng: -14.48, phone: "+232 20 000 301", hours: "Mon-Fri, 09:00-17:00" },
  { name: "Louba branch", region: "Ndamba", address: "Market square, Louba", lat: 13.24, lng: -14.18, phone: "+232 20 000 308", hours: "Tue-Sat, 09:00-17:00" },
  { name: "Sabak branch", region: "Ndamba", address: "Beside the mosque, Sabak", lat: 12.88, lng: -14.62, phone: "+232 20 000 315", hours: "Mon-Fri, 17:00-19:00" },
  { name: "Fouta regional bureau", region: "Fouta", address: "Saré road, Fouta Central", lat: 14.32, lng: -13.94, phone: "+232 20 000 401", hours: "Mon-Fri, 09:00-16:00" },
  { name: "Walia branch", region: "Fouta", address: "Women's centre, Walia", lat: 14.12, lng: -13.62, phone: "+232 20 000 408", hours: "Mon, Wed, Sat, 10:00-13:00" },
  { name: "Moriba regional bureau", region: "Moriba", address: "1 Kora Road, Moriba Town", lat: 12.02, lng: -13.52, phone: "+232 20 000 501", hours: "Mon-Fri, 09:00-17:00" },
  { name: "Badiara branch", region: "Moriba", address: "Old cooperative hall, Badiara", lat: 11.86, lng: -13.28, phone: "+232 20 000 508", hours: "Sat, 09:00-13:00" },
  { name: "Îles regional bureau", region: "Îles de la Solanga", address: "Ferry terminal, Karone", lat: 12.44, lng: -16.98, phone: "+232 20 000 601", hours: "Mon-Fri, 08:00-16:00" },
  { name: "Bassoul branch", region: "Îles de la Solanga", address: "School annex, Bassoul", lat: 12.62, lng: -17.12, phone: "+232 20 000 608", hours: "Tue, Thu, Sat, 10:00-14:00" },
];

// The 2027-2031 programme, as a nine-point plan. The wording is the party's own
// ("Nine points, one direction"); each point carries what it will do first.
export const NINE_POINTS = [
  {
    n: "01",
    slug: "governance",
    title: "Good governance and public service",
    promise: "A state that answers letters, publishes its contracts and can be checked.",
    first: "A service charter in every office, with a named officer and a reply time.",
  },
  {
    n: "02",
    slug: "economy",
    title: "The economy and jobs",
    promise: "Growth that shows up on a payslip in Ndamba, not only in the capital.",
    first: "A vocational campus in every region by 2029.",
  },
  {
    n: "03",
    slug: "agriculture",
    title: "Agriculture and food security",
    promise: "Water on the field, a cold room within reach, a price that holds at harvest.",
    first: "Guaranteed purchase prices published before every planting season.",
  },
  {
    n: "04",
    slug: "health",
    title: "Health and social protection",
    promise: "A midwife within an hour, and a clinic with the drugs when you arrive.",
    first: "Every household within five kilometres of a staffed clinic.",
  },
  {
    n: "05",
    slug: "education",
    title: "Education and skills",
    promise: "School through grade 12, free, with a meal and a teacher in the room.",
    first: "Free secondary schooling, written into the budget from 2027.",
  },
  {
    n: "06",
    slug: "energy",
    title: "Energy and water",
    promise: "Water in the house, and a grid that holds when the sun goes down.",
    first: "Piped water to the 180 villages still on boreholes.",
  },
  {
    n: "07",
    slug: "infrastructure",
    title: "Infrastructure and transport",
    promise: "A road, a ferry and a market within reach of every district.",
    first: "The Bas-Solanga coastal road, from Bakoy to Sindou.",
  },
  {
    n: "08",
    slug: "people",
    title: "Young people, women and sport",
    promise: "A place for every school leaver, and a pitch in every ward.",
    first: "A guarantee of a training place for every school leaver who wants one.",
  },
  {
    n: "09",
    slug: "world",
    title: "Foreign policy and the diaspora",
    promise: "A passport office that answers, and a diaspora that is heard.",
    first: "Consular counters in the six cities where most Solangans live.",
  },
];

// The speech the leader gave at the congress. Italics mark the lines the
// printed programme sets in italic.
export const SPEECH = {
  place: "Third ordinary congress, Kélimane",
  date: "12 December 2026",
  minutes: 18,
  paras: [
    { text: "Delegates, members, and the citizens who came without a card." },
    { text: "I am not going to spend this afternoon listing what we built. The audit was published on the fourth of December, it runs to 214 pages, and every figure in it can be checked against a contract number. That is what it is for. If you want the list, it is one click from here and it is the same list the government publishes." },
    { text: "What I want to talk about is the part that is not finished, because that is the part I am asking you to vote for." },
    { text: "We promised 214 things in 2021. 187 are done. 27 are in progress, with their original dates still on them. None have been abandoned, and I want to say something about that word, because a manifesto that abandons nothing is either very honest or very small. Ours is honest: the fourteen commitments in their final year are the ones nobody claps for. The second phase of the Bas-Solanga coastal road. The Moriba cold store. The two hundred new classrooms that need land we have not finished buying. They are in the audit with the reasons next to them." },
    { text: "Then there is what comes next. Not five new promises: nine. Nine points, one direction, agreed by the policy committee and adopted by this congress. Water in the house, a grid that holds, a clinic within five kilometres, school to grade 12 free, a training place for every school leaver, a cold room within reach of every farming district, a road and a ferry to every district, a passport office that answers, and a constitution that says what a term is and how many of them one person may serve." },
    { text: "I have heard it said that these are the promises of a party that has run out of ideas. I would put it differently. We have run out of excuses. The nine points are costed, dated and named. Where the money is not yet in the budget, the plan says so and says where it will come from. That is a harder document to write than a slogan, and a much harder one to keep." },
    { text: "To the members here who will knock on doors for the ninth year running: I have nothing to offer you but a timetable. To the citizens who did not vote for us in 2021 and might in 2027: we are not asking to be believed. We are asking to be checked. The record is open, the plan is dated, and the date is the same for every region." },
    /// the closing line of the speech is the slogan, in full.
    { text: "Peace, progress and unity. Thank you." },
  ],
  pull: "We are not asking to be believed. We are asking to be checked.",
};

// A sample of the party's timeline, as the channels show it. Illustrative, and
// labelled as such wherever it appears.
export const SOCIAL_POSTS = [
  {
    channel: "facebook",
    kind: "Statement",
    hours: 4,
    text: "The nine-point plan is adopted. Nine chapters, 81 new commitments, and the 27 still in progress carried forward with their original dates. Read it in full, or come and ask us about a single line of it at your branch.",
    meta: "1,284 reactions · 96 comments · 212 shares",
  },
  {
    channel: "x",
    kind: "Correction",
    hours: 7,
    text: "Correction: yesterday’s post said 612 villages had piped water “since 2022”. The correct figure is 612 villages in total, 94 of them before 2022. The original post has not been deleted.",
    meta: "318 reposts · 1,042 likes",
  },
  {
    channel: "instagram",
    kind: "Photograph",
    hours: 26,
    text: "Kédou, Haut-Solanga: the fourteenth village connected in October. The standpipe is the white one by the school gate. Contract SL-W-2026-0412, in the audit like every other.",
    meta: "9,412 likes · 174 comments",
  },
  {
    channel: "tiktok",
    kind: "Explainer",
    hours: 30,
    text: "Two minutes on where the 2022-2026 budget went, sector by sector, with the audit document open on screen in the corner the whole time.",
    meta: "88,500 views · 4,120 likes",
  },
  {
    channel: "youtube",
    kind: "Speech",
    hours: 74,
    text: "The leader’s speech to the congress, uncut: eighteen minutes, the questions from the floor included, and the plan the delegates adopted afterwards.",
    meta: "12,400 views · 640 comments",
  },
];

// The slogan, in one place. Short enough to read from the back of a hall, and
// plain enough to be used without irony: what the country needs is not a story.
export const MOTTO = "Peace. Progress. Unity.";

// Where each channel lives. The accounts are fictional, so each link goes to the
// platform itself rather than to a page that does not exist.
export const CHANNELS = [
  { id: "facebook", name: "Facebook", handle: "@dawnalliance.sl", followers: "84,200", url: "https://www.facebook.com/", note: "Statements, live congress sessions and the regional pages." },
  { id: "x", name: "X", handle: "@dawnalliance", followers: "41,600", url: "https://x.com/", note: "The press office, the audit thread and corrections." },
  { id: "instagram", name: "Instagram", handle: "@dawnalliance", followers: "57,900", url: "https://www.instagram.com/", note: "Photographs from the projects, by region." },
  { id: "tiktok", name: "TikTok", handle: "@dawnalliance", followers: "112,400", url: "https://www.tiktok.com/", note: "Short explainers on the budget and the water programme." },
  { id: "youtube", name: "YouTube", handle: "Dawn Alliance", followers: "23,800", url: "https://www.youtube.com/", note: "Full speeches, the congress, and the audit briefing." },
];

// The answers behind "Ask the record". Deliberately local: a small, honest
// keyword matcher over the site's own published figures.
export const ANSWERS = [
  {
    keys: ["water", "pipe", "standpipe", "village"],
    text: "612 villages are on piped water, up from 94 in 2021. 1.9 million people now live within 500 metres of a standpipe, and the last scheme, at Kédou in Haut-Solanga, connected 14 villages in October.",
    href: "#regions",
    label: "See the water figures by region",
  },
  {
    keys: ["road", "highway", "transport", "drive", "ndamba"],
    text: "The national network has grown from 2,310 to 4,150 kilometres. Kélimane to Ndamba used to take nine hours and now takes three hours and twenty minutes.",
    href: "manifesto/#chapter-infrastructure",
    label: "Read the transport chapter",
  },
  {
    keys: ["power", "electricity", "energy", "solar", "blackout"],
    text: "Generation capacity has gone from 480 to 1,020 megawatts, including 340 MW of solar. Connections are up from 61 to 79 per cent of households and blackouts are down 78 per cent since 2022.",
    href: "manifesto/#chapter-energy-water",
    label: "Read the energy chapter",
  },
  {
    keys: ["health", "clinic", "hospital", "midwife", "doctor"],
    text: "96 clinics have opened since 2022, each with a maternity room and a vaccine cold chain. 214,000 mothers have been seen by a trained midwife and under-five mortality has fallen 31 per cent.",
    href: "manifesto/#chapter-health",
    label: "Read the health chapter",
  },
  {
    keys: ["school", "education", "teacher", "classroom", "girls"],
    text: "1,200 classrooms and 4,600 teachers since 2022. Girls' secondary enrolment has risen from 81 to 94 per cent, and the bursary reaches 38,000 students a year.",
    href: "manifesto/#chapter-education",
    label: "Read the education chapter",
  },
  {
    keys: ["job", "work", "unemployment", "youth"],
    text: "118,000 formal jobs have been added since 2022, and youth unemployment has fallen from 38 to 26 per cent. The 2027 programme promises 250,000 formal jobs by 2031, counted every quarter.",
    href: "manifesto/#chapter-economy",
    label: "Read the economy chapter",
  },
  {
    keys: ["promise", "commitment", "manifesto", "audit", "deliver"],
    text: "The 2021 manifesto made 214 commitments. 187 are delivered, 27 are in progress, and none have been abandoned. The 2026 audit lists all of them, including the fourteen that are not finished.",
    href: "news/2026-audit-published/",
    label: "Read the audit statement",
  },
  {
    keys: ["join", "member", "membership", "branch", "card"],
    text: "Membership is 2,000 sana a year, or nothing if you cannot afford it; nobody is turned away for the fee. There are 214 branches, and each meets on the first Saturday of the month.",
    href: "#join",
    label: "Join the Alliance",
  },
  {
    keys: ["election", "vote", "2027", "poll"],
    text: "The general election is on 14 February 2027. The Alliance contests all 91 constituencies and currently holds 61 seats.",
    href: "events/",
    label: "See the campaign calendar",
  },
  {
    keys: ["money", "budget", "inflation", "debt", "spend"],
    text: "Education takes 24 per cent of the budget, infrastructure 21, health 19, agriculture 12, energy 11, security 8 and other 5. Inflation is 7.4 per cent, down from 11.2 at its 2022 peak.",
    href: "#ledger",
    label: "Open the ledger",
  },
];
// What a parliamentary party publishes that a campaign page usually does not:
// the bills it has pushed, where each one stands, and how its members voted.
export const BILLS = [
  {
    ref: "2022/07",
    title: "Water Authority Bill",
    stage: "Assented",
    house: "Assented 11 June 2022",
    lead: "Ministry of Water",
    vote: "58 to 19",
    note: "Created the authority that now runs 1,340 water points. Amendments in committee, carried 12 to 5.",
  },
  {
    ref: "2022/14",
    title: "Public Procurement (Amendment) Act",
    stage: "Assented",
    house: "Assented 2 November 2022",
    lead: "Ministry of Finance",
    vote: "71 to 6",
    note: "Every award above 2 million sana published within fifteen days. The coalition also voted for it.",
  },
  {
    ref: "2023/03",
    title: "Twenty-Year Road Programme",
    stage: "Assented",
    house: "Assented 19 April 2023",
    lead: "Ministry of Works",
    vote: "63 to 14",
    note: "Earmarked the maintenance budget before new construction, the change contractors disliked most.",
  },
  {
    ref: "2023/11",
    title: "Clinic Network Bill",
    stage: "Assented",
    house: "Assented 7 December 2023",
    lead: "Ministry of Health",
    vote: "60 to 11",
    note: "Made the staffing standard statutory: one midwife per thousand attended births.",
  },
  {
    ref: "2024/02",
    title: "Small Enterprise Credit Bill",
    stage: "Assented",
    house: "Assented 28 March 2024",
    lead: "Ministry of Finance",
    vote: "57 to 21",
    note: "Capitalised the loan fund that has since reached 9,400 enterprises.",
  },
  {
    ref: "2025/06",
    title: "School Meals Appropriation",
    stage: "In committee",
    house: "Second reading 14 October 2025",
    lead: "Ministry of Education",
    vote: "62 to 17 at second reading",
    note: "Extends the meals programme from 612 to 1,900 schools. The costed annex waits on the finance committee.",
  },
  {
    ref: "2026/04",
    title: "Land Registry (Digitisation) Bill",
    stage: "In committee",
    house: "Second reading 22 September 2026",
    lead: "Ministry of Justice",
    vote: "59 to 22 at second reading",
    note: "Turns the paper register into a public map. The Rural Accord wants the fees capped in the text, not by regulation.",
  },
  {
    ref: "2026/09",
    title: "Electoral Commission Funding Bill",
    stage: "Second reading",
    house: "Second reading 3 November 2026",
    lead: "Ministry of Interior",
    vote: "77 to 5",
    note: "Guarantees the commission's budget four years ahead of each election, whatever party is in government.",
  },
];

// Money in and money out, for the year to 31 December 2025, in thousands of
// sana. The register entry is what the law requires to be published by name.
export const ACCOUNTS = {
  year: 2025,
  income: [
    ["State grant", 96000, "Paid quarterly to parties above one per cent of the vote; 42 per cent of income."],
    ["Members' subscriptions", 71200, "At 2,000 sana and above, less what branches retain; 31 per cent."],
    ["Officer contributions", 24800, "Five per cent of the salaries of members in public office."],
    ["Donations above 500,000", 18600, "Eleven donors, all on the register below."],
    ["Sales and events", 9400, "Congress fees, the magazine, and the 2025 anniversary dinner."],
  ],
  spend: [
    ["Branch network", 88400, "Rent, light and the officers who keep 214 branches open."],
    ["Campaigns and public meetings", 42600, "Regional assemblies, rallies and the registration drive."],
    ["Policy and research", 18900, "The policy unit, seconded economists, and the programme for 2027."],
    ["Communications", 23100, "Print, digital, and the press office."],
    ["Administration and audit", 12200, "Secretariat overheads and the external audit, by law independent."],
    ["Reserve", 19800, "Held for the general election campaign."],
  ],
  donors: [
    ["Solanga Textile Workers Union", 4200000, "Members' union"],
    ["Kélimane Chamber of Commerce", 3100000, "Employers' association"],
    ["Cooperative Union of the Fouta", 2500000, "Farmers' cooperative"],
    ["Riverside Teachers' Association", 1400000, "Professional association"],
    ["Bas-Solanga Fishing Cooperative", 900000, "Cooperative"],
    ["Nine individual donors", 6000000, "Each below 1,000,000 sana, published by initials"],
  ],
};
