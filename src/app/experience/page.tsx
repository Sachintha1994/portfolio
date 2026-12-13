"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const experience = [
  {
    company: "PayMedia",
    location: "Colombo, Sri Lanka",
    position: "Software Engineer",
    period: "Aug 2024 - Present",
    projects: ["DhiraaguPay", "DhiraaguPay Merchant", "One App by Commercial Bank Maldives"],
    techStack: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    description: [
      {
        id: "paymedia-1",
        text: "Contributed to major production fintech projects, ensuring successful execution under high-stakes conditions.",
      },
      {
        id: "paymedia-2",
        text: "Developed scalable APIs for a cloud fintech platform, enhancing deployment efficiency and seamless integration.",
      },
      {
        id: "paymedia-3",
        text: "Worked with microservices architecture, improving system modularity and enhancing overall reliability.",
      },
      {
        id: "paymedia-4",
        text: "Collaborated on cloud infrastructure setup, ensured seamless API integration, and monitored system performance for high availability.",
      },
      {
        id: "paymedia-5",
        text: "Developed and optimized financial applications, ensuring security and scalability across fintech solutions.",
      },
    ],
  },
  {
    company: "Xeleris Inc.",
    location: "Remote",
    position: "Associate Software Engineer",
    period: "Apr 2023 - Aug 2024",
    projects: ["LoopNet"],
    techStack: ["Spring Boot", "Spring Data JPA", "Angular", "MySQL"],
    description: [
      {
        id: "xeleris-1",
        text: "Developed scalable APIs for a cloud platform, streamlining deployment and supporting increased transaction volumes.",
      },
      {
        id: "xeleris-2",
        text: "Implemented a microservices architecture, improving modularity, reducing maintenance complexity, and enhancing system reliability.",
      },
      {
        id: "xeleris-3",
        text: "Optimized database performance through caching and indexing, significantly improving query efficiency and reducing response times.",
      },
    ],
  },
  {
    company: "Institute of Java Software Engineering",
    location: "Sri Lanka",
    position: "Intern Full Stack Developer",
    period: "Jan 2023 - Aug 2023",
    projects: ["Blog Post Controller System", "Point of Sale System"],
    techStack: ["C#", "ASP.NET", "Dapper", "MS SQL", "HTML", "CSS", "Angular", "Java", "Spring Boot", "MySQL"],
    description: [
      {
        id: "ijse-1",
        text: "Developed high-traffic web applications using C#, ASP.NET, Java, Spring Boot, Angular, and SQL databases, enhancing user engagement and reliable performance.",
      },
      {
        id: "ijse-2",
        text: "Built a Blog Post Controller System and Point of Sale System, optimizing traffic flow and reducing load times.",
      },
      {
        id: "ijse-3",
        text: "Created RESTful APIs for third-party integration, streamlining processes, enhancing functionality, and improving user satisfaction.",
      },
      {
        id: "ijse-4",
        text: "Collaborated with cross-functional teams to deliver effective solutions, accelerating development cycles and enhancing delivery.",
      },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

export default function ExperiencePage() {
  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center mb-12 text-center"
      >
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-1">
          Experience
        </h1>
        <p className="mt-4 text-muted-foreground max-w-[700px]">
          My professional journey building scalable fintech, cloud, and full-stack software systems.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto"
      >
        {experience.map((exp, index) => (
          <motion.div
            key={exp.company + exp.position}
            variants={item}
            className="relative pl-8 pb-8 last:pb-0"
          >
            {index !== experience.length - 1 && (
              <div className="absolute left-[11px] top-8 h-full w-[2px] bg-gradient-to-b from-indigo-500/60 via-purple-500/40 to-cyan-500/20" />
            )}
            <div className="absolute left-0 top-2 h-6 w-6 rounded-full border-2 border-indigo-500 bg-background shadow-sm shadow-indigo-500/40" />

            <Card className="relative border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    {exp.company}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                    {exp.period}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="space-y-2">
                  <p className="font-semibold text-foreground">{exp.position}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </span>
                  </div>

                  {exp.projects.length > 0 && (
                    <div className="pt-1 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Key Projects: </span>
                      {exp.projects.join(", ")}
                    </div>
                  )}

                  <ul className="mt-4 space-y-2">
                    {exp.description.map((desc) => (
                      <li key={desc.id} className="text-sm text-muted-foreground flex items-start leading-relaxed">
                        <span className="mr-2.5 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" />
                        {desc.text}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-muted/80 px-2.5 py-0.5 text-xs font-medium text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
