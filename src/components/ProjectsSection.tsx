
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Code2 } from "lucide-react";
import { Button } from "./ui/button";

interface Project {
  title: string;
  objective: string;
  techStack: string[];
  github: string;
}

interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  archived: boolean;
}

const featuredProjects: Project[] = [
  {
    title: "Swasthya AI - Intelligent Medical Chatbot",
    objective:
      "An AI-powered medical chatbot that provides preliminary health guidance, multilingual symptom analysis, nearby hospital recommendations, medicine checking, prescription PDF generation, and emergency SOS alerts.",
    techStack: [
      "Python",
      "Streamlit",
      "NLP",
      "Hugging Face Llama",
      "SQLite",
      "Twilio API",
    ],
    github: "https://github.com/at-vaishnavi/Swasthya-AI",
  },
  {
    title: "ResearchHub - AngularJS Project",
    objective:
      "A web-based project to view and manage research publications with plagiarism detection and AI content highlighting.",
    techStack: ["AngularJS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/at-vaishnavi/ResearchHub",
  },
  {
    title: "AutoNovaX",
    objective:
      "Frontend-only e-commerce website for automobile parts built with React.",
    techStack: ["React", "JavaScript", "CSS"],
    github: "https://github.com/at-vaishnavi/AutoNovaX",
  },
  {
    title: "CRUD Operations System",
    objective:
      "Demonstrate database operations and CRUD functionality with Python and SQLite.",
    techStack: ["Python", "SQLite"],
    github: "https://github.com/at-vaishnavi/crud-operations",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const [projects, setProjects] = useState<Project[]>(featuredProjects);

  useEffect(() => {
    const fetchGitHubProjects = async () => {
      try {
        const response = await fetch(
          "https://api.github.com/users/at-vaishnavi/repos?sort=updated&per_page=100"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch GitHub repositories");
        }

        const repositories: GitHubRepo[] = await response.json();

       const validRepositories = repositories.filter(
  (repo) =>
    !repo.fork &&
    !repo.archived &&
    !["at-vaishnavi", "vaishnavi-portfolio"].includes(
      repo.name.toLowerCase()
    )
);

        const featuredNames = new Set(
          featuredProjects.map((project) =>
            project.github.split("/").pop()?.toLowerCase()
          )
        );

        const featured = featuredProjects.map((project) => {
          const repo = validRepositories.find(
            (item) =>
              item.name.toLowerCase() ===
              project.github.split("/").pop()?.toLowerCase()
          );

          return repo
            ? { ...project, github: repo.html_url }
            : project;
        });

        const additionalProjects: Project[] = validRepositories
          .filter(
            (repo) => !featuredNames.has(repo.name.toLowerCase())
          )
          .map((repo) => ({
            title: repo.name.replace(/[-_]/g, " "),
            objective:
              repo.description ||
              "Explore this project and its implementation on GitHub.",
            techStack: repo.language ? [repo.language] : ["GitHub Project"],
            github: repo.html_url,
          }));

        setProjects([...featured, ...additionalProjects]);
      } catch (error) {
        console.error("GitHub project loading failed:", error);
        // Keep featured projects visible if GitHub is unavailable.
      }
    };

    fetchGitHubProjects();
  }, []);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-heading text-center"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.github}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              className="glass-panel-hover p-8 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>

              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.objective}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium bg-secondary/50 text-secondary-foreground rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Button variant="heroOutline" size="sm" asChild>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View on GitHub
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
