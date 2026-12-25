import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stack = ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle ORM", "VPS"];

const FeaturedProject = () => (
  <article className="depth-card glass-strong overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
    <div className="max-w-4xl">
      <span className="material-status-chip inline-flex min-h-8 items-center rounded-full px-3 text-[11px] font-bold uppercase tracking-[0.12em]">
        Live in production
      </span>
      <h3 className="mt-4 font-display text-3xl font-semibold leading-tight">
        Liquid Washes Laundry
      </h3>
      <p className="mt-1 font-medium text-primary">CRM &amp; Operations Platform</p>

      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
        A full-stack business system that brings order intake, production,
        billing, inventory, delivery, clients, reporting, and administration
        into one operational application.
      </p>

      <dl className="mt-7 grid gap-5 sm:grid-cols-3">
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">Company challenge</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Laundry work moves across several stages and teams, making status,
            client records, and billing difficult to manage in separate tools.
          </dd>
        </div>
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">How the app helps</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            One system connects each workflow, gives staff a shared view of
            work, and keeps operational records available to authorized users.
          </dd>
        </div>
        <div className="border-l-2 border-primary/25 pl-4">
          <dt className="font-semibold text-foreground">Business value</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Improves visibility across daily operations and reduces reliance on
            disconnected records. Measured savings are not claimed.
          </dd>
        </div>
      </dl>

      <div className="mt-7 flex flex-wrap gap-2">
        {stack.map((item) => (
          <Badge key={item} variant="secondary" className="border border-border/60 bg-background/70">
            {item}
          </Badge>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button asChild size="sm" className="premium-button">
          <a href="http://77.37.44.92/" target="_blank" rel="noopener noreferrer">
            Open live app <ExternalLink aria-hidden />
          </a>
        </Button>
        <Button asChild size="sm" variant="outline" className="premium-button">
          <a
            href="https://github.com/mclasstourism/Liquid-Washes-Laundry"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github aria-hidden /> GitHub
          </a>
        </Button>
      </div>
    </div>
  </article>
);

export default FeaturedProject;
