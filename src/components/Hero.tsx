import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Github,
  Mail,
  Phone,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import profilePhoto from "@/assets/profile-transparent.webp";
import ImmersiveSection from "./ImmersiveSection";

const contactLinks = [
  {
    icon: Phone,
    label: "+971 50 931 7400",
    href: "tel:+971509317400",
  },
  {
    icon: Mail,
    label: "idusma0010@gmail.com",
    href: "mailto:idusma0010@gmail.com",
  },
  {
    icon: Github,
    label: "@makoy419226",
    href: "https://github.com/makoy419226",
    external: true,
  },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <ImmersiveSection
      className="hero-section relative flex min-h-[min(100svh,42rem)] items-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:pt-32"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-6 sm:gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div className="max-w-3xl">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground"
          >
            Computer Engineer · Dubai, UAE
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.2, 0, 0, 1] }}
            className="material-overline hero-name mb-4 font-bold"
          >
            Mark Angelou Egam Idusma, CpE
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.16, ease: [0.2, 0, 0, 1] }}
            className="material-display max-w-3xl font-display font-semibold text-foreground"
          >
            If you have an idea, we can build it.
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.2, ease: [0.2, 0, 0, 1] }}
            className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            I&apos;m Mark, a Computer Engineer and web systems developer. I turn
            business ideas into practical applications, improve day-to-day
            workflows, and support the systems after deployment.
          </motion.p>

          <motion.ul
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-foreground/80"
            aria-label="Areas of focus"
          >
            {["Business applications", "Workflow automation", "IT operations"].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.24, ease: [0.2, 0, 0, 1] }}
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg" className="material-filled-button min-h-14 w-full rounded-full px-7 sm:w-auto">
              <a href="#contact">
                Discuss an opportunity
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="material-outlined-button min-h-14 rounded-full px-7">
              <a href="#projects">Read the case studies</a>
            </Button>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.32 }}
            className="mt-6 flex flex-wrap gap-x-6 gap-y-3"
          >
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="material-contact-link inline-flex min-h-11 items-center gap-2 rounded-full px-1 text-sm font-medium text-muted-foreground"
              >
                <link.icon className="h-4 w-4 text-primary" />
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.14, ease: [0.2, 0, 0, 1] }}
          className="relative order-first w-full max-w-[15rem] justify-self-start sm:max-w-[18rem] lg:order-none lg:max-w-[22rem] lg:justify-self-center"
        >
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary">
            <img
              src={profilePhoto}
              alt="Mark Angelou Egam Idusma"
              width={900}
              height={900}
              decoding="async"
              fetchPriority="high"
              className="h-full w-full object-cover object-[50%_42%]"
            />
          </div>
        </motion.div>
      </div>
    </ImmersiveSection>
  );
};

export default Hero;
