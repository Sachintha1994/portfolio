"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const featured = [
  {
    title: "PerfMon",
    subtitle: "Windows Desktop App · Open Source",
    description:
      "Live performance monitor & benchmark for Windows with real-time CPU, memory, disk, network, battery, and temperature dashboards, hardware health & local AI diagnostics via Ollama.",
    image: "/perfmon.png",
    tags: ["Python", "JavaScript", "Windows", "Ollama AI"],
    github: "https://github.com/Sachintha1994/perfmon",
    download: "https://github.com/Sachintha1994/perfmon/releases/latest",
  },
  {
    title: "DhiraaguPay & Merchant",
    subtitle: "Enterprise FinTech · Microservices",
    description:
      "Mobile payment & merchant platform for Maldives' leading telecom operator, built with Java, Spring Boot & Spring Data JPA microservices, PostgreSQL, Docker, and Kubernetes on AWS.",
    image: "/dhiraagupay.png",
    tags: ["Java", "Spring Boot", "PostgreSQL", "AWS", "Kubernetes"],
  },
  {
    title: "One App (CBM)",
    subtitle: "Mobile Banking · Commercial Bank Maldives",
    description:
      "One-stop mobile banking and financial services platform for Commercial Bank of Maldives, powered by scalable Spring Boot backend APIs and cloud-native microservices.",
    image: "/oneapp.png",
    tags: ["Java", "Spring Boot", "Microservices", "Docker", "AWS"],
  },
];

const coreStack = [
  "Java",
  "Spring Boot",
  "Python",
  "TypeScript",
  "React",
  "Angular",
  "C# / .NET",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
];

export function FeaturedProjects() {
  return (
    <section className="container pb-24 space-y-20">
      {/* Core Tech Stack Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Core Technologies
        </p>
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl">
          {coreStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border/60 bg-card/60 px-3.5 py-1 text-xs font-medium text-foreground/85 backdrop-blur-md transition-colors hover:border-indigo-500/50 hover:text-indigo-500 dark:hover:text-indigo-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Featured Projects Grid */}
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center gap-2"
        >
          <h2 className="animate-gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
            Featured Work
          </h2>
          <p className="text-muted-foreground max-w-[620px]">
            A few highlights from my recent open-source and production engineering work.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <Card className="group h-full flex flex-col overflow-hidden border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-medium text-indigo-500 dark:text-indigo-400 mb-1">
                    {project.subtitle}
                  </span>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted/80 px-2.5 py-0.5 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {(project.github || project.download) && (
                    <div className="flex gap-2 pt-2">
                      {project.github && (
                        <Link href={project.github} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="sm">
                            <Github className="mr-1.5 h-3.5 w-3.5" />
                            GitHub
                          </Button>
                        </Link>
                      )}
                      {project.download && (
                        <Link href={project.download} target="_blank" rel="noopener noreferrer">
                          <Button
                            size="sm"
                            className="border-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white"
                          >
                            <Download className="mr-1.5 h-3.5 w-3.5" />
                            Download
                          </Button>
                        </Link>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Link href="/projects">
            <Button
              variant="outline"
              size="lg"
              className="group border-indigo-500/30 bg-background/60 backdrop-blur-md hover:border-purple-500/60 hover:bg-indigo-500/10"
            >
              Explore All Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
