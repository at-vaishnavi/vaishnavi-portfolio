
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code,
  Globe,
  Database,
  Wrench,
  Network,
  Award,
  BarChart3,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: Globe,
    skills: ["HTML5", "CSS3", "React.js", "AngularJS"],
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: ["SQL", "SQLite"],
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    skills: ["Microsoft Excel", "Pivot Tables", "Power BI"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["GitHub", "VS Code", "Netlify", "Canva", "Docker (Basics)"],
  },
  {
    title: "Computer Science Fundamentals",
    icon: Network,
    skills: [
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

const certifications = [
  {
    name: "Python 101 for Data Science",
    issuer: "IBM Cognitive Class",
  },
  {
    name: "Data Science & Analytics",
    issuer: "HP LIFE",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
  },
  {
    name: "Introduction to MongoDB",
    issuer: "MongoDB Learning Path",
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });

  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-heading text-center"
        >
          Skills & Technologies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Technologies and tools I work with across software
          development, frontend engineering, databases, and data analytics.
        </motion.p>

        {/* Skills Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.1,
              }}
              className="glass-panel-hover p-6 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 rounded-xl bg-primary/20 group-hover:bg-primary/30 transition-colors">
                  <category.icon className="h-5 w-5 text-primary" />
                </div>

                <h3 className="font-semibold text-base">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm bg-secondary/50 text-foreground rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Award className="h-6 w-6 text-primary" />
            <h3 className="text-2xl font-semibold">
              Certifications
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.6 + index * 0.1,
                }}
                className="glass-panel p-5 text-center hover:border-primary/40 transition-colors"
              >
                <div className="p-3 rounded-xl bg-primary/10 w-fit mx-auto mb-4">
                  <Award className="h-5 w-5 text-primary" />
                </div>

                <h4 className="font-medium mb-2">
                  {cert.name}
                </h4>

                <p className="text-sm text-muted-foreground">
                  {cert.issuer}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
