import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Globe, Mic, ReceiptText, Star } from "lucide-react";
import CscProjects from "./CscProjects";
import ConcordProject from "./ConcordProject";
import FeaturedProject from "./FeaturedProject";
import ImmersiveCard from "./ImmersiveCard";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import StaggerReveal from "./StaggerReveal";
import almullaHoldingLogo from "@/assets/almulla-holding-logo.webp";
import samaCebuLogo from "@/assets/sama-cebu-logo.webp";
import ImmersiveSection from "./ImmersiveSection";

const otherProjects = [
  {
    title: "Typing Center Billing",
    description:
      "A full-stack daily sales and billing application for a UAE typing center. It helps the company record bills, manage clients and services, track workers and branches, monitor sales, follow due customers, and export PDF/Excel reports.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM"],
    url: "https://github.com/mclasstourism/typing-center-billing",
    github: true,
    icon: <ReceiptText className="w-6 h-6" />,
    iconClass: "bg-google-blue/20 text-google-blue",
    stars: 0,
  },
  {
    title: "SAMA-CEBU Translator",
    description:
      "A cross-platform mobile translation app built with Flutter that translates between Sama and Cebuano languages. Supports Android, iOS, Web, Windows, macOS, and Linux platforms.",
    tech: ["Flutter", "Dart", "C++", "Swift", "Python"],
    url: "https://github.com/makoy419226/SAMA-CEBU",
    github: true,
    logo: samaCebuLogo,
    icon: <Globe className="w-6 h-6" />,
    iconClass: "bg-google-blue/20 text-google-blue",
    stars: 1,
  },
  {
    title: "RECORDER - Bisaya-Cenama",
    description:
      "A native Android application built with Kotlin for recording and processing Bisaya-Cenama language content. Features audio recording capabilities and language documentation tools.",
    tech: ["Kotlin", "Android", "Gradle"],
    url: "https://github.com/makoy419226/RECORDER",
    github: true,
    icon: <Mic className="w-6 h-6" strokeWidth={2.8} />,
    iconClass: "bg-gradient-to-b from-[#ff182d] to-[#d90e24] text-white",
    stars: 0,
  },
  {
    title: "AlMulla Holding Group Website",
    description:
      "A premium corporate website for AlMulla Holding Group, a diversified Dubai-based holding company. Built with React, TypeScript, and Tailwind CSS for a responsive, accessible experience, and deployed on GoDaddy hosting with a custom domain.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "GoDaddy"],
    url: "https://almullaholding.com",
    github: false,
    logo: almullaHoldingLogo,
    icon: <Globe className="w-6 h-6" />,
    iconClass: "bg-google-red/20 text-google-red",
    stars: 0,
  },
];

const Projects = () => {
  return (
    <ImmersiveSection id="projects" className="section-atmosphere relative py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <SectionHeading
          eyebrow="04 · Projects"
          title="Business systems built around real workflows."
          description="Survey reporting, partner registrations, project management, and daily billing—each designed to make a specific operational process easier to manage."
        />

        <Reveal variant="up">
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">CSC Systems</span>
            <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
          </div>
          <CscProjects />
        </Reveal>

        <Reveal variant="up" delay={0.08}>
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Concord ERP</span>
            <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
          </div>
          <ConcordProject />
        </Reveal>

        <Reveal variant="up" delay={0.08}>
          <div className="flex items-center gap-2 mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Liquid Washes</span>
            <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
          </div>
          <FeaturedProject />
        </Reveal>

        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary">Other Projects</span>
            <span className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
          </div>

          <StaggerReveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" childClassName="h-full" stagger={0.08}>
            {otherProjects.map((project) => (
              <ImmersiveCard
                key={project.title}
                intensity={3.5}
                perspective={1000}
                className="group depth-card shine-card relative glass rounded-3xl p-6 h-full overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-primary/15 via-transparent to-google-yellow/10" />
                <div className="relative space-y-4">
                  <div className="flex items-start gap-4">
                    {project.logo ? (
                      <div className="soft-icon-pop w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden bg-white/70 ring-1 ring-border/50 p-1">
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          width={256}
                          height={256}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    ) : (
                      <div className={`soft-icon-pop w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${project.iconClass}`}>
                        {project.icon}
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {project.title}
                      </h3>
                      {project.stars > 0 && (
                        <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-google-yellow">
                          <Star className="h-3.5 w-3.5 fill-current" aria-hidden />
                          {project.stars} star
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mobile-justify-text text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-white/5 text-foreground/80 border border-white/10 backdrop-blur"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="premium-button mt-2 gap-2 rounded-full glass border-border/60 group-hover:border-primary group-hover:text-primary transition-colors"
                  >
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      {project.github ? (
                        <Github className="w-4 h-4" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                      {project.github ? "View on GitHub" : "Visit Site"}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </Button>
                </div>
              </ImmersiveCard>
            ))}
          </StaggerReveal>
        </div>
      </div>
    </ImmersiveSection>
  );
};

export default Projects;
