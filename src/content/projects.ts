import type { ContributionType, Project, ProjectCategory, ProjectStatus } from "./types";

/**
 * Projects I managed (or led in a similar role), built by teams.
 * A lot of Tascbar's work is B2B and white-labelled, so it isn't listed here.
 *
 * Notes for editing:
 *   - Only add what's true. Anything left out simply isn't shown.
 *   - Screenshots load from public/images/projects/<slug>/ (sorted by file name;
 *     the first is the cover, or set `coverImage`).
 *   - Don't add confidential client details.
 */

export const projects: Project[] = [
  {
    slug: "speedego",
    name: "Speedego",
    type: "Real-money quiz game",
    headline: "A live quiz game that pays out real money",
    overview:
      "Speedego is a mobile quiz game. Players join live rounds, answer against a countdown, win coins, send them to other players and withdraw them as real money.",
    categories: ["mobile-apps"],
    tags: ["Mobile app", "Real-time gaming"],
    status: "live",
    client: "Mathematica LLP",
    company: "Tascbar",
    year: "2026",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    background: [
      "Our team at Tascbar built Speedego for Mathematica LLP. I was the project manager, the link between what the client wanted and what the engineers built, from development through integrations to launch.",
    ],
    problem: "Live play and real money made this harder than a normal app:",
    challenges: [
      "Hundreds of players connected at the same time without the game slowing down",
      "Countdowns and scores in sync on every phone",
      "Wallets, coin transfers and withdrawals that had to be reliable",
      "AWS costs that had to stay low as it grew",
    ],
    challengesNote: "It needed the mobile, backend, real-time, payments and cloud work to move together.",
    myContribution: [
      "Turned the client's requirements into scope and deliverables the engineers could build",
      "Coordinated the mobile, backend and third-party integration work",
      "Tracked milestones, testing and the production release",
      "Handled client communication and kept technical decisions tied to what the business needed",
    ],
    solution: [
      "We split the system into separate services, so live gameplay runs apart from accounts and money.",
      "The game engine runs on Elixir and Phoenix, which handles the concurrent connections and keeps each round in sync.",
      "A NestJS backend handles sign-in, wallets, coin transfers and withdrawals, with Cashfree paying out real money.",
      "Players use a React Native app built with Expo. The client runs games, players, withdrawals and push notification campaigns from a React admin dashboard. All of it is on AWS.",
    ],
    stack: [
      { label: "Mobile app", items: ["React Native", "Expo", "EAS"] },
      { label: "Game engine", items: ["Elixir", "Phoenix", "ETS", "Phoenix PubSub"] },
      { label: "Backend", items: ["NestJS", "Prisma"] },
      { label: "Database", items: ["PostgreSQL"] },
      { label: "Admin dashboard", items: ["React", "Vite", "Tailwind CSS"] },
      { label: "Payments", items: ["Cashfree"] },
      { label: "Ads", items: ["Google AdMob"] },
      { label: "Hosting", items: ["AWS"] },
    ],
    resultsSummary: "Speedego is live and running.",
    metrics: [
      { value: "2,000+", label: "Players" },
      { value: "100+", label: "Players at once" },
      { value: "150,000+", label: "Rounds played" },
      { value: "₹2,00,000+", label: "Withdrawn by players" },
      { value: "$120/mo", label: "AWS bill" },
    ],
  },
  {
    slug: "psc-mocklab",
    name: "PSC Mocklab",
    type: "Exam prep app with an AI-built question bank",
    headline: "15,000 scanned pages turned into 540,000 exam questions",
    overview:
      "PSC Mocklab helps people preparing for Kerala PSC exams practise with mock tests. The project involved turning thousands of scanned Malayalam study pages into a searchable question bank, using AI.",
    categories: ["mobile-apps", "ai-automation"],
    tags: ["EdTech", "AI", "Mobile app"],
    status: "live",
    client: "Mathematica LLP",
    company: "Tascbar",
    year: "2026",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    links: { live: "https://www.pscmocklab.com/" },
    background: [
      "We built PSC Mocklab at Tascbar for Mathematica LLP. As project manager I coordinated the AI content pipeline, the mobile app, the admin dashboard and the backend, and kept it all in line with what the client wanted from it, educationally and commercially.",
    ],
    problem: "The hard parts:",
    challenges: [
      "Over 15,000 scanned pages in Malayalam and English to turn into structured questions",
      "AI-written questions, answers and explanations that had to be accurate",
      "A cheap subscription, which meant very low running costs",
      "Non-technical staff had to be able to add questions themselves",
    ],
    challengesNote: "And a small team with no DevOps person had to be able to run it.",
    myContribution: [
      "Turned the client's education and business goals into a product roadmap",
      "Coordinated the AI pipeline, the mobile app and the infrastructure",
      "Ran prioritisation, testing and the launch",
      "Kept engineering decisions within the client's budget and plans to scale",
    ],
    solution: [
      "The team built a pipeline that reads scanned pages with PyMuPDF and Tesseract OCR, then uses Google Gemini to write each question with its answer and explanation.",
      "It runs as a Windows app, so the client's staff can generate new questions without a developer.",
      "The mobile app, built with React Native and Expo, has topic-wise practice, full lesson tests, leaderboards and paid subscriptions.",
      "There are no app servers to look after. Supabase, Clerk and Razorpay cover the backend, sign-in and payments.",
      "Questions are generated and checked in advance, not while someone is using the app. The app stays fast, costs stay predictable, and it keeps working if the AI service is down.",
      "A Next.js website and admin dashboard handle content and day-to-day operations.",
    ],
    stack: [
      { label: "AI pipeline", items: ["Google Gemini", "Tesseract OCR", "PyMuPDF"] },
      { label: "Mobile app", items: ["React Native", "Expo", "TanStack Query"] },
      { label: "Backend", items: ["Supabase", "Edge Functions", "Realtime"] },
      { label: "Database", items: ["PostgreSQL"] },
      { label: "Sign-in", items: ["Clerk"] },
      { label: "Payments", items: ["Razorpay"] },
      { label: "Push notifications", items: ["Expo", "Firebase Cloud Messaging"] },
      { label: "Website and admin", items: ["Next.js"] },
      { label: "Releases", items: ["EAS", "Over-the-air updates"] },
    ],
    resultsSummary: "It's live on the App Store and Google Play, and the client's staff add new questions without developers.",
    metrics: [
      { value: "540,000+", label: "Questions" },
      { value: "15,000+", label: "Scanned pages processed" },
      { value: "400+", label: "Users in the first two weeks" },
      { value: "Zero", label: "App servers to maintain" },
    ],
    future: "Next: daily live quizzes, promo codes for subscriptions, and practice tailored to each user's profile.",
  },
  {
    slug: "gatebuddy",
    name: "GateBuddy",
    type: "GATE exam prep app",
    headline: "Tascbar's first product of our own",
    overview:
      "GateBuddy is an app for engineering students preparing for GATE, with realistic mock exams, AI explanations, score predictions and leaderboards.",
    categories: ["digital-products", "mobile-apps", "ai-automation"],
    tags: ["EdTech", "AI", "Mobile app"],
    status: "pre-launch",
    projectKind: "Our own product",
    company: "Tascbar",
    year: "2026",
    role: "Product Lead & Project Manager",
    contribution: "team",
    highlights: [
      "The real GATE format: MCQ, MSQ and numerical questions",
      "Exam mode and practice mode",
      "AI explanations when you ask for them",
      "Estimated score and rank range",
      "Streaks and leaderboards",
      "Starting with CS and EC",
    ],
    background: [
      "GATE is one of India's most competitive engineering exams. There's plenty to study from, but it's hard for students to tell how ready they are or where they're weak. GateBuddy is meant to show them.",
      "It's also Tascbar's first step from building software for clients to building our own product. I'm the product lead and project manager: I came up with it, and I handle the market research, business model, requirements, technical planning and coordination with the engineers.",
    ],
    problem: "What we had to get right:",
    challenges: [
      "Making a phone feel like the real GATE exam",
      "Organising previous-year papers and mock tests across several branches",
      "Maths notation, diagrams and numerical answers",
      "Reliable AI explanations that keep the content accurate",
      "Score predictions and analytics that mean something",
      "A cheap subscription with low running costs",
      "Standing out among the GATE apps already out there",
    ],
    challengesNote: "We wanted a focused exam practice app, not another full coaching platform.",
    myContribution: [
      "Came up with the product, who it's for and how it's positioned",
      "Researched other GATE apps: their features, pricing and what they miss",
      "Defined the MVP, starting with Computer Science (CS) and Electronics and Communication (EC)",
      "Wrote the requirements and user journeys and set the development priorities",
      "Coordinate design and engineering across the app, backend, AI features and exam engine, and weigh up technical options with the team",
      "Designed the freemium model and pricing",
      "Planned what keeps students coming back: streaks, leaderboards, progress tracking and revision",
      "Explored launch partners: content creators, coaching institutes, colleges and student communities",
      "Set the acceptance criteria for scoring, question accuracy, AI explanations and reliability",
    ],
    solution: ["The app is built around taking exams. Learning help and analytics sit around that."],
    solutionSections: [
      {
        title: "Exam engine",
        body: [
          "It follows GATE's structure and marking: MCQ, MSQ and numerical answer (NAT) questions, timed tests, negative marking, question navigation, auto-submit and answer review. Students get full mock exams, subject tests and previous-year papers.",
        ],
      },
      {
        title: "Exam mode and practice mode",
        body: [
          "Exam mode is timed and shows no answers until the end, like the real exam. Practice mode has no timer and shows the right answer and an AI explanation straight away.",
        ],
      },
      {
        title: "AI explanations",
        body: [
          "When a student asks, AI explains why an answer is right. The question bank stays the source of truth for answers. Translation into other languages is on the roadmap, without changing the original questions.",
        ],
      },
      {
        title: "Analytics",
        body: ["After each attempt, students see:"],
        list: [
          "An estimated GATE score range",
          "A predicted All India Rank (AIR) range",
          "How they did in each subject",
          "Accuracy and attempt history",
          "Study time and consistency",
          "Strong and weak areas",
          "A leaderboard for each test",
        ],
        closing: ["Score and rank predictions are a guide, not a promise."],
      },
      {
        title: "Revision and habits",
        body: [
          "The roadmap includes a mistake notebook that collects every question a student gets wrong. There are also bookmarks, progress tracking, daily streaks and leaderboards, to keep students practising regularly instead of once in a while.",
        ],
      },
    ],
    sections: [
      {
        title: "Business model",
        body: [
          "The plan is freemium. Some exams and the core features are free, and a subscription unlocks the full question bank, more mock exams and more AI help. Prices stay low, revenue comes from subscriptions, and running costs stay down.",
          "We're starting with CS and EC and adding other branches later. For reach, we're looking at education creators, GATE coaching institutes, engineering colleges and student communities.",
        ],
      },
      {
        title: "Design",
        placement: "after-technology",
        body: [
          "Simple, close to the real exam, and focused on progress you can measure. It's less game-like than most study apps; streaks and leaderboards are there for consistency. It's built for readability and easy navigation during an exam, with light and dark themes.",
        ],
      },
    ],
    stackTitle: "Technical plan",
    stackIntro: [
      "Cross-platform mobile and managed backend services, so there's little infrastructure to maintain and no need for a dedicated infrastructure team. The setup covers subscriptions, secure storage of exam data and the AI features.",
    ],
    stackLabel: "Planned stack",
    stack: [
      { label: "Mobile app", items: ["React Native", "Expo"] },
      { label: "Backend", items: ["Supabase", "Edge Functions"] },
      { label: "Database", items: ["PostgreSQL"] },
      { label: "Sign-in", items: ["Clerk"] },
      { label: "AI", items: ["LLMs for explanations and translation"] },
      { label: "Payments", items: ["Razorpay"] },
      { label: "Platforms", items: ["Android", "iOS"] },
    ],
    future: [
      "Later: Electrical, Mechanical and Civil Engineering, better score and rank predictions, more personalised practice, more languages, and partnerships with colleges and training providers.",
      "The long-term goal is an assessment platform for engineering students across India.",
    ],
    takeaway: ["GateBuddy is my move from managing projects for clients to leading a product we came up with ourselves."],
  },
  {
    slug: "brainwire",
    name: "Brainwire",
    type: "Animated Webflow website",
    headline: "A custom animated website, kickoff to launch in 14 days",
    overview:
      "A nine-page Webflow site with original animations for Brainwire Business Analytics, a growth consultancy in Kochi. Two weeks from kickoff to launch.",
    categories: ["websites"],
    tags: ["Web design", "Animation", "Webflow"],
    status: "live",
    client: "Brainwire Business Analytics",
    company: "Tascbar",
    year: "2025",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    links: { live: "https://brainwireanalytics.com/" },
    background: [
      "Brainwire helps EdTech and quick-commerce companies with go-to-market strategy, sales, distribution and hiring. Our team at Tascbar designed and built a site that explains what they do and makes them look credible.",
      "I managed the project end to end: the designers, animators, developers and the client, against a fixed two-week deadline.",
    ],
    problem: "Two weeks, and no templates or stock graphics.",
    challenges: [
      "Explaining a wide range of consulting services clearly",
      "A look that fits a modern, data-driven consultancy",
      "The client had to be able to edit the site after launch",
    ],
    challengesNote: "With that deadline, design, animation and development had to happen at the same time instead of one after another.",
    myContribution: [
      "Set the scope, deliverables and timeline with the client",
      "Kept designers, animators and developers working in parallel",
      "Kept feedback rounds short so approvals never held things up",
      "Handled QA, the launch and the work with the client after it",
    ],
    solution: [
      "The site is built around Brainwire's line, \"Sell Smarter, Scale Faster\", with one design system across all nine pages.",
      "The homepage opens with client logos, animated business numbers and a four-step outline of how Brainwire works.",
      "Every animation, including the loading sequence and the service illustrations, was made by our team.",
      "We used Webflow so we could build quickly and Brainwire could update content without a developer. The site is responsive and set up for search and social sharing.",
    ],
    stack: [
      { label: "Build", items: ["Webflow"] },
      { label: "Visuals", items: ["Custom graphics and animation"] },
      { label: "Content", items: ["Webflow CMS"] },
      { label: "Search and sharing", items: ["On-page SEO", "Social sharing metadata"] },
    ],
    resultsSummary: "It launched on schedule with all the custom design and animation in.",
    metrics: [
      { value: "14 days", label: "Kickoff to launch" },
      { value: "9", label: "Pages" },
      { value: "100%", label: "Original animation" },
      { value: "On time", label: "Delivery" },
    ],
    results: [
      "Works on desktop, tablet and mobile",
      "The client edits their own content",
      "We've kept improving the site since launch",
      "The site carries a \"Designed at Tascbar\" credit",
    ],
  },
  {
    slug: "heyfarmer",
    name: "HeyFarmer",
    type: "AgriTech product website",
    headline: "A website for a soil-free home farming system",
    overview:
      "A product website for HeyFarmer, an AgriTech startup that sells aeroponic growing systems for city homes. It explains the product and takes visitors from finding it to buying it.",
    categories: ["websites"],
    tags: ["Website", "AgriTech"],
    status: "live",
    client: "HeyFarmer",
    company: "Tascbar",
    year: "2026",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    links: { live: "https://heyfarmer.in/" },
    background: [
      "HeyFarmer's main product, Aero36, grows up to 36 plants vertically in a small space, with no soil and no daily watering.",
      "I managed the website project for Tascbar and made sure it matched HeyFarmer's brand, products and goals.",
    ],
    problem: "Most people haven't heard of aeroponics, so the site had to make it feel easy and make people trust the product.",
    challenges: [
      "Explaining aeroponic farming to people who aren't technical",
      "Showing what the product actually does for them",
      "Building trust with HeyFarmer's backing and press coverage",
      "A clear path from finding the product to buying it",
    ],
    challengesNote:
      "HeyFarmer also wanted to come across as more than a gardening company. Their aim is to change how city families get their food, and how much they trust it.",
    solution: [
      "The homepage leads with \"No Soil. No Mess. Just Harvest.\" and points people to the product.",
      "The Aero36 page covers what it does, its features, what's in the box and which crops it suits, with product photos and buy buttons.",
      "The About page covers the company's vision and philosophy: food you can trust, sustainable living and farming that takes little effort.",
      "Their backers and press, including IIT Ropar, NVIDIA Inception, Kerala Startup Mission, Economic Times and Manorama, are shown up front.",
      "There's also a newsletter signup, contact details, social links, and pages for services, products and media.",
    ],
    sections: [
      {
        title: "About HeyFarmer",
        body: ["HeyFarmer's own grants, awards and press:"],
        list: [
          "₹10 lakh grant from KIIT-TBI, one of six startups selected",
          "₹3 lakh innovation grant from Kerala Startup Mission",
          "3rd prize at Pitchathon 2024, Kerala Edition (WISE Tech and SPJIMR with Kerala Startup Mission, at Huddle Global)",
          "Represented Kerala at the WISE Tech India Pitchathon 2025 grand finale",
          "Top 500 of 25,000+ entries at IIT Bombay's Eureka 2024, Asia's largest business model competition",
          "Among the top 25 Kerala startups picked for AI Academy India 2024",
          "Selected for IIT Ropar's 100 Startups 100 Days programme",
          "Part of the NVIDIA Inception programme",
          "Incubated at AIC-IIITK Kottayam",
          "Covered by Mathrubhumi, Kerala Karshakan (August 2025) and Karshaka Sree, and named an urban farming startup to watch",
          "Celebrated a harvest at the TiE Kerala office in Kochi",
        ],
      },
    ],
    stack: [
      { label: "Build", items: ["WordPress"] },
      { label: "Design", items: ["Figma"] },
      { label: "Hosting", items: ["Vercel"] },
    ],
    deliverables: [
      "Business website",
      "Aero36 product page",
      "Brand story and company pages",
      "Backers and press section",
      "Enquiry and buy buttons",
      "Newsletter signup",
      "Responsive on every screen size",
    ],
    resultsSummary: "HeyFarmer now has one place to explain its product and brand and reach customers.",
    metrics: [
      { value: "36", label: "Plants per Aero36" },
      { value: "6", label: "Main sections" },
    ],
    results: [
      "A product page that explains how aeroponics works",
      "Their backers and press in one place",
      "Clear ways to enquire and buy",
    ],
  },
  {
    slug: "safwa-broast",
    name: "Safwa Broast",
    type: "White-label food ordering platform",
    overview:
      "A food delivery and dine-in ordering platform that several restaurants can run under their own brands, so none of them has to build an app from scratch. It's built and not launched yet.",
    categories: ["mobile-apps", "web-apps"],
    tags: ["SaaS", "Mobile app", "FoodTech"],
    status: "pre-launch",
    company: "Tascbar",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    services: ["Product planning", "Requirements analysis", "Multi-tenant platform development"],
    background: [
      "The client wanted to offer the platform to restaurants on a subscription. Instead of a separate app for every restaurant, it's one shared platform where each restaurant has its own branding, operations, customers and data.",
      "As project manager I turned that business model into a product scope, coordinated the technical planning, and kept the architecture in line with the client's long-term plans.",
    ],
    problem: "It had to serve many independent restaurants from one platform that stays easy to run:",
    challenges: [
      "Many restaurant brands, one codebase",
      "Each restaurant's data and operations kept separate",
      "Delivery and location-checked dine-in ordering in the same app",
      "A subscription business where onboarding and maintenance stay cheap",
    ],
    myContribution: [
      "Turned the white-label business model into requirements and deliverables",
      "Planned around multi-tenancy, branding and how restaurants operate",
      "Defined the scope of the customer app, restaurant dashboards and admin panel",
      "Set up how new restaurants get onboarded, customised and maintained",
    ],
    solutionTitle: "How it works",
    solution: [
      "It's multi-tenant SaaS: each restaurant runs independently on the same software.",
      "Every restaurant gets its own name, logo, colours, menu, prices and delivery areas in the app.",
      "There are three parts: a customer app, a dashboard for each restaurant, and a super admin panel.",
      "Dine-in is the unusual bit. At the restaurant, customers unlock dine-in ordering by location, link orders to their table, keep track of their bill and get a notification when the food is ready.",
      "Because it's one platform, adding a restaurant takes little work, and every improvement reaches all of them.",
    ],
    architecture: {
      top: { title: "Super admin panel", note: "Restaurants, onboarding, analytics, delivery areas, notifications" },
      core: { title: "Shared platform", note: "One codebase and one set of servers, with each restaurant's data kept separate" },
      tenants: [
        { label: "Restaurant A", items: ["Branded customer app", "Restaurant dashboard"] },
        { label: "Restaurant B", items: ["Branded customer app", "Restaurant dashboard"] },
        { label: "Restaurant C", items: ["Branded customer app", "Restaurant dashboard"] },
      ],
      caption: "One shared platform, separate restaurants, each with its own brand.",
    },
    sections: [
      {
        title: "The three parts",
        body: [],
        groups: [
          {
            label: "Customer app",
            description: "Each restaurant's own branded app for browsing the menu, ordering and paying.",
            items: [
              "Delivery and dine-in ordering",
              "Dine-in unlocked by location",
              "Online payments",
              "Live order tracking and notifications",
              "Order history, reordering and reviews",
            ],
          },
          {
            label: "Restaurant dashboard",
            description: "Where restaurant staff run their day.",
            items: ["Menu, prices and item availability", "Incoming orders", "Dine-in tables and orders", "Delivery coordination"],
          },
          {
            label: "Super admin panel",
            description: "Where the whole platform is managed.",
            items: [
              "Restaurants and tenants",
              "Onboarding and setup",
              "Users and platform analytics",
              "Delivery areas and geofences",
              "Notifications to everyone",
            ],
          },
        ],
      },
      {
        title: "Business model",
        body: [
          "Restaurants pay a subscription instead of building and maintaining their own app. Each one gets a white-labelled app, while the shared servers, maintenance, onboarding and improvements are handled centrally for all of them.",
        ],
      },
      {
        title: "What we expect it to do",
        placement: "after-technology",
        body: [],
        list: [
          "Lower costs for each restaurant than building its own app",
          "New restaurants get a branded app faster",
          "Recurring revenue from subscriptions",
          "One codebase to maintain",
          "Better tools for running a restaurant",
          "Room to grow to many more restaurants",
        ],
      },
    ],
    stack: [
      { label: "Mobile app", items: ["Flutter"] },
      { label: "Dashboards", items: ["React"] },
      { label: "Design", items: ["Figma"] },
      { label: "Architecture", items: ["Multi-tenant SaaS"] },
      { label: "Payments", items: ["Razorpay or a similar gateway"] },
      { label: "Hosting", items: ["Cloud"] },
    ],
  },
  {
    slug: "education-erp",
    name: "Education Institution ERP",
    type: "Campus management system",
    headline: "Building less first",
    overview:
      "A campus management system for colleges, covering academics, admin and day-to-day campus life. We recommended starting with an MVP, and that MVP is now built and waiting to launch.",
    categories: ["web-apps"],
    tags: ["EdTech", "ERP", "Product strategy"],
    status: "pre-launch",
    services: ["Product consulting", "Requirements analysis", "MVP planning"],
    company: "Tascbar",
    year: "2025",
    role: "Project Manager",
    contribution: "team",
    featured: true,
    background: [
      "The client wanted one system that connects students, faculty, management and parents and cuts down manual admin work.",
      "With our team, I looked at the scope, how complex it would be to build and whether it made commercial sense before recommending how to go about it.",
    ],
    problem: "The client's plan was to build every feature before launching. That carried real risk:",
    challenges: [
      "A big investment before knowing whether colleges wanted it",
      "A long build, with many connected modules",
      "Features that might not match what colleges actually need",
      "A late launch, and late revenue",
    ],
    challengesNote: "So the real question was what to build first.",
    myContribution: [
      "Went through the requirements with our engineers",
      "Pointed out the risks and where upfront spending could be cut",
      "Recommended an MVP-first plan aimed at getting early customers",
      "Helped split the product into phases",
    ],
    solutionTitle: "What we recommended",
    solution: [
      "Build an MVP around the most important needs, put it in front of colleges, and let feedback from early customers decide what comes next.",
      "That lowers the financial risk, gets to market sooner and brings revenue in earlier, while keeping the client's bigger plan intact.",
      "The MVP is now built and waiting to launch.",
    ],
    comparison: {
      before: {
        label: "The original plan",
        steps: [
          { title: "Build the complete ERP", note: "High upfront cost and a long build" },
          { title: "Launch", note: "Find out about demand only after building everything" },
        ],
      },
      after: {
        label: "What we recommended",
        steps: [
          { title: "Build a focused MVP", note: "The most important needs first" },
          { title: "Launch to colleges", note: "Get early customers and real feedback" },
          { title: "Grow with demand", note: "Add the modules customers ask for" },
        ],
      },
    },
    sections: [
      {
        title: "The full product",
        body: ["The complete plan has five groups of modules:"],
        groups: [
          {
            label: "Academics",
            items: [
              "Real-time attendance",
              "Assessments and reports",
              "Student and faculty profiles",
              "Course management",
              "Academic calendar",
            ],
          },
          { label: "Fees", items: ["College fees", "Hostel and mess fees", "Sports and arts fees"] },
          {
            label: "Campus",
            items: [
              "QR library access and borrowed book tracking",
              "Digital bus passes and renewals",
              "Digital gate pass approvals",
              "Documents",
              "Campus events",
            ],
          },
          {
            label: "Hostel and student services",
            items: ["Hostel attendance and entry/exit", "Digital mess cards and menus", "Pre-ordering food", "Student welfare"],
          },
          {
            label: "Communication",
            items: [
              "Notifications and announcements",
              "Messaging between students, faculty and management",
              "Parent access to campus and hostel updates",
            ],
          },
        ],
      },
      {
        title: "Rollout plan",
        body: [],
        steps: [
          { title: "Phase 1: MVP", text: "Build a focused product around the most important needs colleges have right now." },
          { title: "Phase 2: Validate", text: "Get the MVP into colleges, win early customers and collect feedback from real users." },
          { title: "Phase 3: Expand", text: "Add modules based on what customers ask for and where the business case is strongest." },
          { title: "Phase 4: Full system", text: "Grow into a complete campus ERP covering academics, fees, admin and student services." },
        ],
      },
      {
        title: "What this gets the client",
        body: [],
        list: [
          "Less money spent up front",
          "A faster launch",
          "Revenue sooner",
          "Lower risk",
          "Features chosen by real demand",
          "A realistic path to the full system",
        ],
      },
    ],
    takeaway: [
      "Managing a project well sometimes means questioning the brief. Here, the most useful thing we did was suggest building less first.",
    ],
  },
  {
    slug: "iis-taxpert",
    name: "IIS Taxpert",
    coverImage: "IIS-Texpert (2).png",
    type: "Education website",
    headline: "A website for a work-simulation training institute",
    overview:
      "IIS Taxpert prepares students for jobs in accounting, tax, finance, audit and data analytics by simulating a real workplace. We built a website that explains how that works and turns visitors into enquiries.",
    categories: ["websites"],
    tags: ["Website", "Education"],
    status: "live",
    client: "IIS Taxpert",
    company: "Tascbar",
    year: "2026",
    role: "Project Manager",
    contribution: "team",
    links: { live: "https://www.iistaxpert.com/" },
    background: [
      "Their programmes use simulated corporate workplaces, mentors from industry and placement support.",
      "I managed the website project at Tascbar and kept it in line with their brand and goals.",
    ],
    problem: "They needed to stand apart from ordinary training centres:",
    challenges: [
      "Look professional and credible online",
      "Explain the work-simulation method",
      "Show their faculty, industry partners and placements",
      "Make it easy to go from looking at a programme to enquiring",
    ],
    myContribution: [
      "Turned the client's brand vision into a website scope",
      "Coordinated design and development so the brand stayed consistent",
      "Handled client communication, feedback and delivery",
    ],
    solution: [
      "The site is built around their line, \"Where Career Takes Shape\".",
      "The homepage explains the work-simulation model: real corporate workflows, mentoring from industry and help with placements.",
      "Programme pages cover the three-month and six-month work simulation programmes and the four-month data analyst programme.",
      "Faculty profiles, industry partners and a placements section back that up, with buttons to see programmes, talk to an advisor or ask about enrolling.",
      "The site also brings together their locations in Kerala and Oman.",
    ],
    stack: [
      { label: "Frontend", items: ["Next.js"] },
      { label: "Styling", items: ["Tailwind CSS"] },
      { label: "Hosting", items: ["Vercel"] },
      { label: "Design", items: ["Figma"] },
    ],
    deliverables: [
      "Responsive institute website",
      "Consistent brand across pages",
      "Programme pages",
      "Faculty and industry partner pages",
      "Placements section",
      "Enquiry and enrolment paths",
      "Locations and social links",
    ],
    resultsSummary: "Students, parents and industry partners now have one place to learn about IIS Taxpert and get in touch.",
    metrics: [
      { value: "3", label: "Programmes" },
      { value: "4", label: "Locations in India and Oman" },
    ],
    results: [
      "A consistent online presence",
      "Clear ways to enquire and enrol",
      "Faculty, partners and placements shown properly",
    ],
  },
  {
    slug: "goldenfork",
    name: "Goldenfork",
    coverImage: "goldenfork (2).png",
    type: "Furniture e-commerce website",
    headline: "An online furniture store that checks out on WhatsApp",
    overview:
      "An online store for Goldenfork's furniture. Customers browse, fill a cart and then send the order to the sales team on WhatsApp. It launched in March 2026.",
    categories: ["websites", "web-apps"],
    tags: ["E-commerce", "Retail"],
    status: "live",
    year: "2026",
    client: "Goldenfork",
    company: "Tascbar",
    role: "Project Manager",
    contribution: "team",
    services: ["Requirements analysis", "Product planning", "Website development"],
    links: { live: "https://www.goldenforkfurniture.com/" },
    background: [
      "Goldenfork wanted customers to browse and compare their furniture online and start buying there. Instead of a normal checkout, orders go through WhatsApp, so customers can talk to the sales team before they commit.",
      "I managed the project and turned their way of selling into an online shop that works alongside their stores.",
    ],
    problem:
      "Buying furniture usually involves questions about size, material, stock and delivery, and often a chat with a salesperson. The site had to handle that:",
    challenges: [
      "A large catalogue that's easy to browse",
      "A simple way to buy that keeps the personal contact",
      "A link between the website and their physical stores",
      "The team managing products, categories and store details themselves",
    ],
    challengesNote: "The goal was a real sales channel, more than an online catalogue.",
    myContribution: [
      "Turned their retail process into requirements and deliverables",
      "Structured the catalogue, the customer journey and what the admin side needed",
      "Planned the WhatsApp ordering and catalogue management with the team",
      "Managed the scope against their business goals",
    ],
    solution: [
      "Products are grouped by room: living room, bedroom, dining hall, kitchen, office and outdoor.",
      "Product pages list materials, dimensions and prices, with several photos.",
      "Customers can save items to a wishlist, add several to a cart and send the cart to WhatsApp with the details already filled in. The sales team takes it from there: questions, confirming the order and arranging delivery.",
      "An admin dashboard lets the Goldenfork team manage products, categories, images, prices and branch details.",
    ],
    sections: [
      {
        title: "Features",
        body: [],
        groups: [
          {
            label: "Store",
            items: [
              "Browse by room",
              "Search, filters and full specifications",
              "Wishlist and cart",
              "Order enquiries on WhatsApp",
              "Branch details with Google Maps",
              "Works on any screen size",
            ],
          },
          {
            label: "Admin dashboard",
            items: ["Products and categories", "Images, descriptions and prices", "Branch and contact details", "Wishlist and cart data"],
          },
        ],
      },
      {
        title: "What it gives Goldenfork",
        placement: "after-technology",
        body: [],
        list: [
          "One online store for the whole collection",
          "Products that are easier to find",
          "Buying that fits how they already sell",
          "Catalogue updates without a developer",
          "A closer link between online shoppers and their stores",
        ],
      },
    ],
    takeaway: [
      "An online store doesn't always need a checkout. Sending orders to WhatsApp fits how people buy furniture and how Goldenfork already sells.",
    ],
  },
  {
    slug: "zolution-loans",
    name: "Zolution",
    coverImage: "zolution-loans (2).png",
    type: "Financial services website",
    headline: "A cleaner website for a loans and financial services firm",
    overview:
      "A company website for Zolution Quick & Easy Loan, which offers loan consultation, insurance, investments and micro-banking. The brief was about the look, the brand and ease of use more than features.",
    categories: ["websites"],
    tags: ["Website", "Financial services", "Branding"],
    status: "live",
    year: "2025",
    client: "Zolution Quick & Easy Loan",
    company: "Tascbar",
    role: "Project Manager",
    contribution: "team",
    services: ["Website design and development"],
    links: { live: "https://www.zolutionloans.com/" },
    background: [
      "Zolution wanted a modern site that makes their services feel simple and transparent.",
      "I managed the project and kept the visual direction in line with their brand.",
    ],
    problem: "A finance website has to look good and still feel trustworthy:",
    challenges: [
      "A modern look that builds trust",
      "Many services without overwhelming people",
      "Financial information that's easy to follow",
      "A clear path from a service to an enquiry",
    ],
    challengesNote: "They wanted something more engaging than the usual text-heavy finance site.",
    myContribution: [
      "Turned the client's taste and brand goals into a clear direction",
      "Kept design and development visually consistent",
      "Managed feedback, design rounds and delivery",
    ],
    solution: [
      "A clear layout and consistent visuals keep the financial content easy to read.",
      "Each of the twelve services has its own section.",
      "A four-step graphic shows how loan consultation works, and testimonials and credentials add trust.",
      "The page ends with an enquiry section that goes straight to the Zolution team.",
      "Most of the effort went into typography, spacing and getting the details consistent.",
    ],
    deliverables: [
      "Company website",
      "Consistent brand look",
      "Twelve service sections",
      "Loan process graphic",
      "Testimonials",
      "Enquiry form",
      "Works on any screen size",
    ],
    resultsSummary: "Zolution has a website that presents its services and brand properly.",
    metrics: [
      { value: "12", label: "Services" },
      { value: "4-step", label: "Loan process graphic" },
    ],
    results: [
      "A consistent, professional look",
      "Service details that are easy to find",
      "A direct way to enquire",
      "The site carries a \"Designed at Tascbar\" credit",
    ],
  },
];

