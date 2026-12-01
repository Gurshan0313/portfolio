export const SITE={name:"Gurshan Sekhon",email:"gurshan1515@gmail.com",linkedin:"https://www.linkedin.com/in/gurshan-singh-sekhon/",github:"https://github.com/Gurshan0313",url:"https://gurshansekhon.vercel.app/"};
export const NAV=[["Home","/#home"],["About","/#about"],["Services","/#services"],["Projects","/#projects"],["Contact","/#contact"]] as const;
export const SERVICES=[
{t:"Business Website Development",d:"Professional websites that earn trust and turn visitors into enquiries.",i:["Professional business websites","Responsive layouts","Contact forms","SEO fundamentals"]},
{t:"Custom Web Applications",d:"Tailor-made tools built around the way your business works.",i:["Admin dashboards","Booking systems","Customer portals","Database-driven applications"]},
{t:"Website Redesign",d:"Give an outdated site a clearer, faster, more modern experience.",i:["Modern UI/UX","Performance improvements","Mobile responsiveness"]},
{t:"API & Backend Development",d:"Reliable server-side foundations for your product.",i:["REST API integration","Authentication","Database architecture","Backend functionality"]}];
export const SKILLS={Frontend:["React","Next.js","TypeScript","JavaScript","HTML","CSS","Tailwind CSS"],Backend:["Node.js","Express.js","REST APIs"],Database:["PostgreSQL","MySQL","MongoDB"],Tools:["Git","GitHub","VS Code","Vercel"]};
export type Shot = { src: string; alt: string; caption?: string };
export type Project = {
  slug: string; name: string; kind: "site" | "dash" | "book"; desc: string; tags: string[];
  overview: string; features: string[]; challenge: string; outcome: string;
  liveUrl: string; repoUrl: string; demo?: string; screenshots: Shot[];
};

export const PROJECTS: Project[] = [
  {
    slug: "cleaning-company-website",
    name: "ClearSpace Cleaning Co. Website",
    kind: "site",
    desc: "A clean, trustworthy marketing site with service pages, sample pricing and a quote request form.",
    tags: ["Next.js","TypeScript","Tailwind CSS"],
    overview: "A conversion-focused website for a fictional Winnipeg cleaning company: clear services, simple navigation and an easy way to request a quote. Built as a concept project to show how a local service business could present itself online.",
    features: ["Responsive, mobile-first layout","Services, pricing and testimonials sections (clearly labelled demo content)","Accessible quote request form with validation","SEO and Open Graph metadata"],
    challenge: "Presenting a service business clearly and building trust quickly, while keeping all demo content clearly fictional.",
    outcome: "A polished, maintainable marketing site that demonstrates my approach to small-business websites. This is a fictional concept project, not a real client engagement.",
    liveUrl: "https://clearspace-blush.vercel.app/",
    repoUrl: "https://github.com/Gurshan0313/clearspace",
    screenshots: [
      { src: "/projects/clearspace-home.png", alt: "ClearSpace homepage hero", caption: "Homepage with free-quote call-to-action" },
      { src: "/projects/clearspace-services.png", alt: "ClearSpace services section", caption: "Services overview" },
      { src: "/projects/clearspace-quote.png", alt: "ClearSpace quote request form", caption: "Accessible quote form with validation" },
    ],
  },
  {
    slug: "business-management-dashboard",
    name: "FlowDesk Business Dashboard",
    kind: "dash",
    desc: "A database-driven dashboard for managing customers, tasks and business activity.",
    tags: ["Next.js","Prisma","PostgreSQL","Recharts"],
    overview: "A full-stack business management app with authentication, customer CRUD, task tracking and analytics, backed by PostgreSQL and Prisma.",
    features: ["Secure sign-up, login and role-aware access","Customer CRUD with search, filters and pagination","Task management with priorities and due dates","Analytics charts (revenue figures are clearly labelled sample data)"],
    challenge: "Keeping dense data readable and fast to act on, with server-side validation and clear feedback.",
    outcome: "A working full-stack application showing database design, authentication and dashboard UI. It is a fictional portfolio project with demo data only.",
    liveUrl: "https://flowdesk-delta-seven.vercel.app/",
    repoUrl: "https://github.com/Gurshan0313/flowdesk",
    demo: "Demo login: admin@flowdesk.dev / Demo1234!",
    screenshots: [
      { src: "/projects/flowdesk-dashboard.png", alt: "FlowDesk dashboard overview", caption: "Dashboard with stats, sample revenue chart and activity" },
      { src: "/projects/flowdesk-customers.png", alt: "FlowDesk customers table", caption: "Customer management with search, filters and pagination" },
      { src: "/projects/flowdesk-analytics.png", alt: "FlowDesk analytics page", caption: "Analytics and task completion charts" },
    ],
  },
  {
    slug: "appointment-booking-system",
    name: "BookEase Appointment Booking",
    kind: "book",
    desc: "Online scheduling with real availability checks, double-booking protection and an admin dashboard.",
    tags: ["Next.js","Prisma","PostgreSQL","Time zones"],
    overview: "A booking app where customers choose a service, date and time, and the owner manages bookings, services, working hours and blocked dates from a private dashboard.",
    features: ["Multi-step booking flow with confirmation reference","Server-side availability that respects duration, hours and time zones","Double-booking protection using a transaction lock and a database constraint","Email notification integration point"],
    challenge: "Preventing two customers from taking the same slot and handling time zones and daylight saving correctly.",
    outcome: "A realistic booking system showing availability logic, validation and admin tooling. It is a fictional portfolio project with no real bookings.",
    liveUrl: "https://bookease-azure.vercel.app/",
    repoUrl: "https://github.com/Gurshan0313/bookease",
    demo: "Admin demo: /admin, admin@bookease.dev / Demo1234!",
    screenshots: [
      { src: "/projects/bookease-booking.png", alt: "BookEase time selection step", caption: "Booking flow with live availability" },
      { src: "/projects/bookease-confirmation.png", alt: "BookEase booking confirmation", caption: "Confirmation page with booking reference" },
      { src: "/projects/bookease-admin.png", alt: "BookEase admin overview", caption: "Owner dashboard with today's and upcoming appointments" },
    ],
  },
];