"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, FileText, Sparkles } from "lucide-react";

const socialLinks = [
  {
    href: "https://github.com/Sachintha1994",
    label: "GitHub",
    icon: Github,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/thilina-weerasinghe/",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: "mailto:thilina.sachintha17@gmail.com",
    label: "Email",
    icon: Mail,
    external: false,
  },
];

export function Hero() {
  return (
    <div className="container relative flex flex-col items-center justify-center gap-6 py-20 md:py-32">
      {/* Profile Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative"
      >
        <div className="rounded-full p-[3px] bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 shadow-lg shadow-indigo-500/25">
          <div className="relative h-28 w-28 md:h-32 md:w-32 overflow-hidden rounded-full bg-background">
            <Image
              src="/profile.jpg"
              alt="Thilina Weerasinghe"
              fill
              priority
              sizes="(max-width: 768px) 112px, 128px"
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>

      {/* Status badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-600 shadow-sm backdrop-blur-md dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        <span>Software Engineer · Cloud &amp; Full-Stack</span>
        <Sparkles className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col items-center justify-center space-y-4 text-center mb-2"
      >
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent p-2">
          Thilina Weerasinghe
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-[700px] text-muted-foreground md:text-xl leading-relaxed"
        >
          Software Engineer specializing in{" "}
          <span className="font-medium text-foreground">Java, Spring Boot</span>, and{" "}
          <span className="font-medium text-foreground">cloud-native applications</span>.
          Building scalable backend systems and modern full-stack solutions.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-4 justify-center"
      >
        <Link href="/projects">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              size="lg"
              className="group relative overflow-hidden border-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/35"
            >
              View Projects
              <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Button>
          </motion.div>
        </Link>
        <Link href="/contact">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              variant="outline"
              size="lg"
              className="border-indigo-500/30 bg-background/60 backdrop-blur-md transition-all hover:border-purple-500/60 hover:bg-indigo-500/10"
            >
              Get in Touch
            </Button>
          </motion.div>
        </Link>
        <Link href="/cv.pdf" target="_blank" rel="noopener noreferrer">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 border-cyan-500/30 bg-background/60 backdrop-blur-md transition-all hover:border-cyan-500/60 hover:bg-cyan-500/10"
            >
              <FileText className="h-4 w-4 text-cyan-500" />
              View CV
            </Button>
          </motion.div>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex gap-3 mt-6"
      >
        {socialLinks.map((social) => {
          const Icon = social.icon;
          return (
            <motion.div
              key={social.label}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-border/60 bg-background/60 backdrop-blur-md transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-500"
                >
                  <Icon className="h-5 w-5" />
                  <span className="sr-only">{social.label}</span>
                </Button>
              </Link>
            </motion.div>
          );
        })}
        <motion.div whileHover={{ y: -4, scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <a href="/cv.pdf" download="Thilina_Weerasinghe_CV.pdf">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full border border-border/60 bg-background/60 backdrop-blur-md transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-500"
            >
              <FileText className="h-5 w-5" />
              <span className="sr-only">CV</span>
            </Button>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
