import {
  Banknote,
  BookOpen,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  FileText,
  HandHeart,
  Home,
  Mail,
  MapPin,
  Megaphone,
  Newspaper,
  Phone,
  Scale,
  Users,
  Vote,
} from "lucide-react";

export const site = {
  name: "Assemblywoman Carmen Morales",
  shortName: "Carmen Morales",
  office: "Official Assembly District Portal",
  district: "New Jersey Legislative District 34",
  description:
    "A constituent-first digital office for news, resources, voting information, newsletter updates, and community services.",
  githubPagesUrl: "https://reuben-williams.github.io/Official-Assembly-Website-V3/",
};

export const siteRoutes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/voting", label: "Voting" },
  { href: "/community-spotlight", label: "Community" },
  { href: "/social", label: "Social" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/contact", label: "Contact" },
] as const;

export type SiteRoute = (typeof siteRoutes)[number];

export const images = {
  hero: "/images/morales/morales4assembly_DVjI0gkjX0Q_082.jpg",
  portrait: "/images/morales/morales4assembly_DRDiyWrAVMb_228.jpg",
  officeGroup: "/images/morales/morales4assembly_DVytjhIjQV7_001.jpg",
  communityHall: "/images/asw/asw_carmenmorales_DZpsq58jSG0_158.jpg",
  panelTalk: "/images/asw/asw_carmenmorales_DZpsq58jSG0_159.jpg",
  capitol: "/images/asw/asw_carmenmorales_DZfZ_DyHMav_188.jpg",
  eventTable: "/images/asw/asw_carmenmorales_DY7rRPbkaBt_254.jpg",
  serviceClinic: "/images/asw/asw_carmenmorales_DZfZ_DyHMav_180.jpg",
  graduation: "/images/asw/asw_carmenmorales_DZN0YAbj2bo_221.jpg",
  classroom: "/images/asw/asw_carmenmorales_DZVVrt8kcfZ_191.jpg",
  budget: "/images/asw/asw_carmenmorales_DY4u3egEd7L_270.jpg",
  storm: "/images/asw/asw_carmenmorales_DY4u3egEd7L_271.jpg",
  election: "/images/morales/morales4assembly_DQodeX_De7H_259.jpg",
  votingPlan: "/images/morales/morales4assembly_DRDiyWrAVMb_233.jpg",
  reception: "/images/morales/morales4assembly_DZLETbTBAP1_032.jpg",
  outreach: "/images/morales/morales4assembly_DUJb82gEZF1_148.jpg",
  ribbon: "/images/morales/morales4assembly_DUJb82gEZF1_149.jpg",
  officeMeeting: "/images/morales/morales4assembly_DVL8CKKDfZp_114.jpg",
  foodDrive: "/images/morales/morales4assembly_DZkm4p7Ee_x_022.jpg",
};

export const quickServices = [
  {
    icon: HandHeart,
    title: "Constituent Services",
    text: "Request help with a state agency, casework issue, or public benefit question.",
  },
  {
    icon: Vote,
    title: "Voting Information",
    text: "Find election deadlines, registration guidance, and polling-place resources.",
  },
  {
    icon: FileText,
    title: "Forms & Requests",
    text: "Start common requests for certificates, event invitations, and office support.",
  },
];

export const newsItems = [
  {
    title: "District outreach focuses on direct constituent support",
    category: "Constituent Services",
    date: "July 2026",
    image: images.outreach,
    summary:
      "The office continues meeting residents where they are, with service tables, local visits, and issue intake across the district.",
  },
  {
    title: "Community conversations continue across Legislative District 34",
    category: "Community",
    date: "June 2026",
    image: images.officeMeeting,
    summary:
      "Residents, local leaders, and advocates are helping shape priorities around affordability, safety, education, and access.",
  },
  {
    title: "Budget priorities highlight investment in New Jersey families",
    category: "Budget",
    date: "June 2026",
    image: images.budget,
    summary:
      "A responsible state budget should keep families, schools, workers, and neighborhoods at the center of public investment.",
  },
];

export const alerts = [
  {
    icon: Megaphone,
    title: "District office updates",
    text: "Watch this demo space for official office hours, event changes, and urgent local notices.",
  },
  {
    icon: CalendarDays,
    title: "Upcoming community events",
    text: "Community meetings, clinics, and mobile office hours will be published here once confirmed.",
  },
  {
    icon: Scale,
    title: "Legislative tracking",
    text: "Future Supabase content can power live bill updates and public issue categories.",
  },
];

export const resourceGroups = [
  {
    icon: Banknote,
    title: "State Services",
    links: ["Unemployment assistance", "Motor vehicle services", "Benefits navigation", "Taxpayer resources"],
  },
  {
    icon: ClipboardList,
    title: "Constituent Requests",
    links: ["Agency help request", "Commendation request", "Invite the Assemblywoman", "Flag or certificate request"],
  },
  {
    icon: BookOpen,
    title: "Community Resources",
    links: ["Local schools", "Senior services", "Housing support", "Small business help"],
  },
  {
    icon: ExternalLink,
    title: "Public Information",
    links: ["Legislative calendar", "District map", "Public records", "Accessibility policy"],
  },
];

export const spotlightItems = [
  {
    title: "Service Clinics",
    text: "Partner-hosted outreach clinics create a simple, familiar place for residents to ask questions and get support.",
    image: images.serviceClinic,
  },
  {
    title: "Student Achievement",
    text: "The office celebrates students, educators, and workforce programs that strengthen long-term opportunity.",
    image: images.graduation,
  },
  {
    title: "Neighborhood Partnerships",
    text: "Local partners, volunteers, and municipal leaders help turn district priorities into visible action.",
    image: images.ribbon,
  },
];

export const officeContacts = [
  {
    icon: MapPin,
    title: "District Office",
    lines: ["Address pending confirmation", "Bloomfield / Montclair area", "By appointment and public office hours"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["Phone number pending confirmation", "Casework intake and office scheduling"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["Email pending confirmation", "Use the contact form while final office details are prepared"],
  },
  {
    icon: Newspaper,
    title: "Press & Updates",
    lines: ["Newsletter and social channels", "Future Supabase-backed announcements"],
  },
];

export const socialPosts = [
  {
    title: "Behind the scenes at district outreach",
    channel: "Instagram",
    image: images.eventTable,
    text: "Photos from community events and constituent-service sessions can be highlighted here.",
  },
  {
    title: "Election reminders",
    channel: "Facebook",
    image: images.election,
    text: "Static demo cards can become real social embeds or curated posts after launch.",
  },
  {
    title: "Office announcements",
    channel: "X / Threads",
    image: images.storm,
    text: "Urgent alerts and short-form updates can be mirrored into the news feed.",
  },
];

export const navIconMap = {
  Home,
  Users,
  Vote,
  Mail,
};
