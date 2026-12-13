"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const education = [
  {
    school: "University of Peradeniya",
    faculty: "Faculty of Engineering",
    location: "Peradeniya, Sri Lanka",
    degree: "Bachelor of Science in Engineering",
    period: "2016 - 2021",
    highlight: "Associate Member, Institute of Engineers Sri Lanka (IESL)",
    description:
      "Completed an accredited B.Sc. in Engineering degree, developing strong analytical, systems design, and problem-solving foundations through rigorous academic training.",
  },
  {
    school: "Rajapaksa Central College",
    faculty: "Physical Science Stream",
    location: "Weeraketiya, Sri Lanka",
    degree: "G.C.E. Advanced Level Examination",
    period: "2015",
    highlight: "Gained 2A and 1B passes",
    description:
      "Completed Advanced Level studies with top results in mathematics and physical sciences, qualifying for the Faculty of Engineering at the University of Peradeniya.",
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

export default function EducationPage() {
  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center justify-center mb-12 text-center"
      >
        <h1 className="animate-gradient-text text-4xl font-extrabold tracking-tighter sm:text-5xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent pb-1">
          Education
        </h1>
        <p className="mt-4 text-muted-foreground max-w-[700px]">
          My academic journey and engineering qualifications.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-3xl mx-auto"
      >
        {education.map((edu, index) => (
          <motion.div
            key={edu.school}
            variants={item}
            className="relative pl-8 pb-8 last:pb-0"
          >
            {index !== education.length - 1 && (
              <div className="absolute left-[11px] top-8 h-full w-[2px] bg-gradient-to-b from-indigo-500/60 via-purple-500/40 to-cyan-500/20" />
            )}
            <div className="absolute left-0 top-2 h-6 w-6 rounded-full border-2 border-indigo-500 bg-background shadow-sm shadow-indigo-500/40" />

            <Card className="relative border-border/60 bg-card/70 backdrop-blur-md transition-all duration-300 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
              <CardHeader>
                <CardTitle className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    {edu.school}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
                    {edu.period}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="space-y-2">
                  <p className="font-semibold text-foreground">{edu.degree}</p>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                    {edu.faculty}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {edu.location}
                    </span>
                  </div>
                  {edu.highlight && (
                    <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-1">
                      <Award className="h-3.5 w-3.5" />
                      {edu.highlight}
                    </div>
                  )}
                  <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                    {edu.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
