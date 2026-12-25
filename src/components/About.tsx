import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import ImmersiveCard from "./ImmersiveCard";
import Reveal from "./Reveal";
import ImmersiveSection from "./ImmersiveSection";

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <ImmersiveSection id="about" className="section-atmosphere relative py-24 px-4">
    <div className="max-w-6xl mx-auto space-y-8 md:space-y-12">
      <SectionHeading
        eyebrow="01 · About"
        title="How I help a business."
        description="I combine Computer Engineering, software development, and IT support to turn operational problems into practical digital solutions."
      />

      <Reveal variant="up">
        <motion.div
          whileHover={reduceMotion ? undefined : { y: -4, scale: 1.01 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="group depth-card shine-card relative glass-strong clean-panel rounded-3xl p-8 md:p-12 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[hsl(173_58%_39%/0.14)] blur-3xl" />
          <div className="absolute -top-10 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-[hsl(38_92%_50%/0.08)] blur-2xl" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <h3 className="relative font-display text-xl md:text-2xl font-semibold mb-4 text-center">
            From an operational problem to a working solution
          </h3>
          <p className="professional-summary mobile-justify-text relative text-muted-foreground leading-relaxed text-lg max-w-3xl mx-auto">
            I help businesses replace disconnected spreadsheets, manual follow-ups,
            and repetitive admin work with clear digital workflows. I can understand
            the process, build the application, connect the relevant records, and
            support the system after it is deployed.
          </p>

          <div className="relative mt-8 grid gap-4 text-left sm:grid-cols-3">
            {[
              {
                title: "Understand the workflow",
                text: "Map how work currently moves between people, departments, documents, and approvals.",
              },
              {
                title: "Build the practical system",
                text: "Create business applications for reporting, registrations, project coordination, billing, and daily operations.",
              },
              {
                title: "Keep it working",
                text: "Support deployments, troubleshoot IT issues, improve features, and help staff use the system reliably.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border/60 bg-background/55 p-5"
              >
                <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  0{index + 1}
                </span>
                <h4 className="mt-3 font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="relative mt-8 max-w-3xl mx-auto text-center text-sm leading-relaxed text-muted-foreground">
            My value is not only writing code. It is understanding the business
            process, choosing a practical solution, and helping the team operate
            it with fewer manual steps and clearer records.
          </p>
        </motion.div>
      </Reveal>

    </div>
    </ImmersiveSection>
  );
};

export default About;
