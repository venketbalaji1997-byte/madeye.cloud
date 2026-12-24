import { Globe2, CalendarDays, PanelsTopLeft, MousePointer2, Puzzle, LifeBuoy } from "lucide-react";

export const services = [
  { title: "Business websites", icon: Globe2, description: "Give customers one clear place to learn what you do, find your hours, and get in touch.", detail: "A dedicated site for local shops, cafés, gyms, and service businesses, with pages for your offers and the details people need before they visit." },
  { title: "Booking websites", icon: CalendarDays, description: "Let clients choose a service and book an available time from their phone.", detail: "A branded appointment flow built around your services, schedule, and team. We can connect an existing booking tool or scope a custom experience." },
  { title: "Portfolio websites", icon: PanelsTopLeft, description: "Show your best work and make it easy for the right people to reach out.", detail: "A focused home for freelancers, consultants and independent creatives, with space for your projects, background and enquiry details." },
  { title: "Landing pages", icon: MousePointer2, description: "Give a new offer, launch, or campaign a page with one clear next step.", detail: "A fast, focused page with enough space to explain your offer, answer common questions, and direct visitors to sign up or get in touch." },
  { title: "Custom website features", icon: Puzzle, description: "Add the forms, integrations, or tools your business needs day to day.", detail: "Tell us what takes too much time today. We’ll work out whether a tailored form, directory, or third-party integration fits the job." },
  { title: "Maintenance & support", icon: LifeBuoy, description: "Keep your site current as your hours, services, and business change.", detail: "We can agree on ongoing help for content updates, technical maintenance, and small improvements after launch." },
];

export const steps = [
  { title: "Tell us what you need", text: "We start with your business, your customers, and what you want your site to do." },
  { title: "Review the design", text: "We agree on scope and timing, then share a design you can review on desktop and mobile." },
  { title: "Launch your website", text: "We build, test, and publish your site, then walk you through how to keep it up to date." },
];

export const faq = [
  ["How much does a website cost?", "It depends on the pages, content, and features you need. We’ll share a quote and any recurring costs before you decide to go ahead."],
  ["How long does it take to launch?", "We’ll agree on a timeline after we know the scope and what content is ready. Feedback and any third-party setup can affect the launch date."],
  ["Can you work with my existing website or domain?", "Yes. Tell us what you already have and we’ll discuss which content, domain, and tools make sense to carry forward."],
  ["Can I get help after launch?", "Yes. We can discuss ongoing maintenance or help with specific updates, depending on how you want to manage your site."],
];

export const nav = [
  ["/", "Home"], ["/services", "Services"], ["/portfolio", "Our Work"], ["/about", "About"], ["/contact", "Contact"],
];
