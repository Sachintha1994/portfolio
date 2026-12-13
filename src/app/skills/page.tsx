"use client";

import { motion } from "framer-motion";
import { Code2, Globe, Database, Terminal, Cloud, Workflow } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const skills = {
  programmingLanguages: {
    icon: <Code2 className="h-5 w-5" />,
    title: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "C#"],
  },
  frameworks: {
    icon: <Terminal className="h-5 w-5" />,
    title: "Frameworks & Libraries",
    items: ["Spring Boot", "Spring Data JPA", "React", "Node.js", "Angular", "ASP.NET", "Dapper"],
  },
  databases: {
    icon: <Database className="h-5 w-5" />,
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "SQL Server"],
  },
  cloud: {
    icon: <Cloud className="h-5 w-5" />,
    title: "Cloud & DevOps",
    items: ["AWS", "Azure", "Oracle Cloud (OCI)", "Docker", "Kubernetes", "Linux", "GitHub"],
  },
  methodologies: {
    icon: <Workflow className="h-5 w-5" />,
    title: "Architecture & Methodologies",
    items: ["Microservices", "RESTful APIs", "Agile Methodology", "System Architecture", "Code Optimization"],
  },
  languages: {
    icon: <Globe className="h-5 w-5" />,
    title: "Languages",
    items: ["Sinhala (Native)", "English (Professional)"],
  },
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const skillItem = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
    },
  },
};

export default function SkillsPage() {
  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center mb-12 text-center"
      >
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-1">
          Skills &amp; Expertise
        </h1>
        <p className="mt-4 text-muted-foreground max-w-[700px]">
          A comprehensive overview of my technical stack, cloud platforms, and engineering proficiencies.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2"
      >
        {Object.entries(skills).map(([key, category], index) => (
          <motion.div
            key={key}
            variants={item}
            transition={{ delay: index * 0.08 }}
          >
            <Card className="group h-full border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-primary">{category.icon}</span>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="flex flex-wrap gap-2"
                  variants={container}
                  initial="hidden"
                  animate="show"
                >
                  {category.items.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      variants={skillItem}
                      whileHover={{
                        scale: 1.08,
                        transition: { type: "spring", stiffness: 300 },
                      }}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-default text-sm font-medium"
                      transition={{ delay: skillIndex * 0.04 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
