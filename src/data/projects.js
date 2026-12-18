export const projects = [

   {
    id: "langgraph-chatbot",
    slug: "langgraph-website-chatbot",
    title: "Streaming AI Chatbot with Web Search — LangGraph + FastAPI + React",
    description:
      "A production-grade streaming AI chatbot with persistent memory, web search, and a polished UI — running at $0/month on free infrastructure.",
    longDescription:
      "Most AI chatbot tutorials stop at \"call the OpenAI API and print the response.\" That's a demo. It's not a product. This project walks through building something closer to production: a streaming chatbot with persistent memory, web search, and a polished UI — deployed on free-tier infrastructure, with an architecture you can extend.",
    features: [
      "A LangGraph agent with a ReAct loop that decides when to search the web",
      "A FastAPI backend that streams tokens via Server-Sent Events",
      "A React + Tailwind frontend with markdown rendering, chat history, and themes",
      "Full deployment to Render and Vercel — free, auto-deploying on every push",
    ],
    howItWorks: [
      "Why streaming is a UX multiplier — and how to implement it end-to-end",
      "The async checkpointer trap in LangGraph (and its one-line fix)",
      "How to stay inside Groq's free-tier token limits without sacrificing quality",
      "Deploying a monorepo to two platforms with zero CI/CD config",
    ],
    result:
      "A production-grade, streaming AI chatbot with web search, persistent memory, and a polished UI — deployed on free-tier infrastructure at $0/month, with auto-deploy on every push.",
    tech: [
      "LangGraph",
      "FastAPI",
      "React",
      "Tailwind CSS",
      "Groq",
      "Server-Sent Events",
      "Render",
      "Vercel",
    ],
    github: "https://github.com/MNouman00/langgraph-website-chatbot",
    live: "https://langgraph-website-chatbot.vercel.app",
  },

  {
    id: "machine-pk",
    slug: "machine-pk-sealing-platform",
    title: "MACHINES.PK — AI-Powered B2B Sealing Platform",
    description:
      "Full-stack B2B e-commerce platform with a custom AI sales assistant built on LangGraph and Groq.",
    longDescription:
      "AECO Sealing Platform (MACHINES.PK) is a full-stack B2B e-commerce platform with a custom AI sales assistant built on LangGraph and Groq. The platform enables industrial buyers to search a live product catalog, check specs, verify inventory, and place real orders through natural-language conversation — all in under 60 seconds.",
    features: [
      "LangGraph-powered AI agent with 4 custom tools (search_products, get_product_details, check_inventory, create_order) that read and write to the PostgreSQL database.",
      "Server-Sent Events (SSE) streaming for real-time token-by-token AI responses.",
      "Token-based authentication with Djoser, secure user registration, and user-linked order tracking.",
      "Dynamic visual shipping tracker that animates a delivery truck based on order status (Pending → Paid → Shipped → Delivered).",
      "Product catalog with category filtering, sorting, image galleries, and persistent localStorage cart.",
      "Admin dashboard (Django Admin) with full CRUD for products, orders, and quotes.",
    ],
    challenges: [
      "Production deployment across Render (backend) + Vercel (frontend), resolving CORS, static file serving (Whitenoise), and media storage issues.",
      "AI tool-call schema validation — resolved null-handling errors by typing tool parameters as Optional.",
      "Stale token bug in localStorage causing 401 errors — fixed with a custom Axios interceptor.",
      "Render cold-start handling with a 60-second request timeout and auto-wakeup strategy.",
    ],
    result:
      "A production-ready AI-driven B2B platform that reduces customer friction from first inquiry to confirmed order to under one minute.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "LangGraph",
      "LangChain",
      "Groq",
      "JWT Auth",
      "Render",
      "Vercel",
    ],
    github: "https://github.com/MNouman00/machine.pk-sealing-platform",
    live: "https://machine-pk-sealing-platform.vercel.app",
  },
  
  {
    id: "ecommerce-platform",
    slug: "complete-end-to-end-e-commerce-platform",
    title: "Complete End-to-End E-Commerce Platform",
    description:
      "Full-stack e-commerce platform with products, cart, checkout, and order management.",
    longDescription:
      "A production-ready full-stack e-commerce platform with a React + Vite storefront and a Django REST Framework backend. It supports secure JWT authentication, dynamic product search, category filtering, cart & checkout flow, order history, newsletter subscriptions, and a custom Django Admin panel for inventory management. Product images are permanently hosted on Cloudinary, while the frontend runs on Vercel and the backend + PostgreSQL database run on Render.",
    features: [
      "Dynamic product search & category filtering",
      "User registration, login & order history (JWT authentication)",
      "Cart and checkout flow",
      "Newsletter subscription",
      "Custom Django Admin panel for inventory management",
      "Permanent product image hosting via Cloudinary",
    ],
    howItWorks: [
      "The frontend (React + Vite + React Router) fetches product and order data from the Django REST API.",
      "Users authenticate with JWT tokens; protected routes handle cart, checkout, and order history.",
      "Product images are uploaded to and served from Cloudinary for permanent storage.",
      "The Django Admin panel lets the owner manage inventory, categories, and orders.",
      "The frontend is deployed on Vercel, while the Django backend and PostgreSQL database run on Render.",
    ],
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "React Helmet",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "JWT",
      "Cloudinary",
      "Vercel",
      "Render",
    ],
    github: "https://github.com/MNouman00/complete-end-to-end-e-commerce-platform",
    live: "https://complete-end-to-end-e-commerce-plat.vercel.app/",
  },
  
  {
    id: "job-market-analyzer",
    slug: "job-market-analyzer",
    title: "Full-Stack AI Job Market Analyzer — ML & Data Science",
    description:
      "End-to-end AI application that predicts job categories with 84% accuracy and generates skill summaries using LLMs.",
    longDescription:
      "An end-to-end AI application that analyzes the job market, predicts job categories with 84% accuracy using machine learning, and generates skill summaries with LLMs.",
    features: [
      "ML job category prediction (84% accuracy)",
      "LLM-generated skill summaries",
      "Job market trend analysis",
    ],
    howItWorks: [
      "TODO: Add how-it-works steps for Job Market Analyzer.",
    ],
    tech: ["React", "Python", "APIs"],
    github: "https://github.com/MNouman00/job-market-analyzer",
    live: "https://job-market-analyzer-bice.vercel.app",
  },
  {
    id: "sentinel",
    slug: "sentinel",
    title: "Sentinel — AI-Powered Web3 Security",
    description:
      "An AI-driven SaaS that scans crypto wallets for malicious smart contracts and dangerous token approvals, explaining the risks in plain English using LangChain and Llama 3.1.",
    longDescription:
      "Sentinel is a full-stack Web3 SaaS application built to solve a $2.6 billion problem: crypto wallet drainers. Instead of forcing users to read raw hexadecimal block explorer data, Sentinel acts as an AI bodyguard. Users can paste a transaction or scan their wallet history, and an AI agent (built with LangChain and Llama 3.1) explains the exact security risk in plain English.",
    features: [
      "AI Transaction Simulator: Decodes raw EVM calldata and uses an LLM to explain smart contract risks in natural language.",
      "Automated Wallet Audit: Scans a wallet's on-chain history to detect active, unlimited token approvals and address poisoning attacks.",
      "One-Click Revoke: Allows users to sign a blockchain transaction directly through the app to remove a dangerous approval.",
      "Web3 Authentication: Passwordless login using SIWE (Sign-In With Ethereum) and JWT session management.",
      "Multi-Chain Support: Works on Ethereum Mainnet, Sepolia, Polygon, and Arbitrum.",
      "SaaS Architecture: Built-in Pro/Free tier gating.",
    ],
    howItWorks: [
      "The frontend (React + Wagmi) captures the user's wallet address and transaction data.",
      "The backend (FastAPI + Web3.py) queries the blockchain (via Alchemy) to fetch token allowances and contract data.",
      "A custom LangGraph AI agent processes the raw data and generates a plain-English risk explanation.",
      "The user can then sign a transaction to revoke dangerous approvals, securing their funds.",
    ],
    tech: [
      "React",
      "Tailwind CSS",
      "Wagmi",
      "RainbowKit",
      "Python",
      "FastAPI",
      "Web3.py",
      "SQLAlchemy",
      "LangChain",
      "LangGraph",
      "Groq",
      "JWT",
      "Vercel",
      "Render",
      "Alchemy",
    ],
    github: "https://github.com/MNouman00/sentinel",
    live: "https://sentinel-self-zeta.vercel.app",
  },
  {
    id: "bicycle-rental",
    slug: "bicycle-rental",
    title: "Bicycle Rental — Full-Stack Booking Platform",
    description:
      "Full-stack bike booking web application with a React + TailwindCSS frontend and Django REST backend.",
    longDescription:
      "The Bicycle Rental Website is a full-stack web application designed to provide a seamless bike booking experience. The frontend is built with React and styled using TailwindCSS, offering a modern, mobile-first user interface with smooth client-side navigation. The backend is powered by Django, which handles user authentication, bike inventory management, and secure booking logic. The two layers communicate via a custom RESTful API, allowing users to view real-time availability and manage their rentals effortlessly. This project demonstrates my ability to architect and build a complete end-to-end application, from database modeling to a polished UI.",
    features: [
      "Modern, mobile-first React + TailwindCSS UI with smooth client-side navigation",
      "Django backend for user authentication and secure booking logic",
      "Bike inventory management and real-time availability",
      "Custom RESTful API connecting frontend and backend",
      "End-to-end architecture from database modeling to polished UI",
    ],
    tech: [
      "React",
      "Django",
      "JavaScript",
      "TailwindCSS",
      "Python",
      "REST API",
    ],
    github: "https://github.com/MNouman00/bicycle_rental",
    live: "https://bicycle-rental.vercel.app",
  },
 
];