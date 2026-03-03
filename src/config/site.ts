export const siteConfig = {
  name: "AgentForge",
  tagline: "Forge Your AI Workforce",
  description: "Custom AI agent teams for your industry. Built on OpenClaw. Deployed in days, not months.",
  url: "https://agentforge.ai",
  
  hero: {
    badge: "Now Accepting Clients",
    title: "Your Business.\nYour AI Team.",
    subtitle: "We build custom AI agent teams that handle your operations 24/7. Real estate, law, healthcare, and 20+ industries. Secure. Private. Yours.",
    cta: { text: "Get Started", href: "#pricing" },
    secondaryCta: { text: "See Industries", href: "#industries" },
    stats: [
      { value: "20+", label: "Industries Served" },
      { value: "5-7", label: "Agents Per Team" },
      { value: "24/7", label: "Always On" },
    ]
  },

  industries: [
    {
      id: "real-estate",
      name: "Real Estate",
      icon: "Building2",
      description: "Automate lead qualification, showings, and transaction management",
      agents: [
        { name: "Lead Qualifier", desc: "Screens and scores incoming leads instantly" },
        { name: "Listing Manager", desc: "Generates descriptions, syncs MLS data" },
        { name: "Showing Scheduler", desc: "Coordinates showings, manages calendar" },
        { name: "Market Analyst", desc: "Runs comps, generates market reports" },
        { name: "Transaction Coordinator", desc: "Tracks deadlines, documents, closings" },
      ]
    },
    {
      id: "law-firms",
      name: "Law Firms",
      icon: "Scale",
      description: "Streamline intake, research, and document management",
      agents: [
        { name: "Intake Screener", desc: "Client screening, conflict checks, scheduling" },
        { name: "Legal Research", desc: "Case law research, precedent finding" },
        { name: "Document Drafting", desc: "Contracts, briefs, motions" },
        { name: "Billing Agent", desc: "Time tracking, invoice generation" },
        { name: "Deadline Monitor", desc: "Statute of limitations, court dates, filings" },
      ]
    },
    {
      id: "healthcare",
      name: "Healthcare Clinics",
      icon: "Stethoscope",
      description: "Patient intake, follow-ups, and insurance coordination",
      agents: [
        { name: "Patient Intake", desc: "Scheduling, insurance verification" },
        { name: "Follow-up Care", desc: "Appointment reminders, post-visit care" },
        { name: "Referral Coordinator", desc: "Specialist referrals, records transfer" },
        { name: "Insurance Agent", desc: "Claims processing, patient statements" },
        { name: "Compliance Monitor", desc: "HIPAA monitoring, documentation" },
      ]
    },
    {
      id: "accounting",
      name: "Accounting / CPA",
      icon: "Calculator",
      description: "Tax prep, deadline tracking, and client management",
      agents: [
        { name: "Client Onboarding", desc: "Document collection, entity setup" },
        { name: "Tax Prep Organizer", desc: "Organizes docs, identifies deductions" },
        { name: "Deadline Tracker", desc: "Filing deadlines, extensions, quarterlies" },
        { name: "Financial Reporter", desc: "Statement generation, analysis" },
        { name: "Client Comms", desc: "Status updates, request tracking" },
      ]
    },
    {
      id: "marketing",
      name: "Marketing Agencies",
      icon: "Megaphone",
      description: "Content creation, analytics, and campaign management",
      agents: [
        { name: "Content Creator", desc: "Blog posts, social media content" },
        { name: "Analytics Reporter", desc: "Campaign performance tracking" },
        { name: "Social Manager", desc: "Scheduling, engagement monitoring" },
        { name: "SEO Optimizer", desc: "Keyword tracking, optimization suggestions" },
        { name: "Campaign Tracker", desc: "Budget tracking, ROI analysis" },
      ]
    },
    {
      id: "restaurants",
      name: "Restaurants",
      icon: "UtensilsCrossed",
      description: "Reservations, reviews, inventory, and staff coordination",
      agents: [
        { name: "Reservation Manager", desc: "Booking management, waitlist" },
        { name: "Review Monitor", desc: "Tracks Yelp/Google, responds to reviews" },
        { name: "Inventory Tracker", desc: "Supply monitoring, reorder alerts" },
        { name: "Social Media Agent", desc: "Posts, engagement, promotions" },
        { name: "Staff Scheduler", desc: "Shift management, availability" },
      ]
    },
    {
      id: "ecommerce",
      name: "E-commerce",
      icon: "ShoppingCart",
      description: "Customer service, inventory, and marketing automation",
      agents: [
        { name: "Customer Service", desc: "Order status, returns, FAQs" },
        { name: "Inventory Monitor", desc: "Stock monitoring, reorder alerts" },
        { name: "Review Responder", desc: "Product review responses" },
        { name: "Email Marketing", desc: "Campaigns, abandoned cart recovery" },
        { name: "Order Analytics", desc: "Sales trends, conversion tracking" },
      ]
    },
    {
      id: "insurance",
      name: "Insurance Agencies",
      icon: "Shield",
      description: "Quote generation, claims handling, and policy management",
      agents: [
        { name: "Quote Generator", desc: "Gathers info, generates quotes" },
        { name: "Claims Handler", desc: "Claim intake, status tracking" },
        { name: "Policy Renewal", desc: "Upcoming renewals, retention outreach" },
        { name: "Lead Nurture", desc: "Drip campaigns, follow-ups" },
        { name: "Compliance Agent", desc: "Licensing, documentation" },
      ]
    },
    {
      id: "construction",
      name: "Construction",
      icon: "HardHat",
      description: "Estimating, project management, and compliance",
      agents: [
        { name: "Estimating Agent", desc: "Project estimates, material costs" },
        { name: "Project Manager", desc: "Timeline tracking, subcontractor coordination" },
        { name: "Safety Agent", desc: "Permits, inspections, safety docs" },
        { name: "Invoice Agent", desc: "Progress billing, lien waivers" },
        { name: "Bid Monitor", desc: "RFP tracking, bid responses" },
      ]
    },
    {
      id: "dental",
      name: "Dental Practices",
      icon: "Sparkles",
      description: "Scheduling, insurance, and patient retention",
      agents: [
        { name: "Appointment Scheduler", desc: "Scheduling, confirmations, recalls" },
        { name: "Insurance Verifier", desc: "Verification, pre-authorization" },
        { name: "Treatment Planner", desc: "Patient communication, payment plans" },
        { name: "Review Manager", desc: "Patient satisfaction, review requests" },
        { name: "Recall Agent", desc: "Hygiene reminders, reactivation campaigns" },
      ]
    },
    {
      id: "veterinary",
      name: "Veterinary Clinics",
      icon: "PawPrint",
      description: "Pet care coordination and client communication",
      agents: [
        { name: "Appointment Agent", desc: "Scheduling, reminders" },
        { name: "Prescription Tracker", desc: "Refill tracking, reminders" },
        { name: "Post-Care Agent", desc: "Post-procedure check-ins" },
        { name: "Vaccination Agent", desc: "Vaccination reminders, wellness alerts" },
        { name: "Records Manager", desc: "History summaries, referral letters" },
      ]
    },
    {
      id: "fitness",
      name: "Fitness & Gyms",
      icon: "Dumbbell",
      description: "Member management, retention, and class scheduling",
      agents: [
        { name: "Member Onboarding", desc: "New member setup, goal setting" },
        { name: "Retention Agent", desc: "Engagement tracking, win-back campaigns" },
        { name: "Class Scheduler", desc: "Booking, waitlists, instructor subs" },
        { name: "Billing Agent", desc: "Membership renewals, payment issues" },
        { name: "Social Content", desc: "Member spotlights, content creation" },
      ]
    },
    {
      id: "auto",
      name: "Auto Dealerships",
      icon: "Car",
      description: "Sales, service, and customer follow-up automation",
      agents: [
        { name: "Lead Handler", desc: "Inquiry handling, appointment setting" },
        { name: "Inventory Matcher", desc: "Vehicle matching, availability" },
        { name: "Finance Agent", desc: "Pre-qualification, document collection" },
        { name: "Service Agent", desc: "Maintenance reminders, scheduling" },
        { name: "CSI Agent", desc: "Post-sale satisfaction, referral requests" },
      ]
    },
    {
      id: "property-management",
      name: "Property Management",
      icon: "Home",
      description: "Tenant communication and maintenance coordination",
      agents: [
        { name: "Tenant Comms", desc: "Maintenance requests, notices" },
        { name: "Leasing Agent", desc: "Inquiry response, showing scheduling" },
        { name: "Rent Collection", desc: "Payment tracking, late notices" },
        { name: "Maintenance Dispatch", desc: "Vendor dispatch, tracking" },
        { name: "Lease Compliance", desc: "Lease renewals, inspections" },
      ]
    },
    {
      id: "recruiting",
      name: "Recruiting & Staffing",
      icon: "Users",
      description: "Candidate sourcing and interview coordination",
      agents: [
        { name: "Sourcing Agent", desc: "Candidate search, outreach" },
        { name: "Resume Screener", desc: "Resume review, initial qualification" },
        { name: "Interview Scheduler", desc: "Coordination, reminders" },
        { name: "Onboarding Agent", desc: "Paperwork, first-day coordination" },
        { name: "Client Intake", desc: "Job intake, requirement gathering" },
      ]
    },
    {
      id: "financial-advisors",
      name: "Financial Advisors",
      icon: "TrendingUp",
      description: "Client management and portfolio monitoring",
      agents: [
        { name: "Client Onboarding", desc: "KYC, document collection" },
        { name: "Portfolio Monitor", desc: "Alerts, rebalancing suggestions" },
        { name: "Meeting Prep", desc: "Account summaries, talking points" },
        { name: "Compliance Agent", desc: "Documentation, disclosure tracking" },
        { name: "Newsletter Agent", desc: "Market updates, client communications" },
      ]
    },
    {
      id: "home-services",
      name: "Home Services",
      icon: "Wrench",
      description: "HVAC, plumbing, electrical — leads to invoices",
      agents: [
        { name: "Lead Intake", desc: "Call/form handling, qualification" },
        { name: "Dispatch Agent", desc: "Technician scheduling, routing" },
        { name: "Estimate Generator", desc: "Quote creation, parts lookup" },
        { name: "Invoice Agent", desc: "Billing, payment collection" },
        { name: "Review Agent", desc: "Follow-up, review requests" },
      ]
    },
    {
      id: "salons",
      name: "Salons & Spas",
      icon: "Scissors",
      description: "Booking, reminders, and client retention",
      agents: [
        { name: "Booking Agent", desc: "Online scheduling, availability" },
        { name: "Reminder Agent", desc: "Appointment confirmations, reminders" },
        { name: "Retail Agent", desc: "Product recommendations, upsells" },
        { name: "Review Manager", desc: "Satisfaction tracking, review requests" },
        { name: "Loyalty Agent", desc: "Points tracking, rewards" },
      ]
    },
    {
      id: "education",
      name: "Education & Tutoring",
      icon: "GraduationCap",
      description: "Enrollment, scheduling, and parent communication",
      agents: [
        { name: "Enrollment Agent", desc: "Application processing, onboarding" },
        { name: "Session Scheduler", desc: "Tutoring schedule management" },
        { name: "Progress Reporter", desc: "Student progress updates" },
        { name: "Parent Comms", desc: "Parent communication, updates" },
        { name: "Payment Agent", desc: "Invoicing, payment tracking" },
      ]
    },
    {
      id: "logistics",
      name: "Logistics & Trucking",
      icon: "Truck",
      description: "Dispatch, load matching, and compliance tracking",
      agents: [
        { name: "Dispatch Agent", desc: "Driver assignments, routing" },
        { name: "Load Matcher", desc: "Load board monitoring, matching" },
        { name: "Driver Comms", desc: "Updates, ETA tracking" },
        { name: "Invoice Agent", desc: "BOL processing, invoicing" },
        { name: "DOT Compliance", desc: "Hours tracking, documentation" },
      ]
    },
  ],

  pricing: [
    {
      name: "Starter",
      price: 2500,
      description: "Perfect for small teams getting started with AI automation",
      features: [
        "Secure OpenClaw installation",
        "3 core agents configured",
        "Basic workflow setup",
        "Email + chat support (30 days)",
        "Documentation & training video",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Professional",
      price: 5000,
      description: "Full agent team with custom workflows for your business",
      features: [
        "Everything in Starter",
        "5-7 custom agents",
        "Advanced workflow automation",
        "2 integrations (CRM, calendar, etc.)",
        "30-day priority support",
        "1-hour strategy call",
      ],
      cta: "Most Popular",
      popular: true,
    },
    {
      name: "Enterprise",
      price: 10000,
      priceLabel: "Starting at",
      description: "Multi-department deployment with full integration suite",
      features: [
        "Everything in Professional",
        "Multi-department agent teams",
        "Unlimited integrations",
        "Custom agent development",
        "On-site training (optional)",
        "Dedicated account manager",
        "90-day support + SLA",
      ],
      cta: "Contact Us",
      popular: false,
    },
  ],

  faq: [
    {
      q: "What is OpenClaw?",
      a: "OpenClaw is an enterprise-grade AI agent platform that runs on your infrastructure. Your data stays private, your agents work 24/7, and you have full control."
    },
    {
      q: "How long does setup take?",
      a: "Most deployments are complete in 5-10 business days. Enterprise setups with complex integrations may take 2-3 weeks."
    },
    {
      q: "Where does the AI run?",
      a: "On your servers — a Mac Mini, cloud VPS, or dedicated server. Your data never leaves your infrastructure. We set everything up securely."
    },
    {
      q: "What can the agents actually do?",
      a: "Read and send emails, manage calendars, update CRMs, generate documents, respond to inquiries, monitor data, and much more. Each agent team is customized for your industry workflows."
    },
    {
      q: "Do I need technical expertise?",
      a: "No. We handle all setup and configuration. You interact with your agents through natural conversation — no coding required."
    },
    {
      q: "What about ongoing costs?",
      a: "After setup, you only pay for the AI API usage (typically $20-100/month depending on volume) and optional support. No recurring platform fees."
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. OpenClaw runs on YOUR hardware. We don't have access to your data after setup. Everything is encrypted and stays within your control."
    },
    {
      q: "Can I customize the agents later?",
      a: "Yes. Agents are fully customizable. Add new capabilities, adjust workflows, or expand to new departments as your needs grow."
    },
  ],

  footer: {
    tagline: "Building AI workforces for modern businesses.",
    links: [
      { text: "Industries", href: "#industries" },
      { text: "Pricing", href: "#pricing" },
      { text: "FAQ", href: "#faq" },
      { text: "Contact", href: "#contact" },
    ],
    social: [
      { platform: "twitter", href: "#" },
      { platform: "linkedin", href: "#" },
    ],
    legal: [
      { text: "Privacy Policy", href: "/privacy" },
      { text: "Terms of Service", href: "/terms" },
    ],
  }
};

export type Industry = typeof siteConfig.industries[number];
export type PricingTier = typeof siteConfig.pricing[number];
