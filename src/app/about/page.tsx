"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Rocket, ExternalLink, Github, Link as LinkIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const aboutSections = [
  {
    title: "Who I Am",
    icon: <Heart className="h-5 w-5 text-primary" />,
    content:
      "I'm Thilina Weerasinghe, a Software Engineer and University of Peradeniya Engineering graduate (Associate Member, IESL) based in Sri Lanka. I specialize in Java, Spring Boot, and .NET—focusing on clean system architecture, performance optimization, and aligning technical execution with real business impact.",
  },
  {
    title: "What I Build",
    icon: <Rocket className="h-5 w-5 text-primary" />,
    content:
      "At PayMedia, I engineer secure, high-availability cloud fintech microservices powering platforms like DhiraaguPay and Commercial Bank of Maldives' One App using Java, Spring Boot, PostgreSQL, Docker, Kubernetes, and AWS. Outside enterprise work, I build full-stack web apps and open-source tools like PerfMon.",
  },
];

const portfolioProjects: {
  title: string;
  description: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
}[] = [
  {
    title: "PerfMon",
    description:
      "Open-source Windows desktop performance monitor & benchmark suite featuring real-time CPU, RAM, disk, network, battery, and thermal dashboards, hardware throttling detection, and local AI diagnostics powered by Ollama.",
    image: "/perfmon.png",
    liveUrl: "https://github.com/Sachintha1994/perfmon/releases/latest",
    githubUrl: "https://github.com/Sachintha1994/perfmon",
    tags: ["Python", "JavaScript", "Desktop App", "Windows", "Ollama AI"],
  },
  {
    title: "AI Crypto Trading Bot",
    description:
      "AI-enhanced Binance Spot trading bot featuring a multi-coin scanner, MTF EMA-200 trend filter, Gemini AI & Fear & Greed validation, ATR dynamic stop-loss, fast Moon Ladder, Telegram/Discord alerts, and an interactive Streamlit dashboard.",
    image: "/trading-bot.jpg",
    githubUrl: "https://github.com/Sachintha1994/Trading-Bot",
    tags: ["Python", "Gemini AI", "Binance API", "Streamlit", "FinTech"],
  },
  {
    title: "DhiraaguPay & Merchant",
    description:
      "Production mobile payment and merchant ecosystem for Maldives' leading telecom operator. Engineered scalable Java & Spring Boot microservices with Spring Data JPA and PostgreSQL, orchestrated on AWS via Docker and Kubernetes.",
    image: "/dhiraagupay.png",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
  },
  {
    title: "One App — Commercial Bank Maldives",
    description:
      "All-in-one mobile banking and financial services platform for Commercial Bank of Maldives. Built secure, high-throughput Spring Boot APIs and cloud-native microservices engineered for reliability at scale.",
    image: "/oneapp.png",
    tags: ["Java", "Spring Boot", "PostgreSQL", "Microservices", "AWS", "Docker"],
  },
  {
    title: "LoopNet",
    description:
      "High-volume cloud platform built with Spring Boot microservices, Spring Data JPA, Angular, and MySQL—featuring database caching and indexing optimizations that significantly reduced query response times.",
    image: "/loopnet.png",
    liveUrl: "https://www.loopnet.com",
    tags: ["Spring Boot", "Angular", "MySQL", "Microservices"],
  },
  {
    title: "Blog Post Controller System",
    description:
      "Full-stack content management platform for authoring, managing, and publishing articles with RESTful third-party API integrations. Built with C#, ASP.NET, Dapper, MS SQL, and Angular.",
    image: "/blogpost.png",
    tags: ["C#", "ASP.NET", "Dapper", "MS SQL", "Angular"],
  },
  {
    title: "Point of Sale System",
    description:
      "Retail POS solution covering inventory management, billing, receipts, and daily sales reporting—engineered for fast transaction throughput using C#, ASP.NET, Dapper, MS SQL, and Angular.",
    image: "/pos.png",
    tags: ["C#", "ASP.NET", "Dapper", "MS SQL", "Angular"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function AboutPage() {
  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center mb-12 text-center"
      >
        <div className="mb-5 rounded-full p-[3px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 shadow-lg shadow-indigo-500/20">
          <div className="relative h-24 w-24 md:h-28 md:w-28 overflow-hidden rounded-full bg-background">
            <Image
              src="/profile.jpg"
              alt="Thilina Weerasinghe"
              fill
              priority
              sizes="(max-width: 768px) 96px, 112px"
              className="object-cover"
            />
          </div>
        </div>
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-1">
          About Me
        </h1>
        <p className="mt-4 text-muted-foreground max-w-[700px]">
          Software Engineer passionate about building impactful, scalable systems
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2"
      >
        {aboutSections.map((section) => (
          <motion.div key={section.title} variants={item}>
            <Card className="h-full border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {section.icon}
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{section.content}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Portfolio Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mt-20"
      >
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-8">
          Portfolio
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project) => (
            <motion.div
              key={project.title}
              variants={item}
              className="group relative"
            >
              <Card className="h-full overflow-hidden border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
                <div
                  className="relative block aspect-video group cursor-pointer overflow-hidden"
                >
                  <div className="relative w-full h-full transform transition-transform duration-300 group-hover:scale-105">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-all duration-300 group-hover:blur-sm"
                    />
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20"
                      >
                        <LinkIcon className="w-8 h-8 text-white" />
                      </Link>
                    )}
                    {!project.liveUrl && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20" />
                    )}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs rounded-md bg-muted font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </Link>
                    )}
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}