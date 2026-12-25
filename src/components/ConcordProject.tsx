import { CheckCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ConcordProject = () => (
  <article className="depth-card glass-strong overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
    <div className="max-w-4xl">
      <span className="material-status-chip inline-flex min-h-8 items-center rounded-full px-3 text-[11px] font-bold uppercase tracking-[0.12em]">
        Internal ERP system
      </span>
      <h3 className="mt-4 font-display text-3xl font-semibold leading-tight">
        Concord ERP
      </h3>
      <p className="mt-1 font-medium text-primary">
        Project management application · Concord Stars Contracting LLC
      </p>

      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
        A full-stack operations platform that connects project work,
        department tasks, documents, approvals, notifications, and operational
        records in one shared application.
      </p>

      <dl className="mt-7 grid gap-5 sm:grid-cols-3">
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">Company challenge</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Contracting work spans departments, authority submissions,
            documents, approvals, tasks, and follow-ups.
          </dd>
        </div>
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">How the app helps</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            It organizes project context, task ownership, department records,
            files, approvals, and status updates in a common system.
          </dd>
        </div>
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">Business value</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Teams can coordinate work, find records, and understand ownership
            instead of relying only on disconnected messages and spreadsheets.
          </dd>
        </div>
      </dl>

      <div className="mt-7 flex flex-wrap gap-2">
        {["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM"].map((item) => (
          <Badge key={item} variant="secondary" className="border border-border/60 bg-background/70">
            {item}
          </Badge>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
        <CheckCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        Working operational modules are presented as implemented. Other
        department workflows remain development placeholders.
      </div>
    </div>
  </article>
);

export default ConcordProject;
