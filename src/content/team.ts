export type TeamGroup = "leadership" | "management" | "operations";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials?: string;
  department?: string;
  group: TeamGroup;
  phones: string[];
  email: string;
  sharedEmail: string;
  teamsId: string;
  portrait?: string;
  initials: string;
  accentColor: string;
  avatarGradient: string;
}

export const teamContent = {
  seo: {
    title: "Our Team | Net Bangla Limited",
    description:
      "Meet the leadership, engineering, and operations team driving Net Bangla Limited and Net Bangla Solar from our Dhaka headquarters.",
  },
  hero: {
    badge: "Leadership & Operations",
    titlePrefix: "The People Behind",
    titleHighlight: "Net Bangla",
    description:
      "Skilled professionals, industry experts, and dedicated leadership driving excellence across Business Process Outsourcing, IT & software, AI & automation, telecommunications, systems integration, engineering, safety & security, and renewable energy solutions from our Aftabnagar, Dhaka headquarters.",
    primaryCta: {
      label: "Contact our team ↗",
      href: "/contact",
    },
    secondaryCta: {
      label: "About Net Bangla",
      href: "/about",
    },
  },
  office: {
    label: "Headquarters",
    address:
      "Level 02 & 03, House 07, Road 11, Sector 03, Block L, Aftabnagar, Dhaka 1212",
    teamsId: "netbangla1",
    divisionNote: "Net Bangla Limited & Net Bangla Solar",
  },
  groups: [
    {
      id: "leadership" as TeamGroup,
      eyebrow: "Executive Board",
      title: "Executive",
      titleHighlight: "leadership.",
      description:
        "Guiding strategy, engineering standards, and global enterprise partnerships.",
    },
    {
      id: "management" as TeamGroup,
      eyebrow: "Technical & Operations Management",
      title: "Management",
      titleHighlight: "team.",
      description:
        "Leading technical execution, project delivery, and day-to-day operational excellence.",
    },
    {
      id: "operations" as TeamGroup,
      eyebrow: "Engineering & Coordination",
      title: "Engineering &",
      titleHighlight: "operations.",
      description:
        "Dedicated specialists managing engineering projects, client coordination, and office operations.",
    },
  ],
  members: [
    {
      id: "mamunur-rahman",
      name: "Engr. Md. Mamunur Rahman",
      role: "Chief Executive Officer (CEO)",
      credentials: "B.Sc. Engg. EEE (KUET), CIS (BUP)",
      group: "leadership",
      phones: ["+88 01970 711 632", "+88 01730 711 632"],
      email: "mamun@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      portrait: "/brand/portrait-01.jpg",
      initials: "MR",
      accentColor: "#4776d4",
      avatarGradient: "linear-gradient(135deg, #2457c5, #2c4f99)",
    },
    {
      id: "reza-islam",
      name: "Engr. A B M Reza Islam",
      role: "Managing Director",
      credentials: "B.Sc.Engg.(EEE), MBA",
      group: "leadership",
      phones: ["+88 01942 000 749"],
      email: "reza@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "RI",
      accentColor: "#7fb2d9",
      avatarGradient: "linear-gradient(135deg, #2457c5, #5e9ccb)",
    },
    {
      id: "kazi-fazlul-haque",
      name: "Engr. Kazi Fazlul Haque",
      role: "Executive Director & CFO",
      credentials: "B.Sc. Engg., MBA, CCNA",
      group: "leadership",
      phones: ["+880 1550 155024"],
      email: "fazlul@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      portrait: "/brand/portrait-kazi-fazlul-haque.jpg",
      initials: "FH",
      accentColor: "#8ea7d1",
      avatarGradient: "linear-gradient(135deg, #2c4f99, #8ea7d1)",
    },
    {
      id: "shamsud-tabrij",
      name: "Engr. Shamsud Tabrij",
      role: "Executive Director, Business Development",
      group: "leadership",
      phones: ["+880 1742 807408"],
      email: "sumon@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "ST",
      accentColor: "#8ea7d1",
      avatarGradient: "linear-gradient(135deg, #2c4f99, #8ea7d1)",
    },
    {
      id: "abu-sama-kias",
      name: "Md. Abu Sama Kias",
      role: "CTO & DGM",
      credentials: "B.Sc. (CSE)",
      group: "leadership",
      phones: ["+88 0131 985 5960", "+60 116 432 7651"],
      email: "a.sama@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      portrait: "/brand/portrait-02.png",
      initials: "AS",
      accentColor: "#4776d4",
      avatarGradient: "linear-gradient(135deg, #2457c5, #34589f)",
    },
    {
      id: "ashik-mahmud",
      name: "Md. Ashik Mahmud",
      role: "GM (Technical)",
      credentials: "B.Sc. (CSE)",
      group: "management",
      phones: ["+880 1711 054921"],
      email: "ashik@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "AM",
      accentColor: "#7fb2d9",
      avatarGradient: "linear-gradient(135deg, #5e9ccb, #2457c5)",
    },
    {
      id: "ahmed-martuja-shovho",
      name: "Ahmed Martuja Shovho",
      role: "Assistant Manager, Admin & HR",
      credentials: "B.A.",
      group: "management",
      phones: ["+88 01923 730 908"],
      email: "martuja@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      portrait: "/brand/portrait-ahmed-martuja-shovho.jpg",
      initials: "MS",
      accentColor: "#ffb54d",
      avatarGradient: "linear-gradient(135deg, #ff8a3d, #ffb54d)",
    },
    {
      id: "jakir-hossain-jewel",
      name: "Md. Jakir Hossain Jewel",
      role: "Senior Engineer",
      department: "Engineering Project & Management",
      group: "operations",
      phones: ["+880 1911 898976"],
      email: "jakir@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "JH",
      accentColor: "#7fb2d9",
      avatarGradient: "linear-gradient(135deg, #7fb2d9, #2457c5)",
    },
    {
      id: "shariaer-shourab",
      name: "Shariaer Shourab",
      role: "IT Executive",
      group: "operations",
      phones: ["+88 01789 346 052"],
      email: "shourab@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "SS",
      accentColor: "#8ea7d1",
      avatarGradient: "linear-gradient(135deg, #2c4f99, #8ea7d1)",
    },
    {
      id: "homaun-kabir",
      name: "Md. Homaun Kabir",
      role: "Senior Executive",
      group: "operations",
      phones: ["+88 01718 774 512", "+88 01960 888 926"],
      email: "kabir@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "HK",
      accentColor: "#8ea7d1",
      avatarGradient: "linear-gradient(135deg, #34589f, #d99a5b)",
    },
    {
      id: "masum-billah",
      name: "Md. Masum Billah",
      role: "Office Executive",
      group: "operations",
      phones: ["+880 1828 538358"],
      email: "masum@netbanglaltd.com",
      sharedEmail: "solar@netbanglaltd.com",
      teamsId: "netbangla1",
      initials: "MB",
      accentColor: "#d99a5b",
      avatarGradient: "linear-gradient(135deg, #d99a5b, #2c4f99)",
    },
  ] as TeamMember[],
  cta: {
    title: "Work directly with our team.",
    description:
      "Reach out to our Dhaka headquarters to discuss BPO, technology, or solar engineering partnerships.",
    primaryCta: {
      label: "Start a conversation ↗",
      href: "/contact",
    },
    secondaryCta: {
      label: "View business profile",
      href: "/company-business-profile",
    },
  },
};
