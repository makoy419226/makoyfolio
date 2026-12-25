import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  UserRound,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "#top", icon: Home },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Skills", href: "#skills", icon: Wrench },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderKanban },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Contact", href: "#contact", icon: Mail },
];

const Navbar = () => {
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#top");
  const activeLockUntil = useRef(0);
  const activeLinkRef = useRef<HTMLAnchorElement | null>(null);
  const navScrollRef = useRef<HTMLDivElement | null>(null);

  const holdActive = (hash: string) => {
    activeLockUntil.current = performance.now() + 2200;
    setActive(hash);
  };

  useEffect(() => {
    let frameId = 0;
    const update = () => {
      frameId = 0;
      const next = window.scrollY > 24;
      setScrolled((current) => current === next ? current : next);
    };
    const onScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const centerActiveLink = () => {
      const container = navScrollRef.current;
      const activeLink = activeLinkRef.current;
      if (!container || !activeLink) return;

      const containerRect = container.getBoundingClientRect();
      const activeLinkRect = activeLink.getBoundingClientRect();

      if (window.innerWidth >= 1024) {
        const activeTop = activeLinkRect.top - containerRect.top + container.scrollTop;
        const safeTop = Math.max(
          0,
          Math.min(container.scrollHeight - container.clientHeight, activeTop - (container.clientHeight - activeLinkRect.height) / 2)
        );
        container.scrollTo({ top: safeTop, behavior: "auto" });
        return;
      }

      const centeredLeft = container.scrollLeft
        + activeLinkRect.left
        - containerRect.left
        - (container.clientWidth - activeLinkRect.width) / 2;
      const safeLeft = Math.max(0, Math.min(container.scrollWidth - container.clientWidth, centeredLeft));

      if (Math.abs(container.scrollLeft - safeLeft) < 1) return;
      container.scrollTo({ left: safeLeft, behavior: "auto" });
    };

    const frameId = requestAnimationFrame(centerActiveLink);
    window.addEventListener("resize", centerActiveLink);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", centerActiveLink);
    };
  }, [active]);

  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;

    let rafId = 0;
    let sectionPositions: Array<{ id: string; top: number }> = [];

    const updateActive = () => {
      rafId = 0;
      if (performance.now() < activeLockUntil.current) return;

      if (window.scrollY < 160) {
        setActive("#top");
        return;
      }

      const marker = window.scrollY + 140;
      const current = sectionPositions.reduce((match, section) => {
        return section.top <= marker ? `#${section.id}` : match;
      }, "#top");
      setActive(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateActive);
    };

    const measureSections = () => {
      sectionPositions = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top + window.scrollY,
      }));
      scheduleUpdate();
    };

    const layoutObserver = new ResizeObserver(measureSections);
    sections.forEach((section) => layoutObserver.observe(section));

    measureSections();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measureSections);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      layoutObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measureSections);
    };
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 lg:inset-y-0 lg:left-3 lg:right-auto lg:flex lg:w-[4.25rem] lg:items-center lg:px-0 lg:py-3"
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "material-app-bar material-sidebar mx-auto flex flex-nowrap items-center gap-2 px-3 py-2 transition-all duration-300 lg:flex-col lg:gap-1 lg:px-1.5",
          scrolled
            ? "material-app-bar--raised material-app-bar--scrolled"
            : "material-app-bar--resting"
        )}
      >
        <div ref={navScrollRef} className="material-nav-scroll min-w-0 flex-1">
          <ul className="flex w-max min-w-full items-center justify-center gap-2 lg:w-full lg:flex-col lg:gap-1">
            {links.map((l) => {
              const isActive = active === l.href;
              return (
                <li key={l.href} className="relative lg:w-full">
                  <a
                    ref={isActive ? activeLinkRef : undefined}
                    href={l.href}
                    onClick={() => holdActive(l.href)}
                    className={cn(
                      "material-nav-link relative inline-flex min-h-12 items-center whitespace-nowrap rounded-2xl px-3 text-sm font-medium lg:min-h-11 lg:w-full lg:justify-center lg:px-1 lg:py-2",
                      isActive ? "material-nav-link--active" : "text-muted-foreground"
                    )}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <l.icon className="h-4 w-4" aria-hidden />
                    <span className="sidebar-link-label">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

      </nav>
    </motion.header>
  );
};

export default Navbar;
