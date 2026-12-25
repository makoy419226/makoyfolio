import { ClipboardCheck, UserRoundCheck } from "lucide-react";
import ImmersiveCard from "./ImmersiveCard";
import Reveal from "./Reveal";

const cscProjects = [
  {
    title: "CSC Feed",
    purpose: "Survey reports",
    description:
      "A reporting application for project survey reports, evidence uploads, employee assignments, comments, and report history.",
    value:
      "Helps Concord Stars Contracting LLC keep survey reports organized, preserve evidence, and give authorized staff a clear record of project updates.",
    capabilities: ["Project report logs", "Evidence attachments", "Role-based access", "Search and export"],
    icon: ClipboardCheck,
  },
  {
    title: "CSC Accounting",
    purpose: "Partner registrations",
    description:
      "A partner portal for registration links, company profiles, submitted documents, review workflows, approvals, and partner records.",
    value:
      "Helps Concord Stars Contracting LLC standardize partner onboarding, separate submitted evidence from internal review, and retain a traceable registration history.",
    capabilities: ["Registration links", "Document submissions", "Role-based review", "Partner records"],
    icon: UserRoundCheck,
  },
] as const;

const CscProjects = () => (
  <div className="grid gap-5 md:grid-cols-2">
    {cscProjects.map((project, index) => {
      const Icon = project.icon;

      return (
        <Reveal key={project.title} variant="up" delay={index * 0.08}>
          <ImmersiveCard
            intensity={3.5}
            perspective={1000}
            className="depth-card shine-card glass-strong h-full rounded-[2rem] p-6 sm:p-8"
          >
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <div>
                <span className="material-status-chip inline-flex min-h-8 items-center rounded-full px-3 text-[11px] font-bold uppercase tracking-[0.12em]">
                  Internal business system
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight">
                  {project.title}
                </h3>
                <p className="mt-1 font-medium text-primary">{project.purpose}</p>
              </div>
            </div>

            <p className="mt-6 leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-5 border-l-2 border-primary/25 pl-4">
              <p className="text-sm font-semibold text-foreground">
                How it helps Concord Stars Contracting LLC
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {project.value}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-foreground/75"
                >
                  {capability}
                </span>
              ))}
            </div>
          </ImmersiveCard>
        </Reveal>
      );
    })}
  </div>
);

export default CscProjects;