/**
 * Projects I build myself: software, AI, automation and open source.
 * Use `contribution: "personal"` and the "personal" category, and add links.repo / links.live.
 */
export const personalProjects: Project[] = [];

const isProd = process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "true";

/** Every project that should be visible in the current environment. */
export const allProjects = [...projects, ...personalProjects].filter((p) => !(isProd && p.draft));
/** Every slug including drafts. Drafts prerender as a 404 in production. */
export const allProjectSlugs = [...projects, ...personalProjects].map((p) => p.slug);
export const clientProjects = allProjects.filter((p) => p.contribution === "team");
export const ownProjects = allProjects.filter((p) => p.contribution === "personal");

export const categoryLabels: Record<ProjectCategory, string> = {
  websites: "Websites",
  "web-apps": "Web apps",
  "mobile-apps": "Mobile apps",
  "digital-products": "Products",
  "ai-automation": "AI and automation",
  personal: "Personal",
};

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  "pre-launch": "Not launched yet",
  completed: "Completed",
  ongoing: "Ongoing",
  planned: "Planned",
  proposed: "Proposed",
};

export const contributionLabels: Record<ContributionType, string> = {
  team: "Built by a team I managed",
  personal: "Built by me",
};

export function getProject(slug: string) {
  return allProjects.find((p) => p.slug === slug);
}
