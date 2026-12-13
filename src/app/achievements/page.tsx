"use client";

import { motion } from "framer-motion";
import { Users, Star, Trophy, Calendar, Award, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const achievements = [
  {
    category: "Professional Qualifications",
    icon: <Award className="h-5 w-5" />,
    items: [
      {
        title: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
        description:
          "Earned the Oracle Cloud Infrastructure (OCI) 2025 Foundations Associate certification, demonstrating strong foundational knowledge of cloud concepts, core OCI services, security, and cloud architecture.",
        year: "2025",
      },
      {
        title: "Associate Member — Institute of Engineers Sri Lanka (IESL)",
        description:
          "Recognized as an Associate Member of the Institute of Engineers Sri Lanka (IESL), the premier professional engineering body in Sri Lanka.",
        year: "2021-Present",
      },
    ],
  },
  {
    category: "Professional Milestones",
    icon: <Trophy className="h-5 w-5" />,
    items: [
      {
        title: "Software Engineer at PayMedia",
        description:
          "Building scalable cloud fintech microservices and APIs for major production platforms including DhiraaguPay, DhiraaguPay Merchant, and One App by Commercial Bank Maldives.",
        year: "2024-Present",
      },
      {
        title: "Associate Software Engineer at Xeleris Inc.",
        description:
          "Engineered scalable backend APIs, microservices architecture, and database performance optimizations (caching & indexing) for the LoopNet platform.",
        year: "2023-2024",
      },
    ],
  },
  {
    category: "Open Source & Personal",
    icon: <Users className="h-5 w-5" />,
    items: [
      {
        title: "Creator of PerfMon (Open Source)",
        description:
          "Designed and released PerfMon, a Windows desktop performance monitor & benchmark application featuring real-time hardware dashboards, throttling detection, and local AI diagnostics via Ollama.",
        year: "2025-Present",
      },
    ],
  },
  {
    category: "Academic Achievements",
    icon: <Star className="h-5 w-5" />,
    items: [
      {
        title: "Bachelor of Science in Engineering — University of Peradeniya",
        description:
          "Graduated from the Faculty of Engineering, University of Peradeniya — one of the most prestigious engineering faculties in Sri Lanka.",
        year: "2021",
      },
      {
        title: "G.C.E. Advanced Level Examination (2A, 1B)",
        description:
          "Achieved 2A and 1B passes in the Physical Science stream at Rajapaksa Central College.",
        year: "2015",
      },
    ],
  },
];

// Flatten all achievements into a single timeline
const timelineItems = achievements.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    category: category.category,
    icon: category.icon,
  }))
);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

export default function AchievementsPage() {
  return (
    <div className="container py-12 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center mb-10 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300 mb-4">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Verified Qualifications &amp; Milestones</span>
        </div>
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-1">
          Achievements
        </h1>
        <p className="mt-2 text-muted-foreground max-w-[700px]">
          My professional qualifications, certifications, career milestones, and open-source contributions.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-1"
      >
        {timelineItems.map((achievement) => (
          <motion.div
            key={achievement.title}
            variants={item}
            className="relative pl-8 py-4 border-l-2 border-indigo-500/30"
          >
            <div className="absolute left-0 top-5 -translate-x-1/2 p-1.5 bg-background rounded-full border border-indigo-500/50 text-indigo-500 shadow-sm shadow-indigo-500/25">
              {achievement.icon}
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="font-semibold text-base">{achievement.title}</h3>
              <Badge variant="outline" className="ml-auto flex items-center gap-1 shrink-0">
                <Calendar className="h-3 w-3" />
                <span>{achievement.year}</span>
              </Badge>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {achievement.description}
            </p>

            <Badge variant="secondary" className="mt-2">
              {achievement.category}
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
