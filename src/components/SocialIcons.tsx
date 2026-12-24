import { MouseEvent, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TbNotes } from "react-icons/tb";
import "./styles/SocialIcons.css";
import HoverLinks from "./HoverLinks";
import { SOCIALS } from "../data/contact";
import { useLoading } from "../context/LoadingProvider";

gsap.registerPlugin(useGSAP);

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SocialIcons = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const indicatorShown = useRef(false);
  const [active, setActive] = useState<number | null>(null);
  const { isLoading } = useLoading();

  // Entrance: the line grows, then the icons pop in one by one.
  useGSAP(
    () => {
      if (isLoading) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ delay: 0.8 })
          .from(".social-line", {
            scaleY: 0,
            transformOrigin: "bottom",
            duration: 0.8,
            ease: "power3.out",
          })
          .from(
            ".social-item",
            {
              x: -40,
              autoAlpha: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: "back.out(1.7)",
            },
            "-=0.4"
          );
      });
    },
    { scope: railRef, dependencies: [isLoading] }
  );

  const { contextSafe } = useGSAP(
    () => {
      gsap.set(indicatorRef.current, { scale: 0.3, autoAlpha: 0 });
    },
    { scope: railRef }
  );

  // A glowing bubble slides (and stretches) to the hovered icon.
  const onItemEnter = contextSafe((index: number, item: HTMLElement) => {
    setActive(index);
    const indicator = indicatorRef.current!;
    const pos = { x: item.offsetLeft, y: item.offsetTop };

    if (!indicatorShown.current || prefersReducedMotion()) {
      indicatorShown.current = true;
      gsap.set(indicator, pos);
      gsap.to(indicator, {
        scale: 1,
        autoAlpha: 1,
        duration: 0.35,
        ease: "back.out(2)",
        overwrite: "auto",
      });
      return;
    }

    gsap.to(indicator, { ...pos, duration: 0.45, ease: "power3.out" });
    gsap.fromTo(
      indicator,
      { scaleX: 0.85, scaleY: 1.3 },
      { scaleX: 1, scaleY: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" }
    );
  });

  const onRailLeave = contextSafe(() => {
    setActive(null);
    indicatorShown.current = false;
    gsap.to(indicatorRef.current, {
      scale: 0.3,
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.in",
      overwrite: "auto",
    });
    gsap.to(".social-item a", {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
    });
  });

  // Each icon is pulled slightly toward the mouse.
  const onItemMove = contextSafe((e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const item = e.currentTarget;
    const rect = item.getBoundingClientRect();
    gsap.to(item.querySelector("a"), {
      x: (e.clientX - rect.left - rect.width / 2) * 0.35,
      y: (e.clientY - rect.top - rect.height / 2) * 0.35,
      duration: 0.3,
      ease: "power3.out",
      overwrite: "auto",
    });
  });

  const onItemLeave = contextSafe((e: MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget.querySelector("a"), {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  });

  return (
    <div className="icons-section">
      <div
        className={`social-icons${active !== null ? " is-hovering" : ""}`}
        data-cursor="disable"
        id="social"
        ref={railRef}
        onMouseLeave={onRailLeave}
      >
        <span className="social-line" aria-hidden="true" />
        <span className="social-indicator" ref={indicatorRef} />
        {SOCIALS.map(({ name, url, icon: Icon }, index) => (
          <div
            key={name}
            className={`social-item${active === index ? " is-active" : ""}`}
            onMouseEnter={(e) => onItemEnter(index, e.currentTarget)}
            onMouseMove={onItemMove}
            onMouseLeave={onItemLeave}
          >
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
            >
              <Icon />
            </a>
            <span className="social-label" aria-hidden="true">
              {name}
            </span>
          </div>
        ))}
      </div>
      <a
        className="resume-button"
        href="https://drive.google.com/file/d/1C0_quF-E2YGyNLEUwvA-wkirVV_VujoB/view?usp=sharing"
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
