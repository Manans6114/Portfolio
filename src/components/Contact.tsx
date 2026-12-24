import { Fragment, MouseEvent, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { IconType } from "react-icons";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  MdArrowOutward,
  MdArrowUpward,
  MdCheck,
  MdContentCopy,
  MdCopyright,
} from "react-icons/md";
import "./styles/Contact.css";
import { EMAIL, GMAIL_COMPOSE_URL, SOCIALS } from "../data/contact";

gsap.registerPlugin(useGSAP);

const SOCIAL_ICONS: Record<(typeof SOCIALS)[number]["name"], IconType> = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  "Twitter / X": FaXTwitter,
  Instagram: FaInstagram,
};

const MARQUEE_WORDS = ["Let's connect", "Say hello", "Let's work together"];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  }
};

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const copiedTimer = useRef<number>();
  const [copied, setCopied] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
        });

        tl.from(".contact-line > span", {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
        }).from(
          ".contact-reveal",
          { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.07 },
          0.25
        );

        // IntersectionObserver instead of ScrollTrigger: the lazy-loaded
        // sections above shift this one down after first layout.
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) tl.play();
            else if (entry.boundingClientRect.top > 0) tl.reverse();
          },
          { threshold: 0.15 }
        );
        observer.observe(
          sectionRef.current!.querySelector(".contact-container")!
        );

        return () => observer.disconnect();
      });
    },
    { scope: sectionRef }
  );

  useEffect(() => () => window.clearTimeout(copiedTimer.current), []);

  const onSectionMove = (e: MouseEvent<HTMLElement>) => {
    const section = sectionRef.current!;
    const rect = section.getBoundingClientRect();
    section.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    section.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const onCtaMove = contextSafe((e: MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion()) return;
    const cta = ctaRef.current!;
    const rect = cta.getBoundingClientRect();
    gsap.to(cta, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.3,
      y: (e.clientY - rect.top - rect.height / 2) * 0.4,
      duration: 0.4,
      ease: "power3.out",
    });
  });

  const onCtaLeave = contextSafe(() => {
    gsap.to(ctaRef.current, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "elastic.out(1, 0.4)",
    });
  });

  const copyEmail = async () => {
    if (!(await copyToClipboard(EMAIL))) return;
    setCopied(true);
    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
      onMouseMove={onSectionMove}
    >
      <div className="contact-marquee" aria-hidden="true">
        <div className="contact-marquee-track">
          {[0, 1].map((group) => (
            <div className="contact-marquee-group" key={group}>
              {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, i) => (
                <Fragment key={i}>
                  <span
                    className={`contact-marquee-word${
                      i % 2 ? " is-outline" : ""
                    }`}
                  >
                    {word}
                  </span>
                  <span className="contact-marquee-star">✦</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="contact-container section-container">
        <div className="contact-main">
          <div className="contact-intro">
            <span className="contact-badge contact-reveal">
              <span className="contact-pulse" />
              Open to new opportunities
            </span>

            <h3 className="contact-heading">
              <span className="contact-line">
                <span>Have an idea in mind?</span>
              </span>
              <span className="contact-line">
                <span>
                  Let's build it{" "}
                  <span className="contact-accent">together.</span>
                </span>
              </span>
            </h3>

            <p className="contact-text contact-reveal">
              Whether it's a full-time role, a freelance project or simply a
              friendly hello, my inbox is always open. Drop me a message and
              I'll get back to you as soon as I can.
            </p>

            <div className="contact-actions contact-reveal">
              <a
                ref={ctaRef}
                className="contact-cta"
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                onMouseMove={onCtaMove}
                onMouseLeave={onCtaLeave}
              >
                <span>Say hello</span>
                <MdArrowOutward />
              </a>
              <button
                type="button"
                className={`contact-copy${copied ? " is-copied" : ""}`}
                onClick={copyEmail}
                data-cursor="disable"
                aria-live="polite"
              >
                {copied ? <MdCheck /> : <MdContentCopy />}
                <span>{copied ? "Email copied!" : EMAIL}</span>
              </button>
            </div>
          </div>

          <div className="contact-side">
            <h4 className="contact-label contact-reveal">Find me online</h4>
            <div className="contact-social-list">
              {SOCIALS.map(({ name, handle, url }) => {
                const Icon = SOCIAL_ICONS[name];
                return (
                  <a
                    key={name}
                    className="contact-social-card contact-reveal"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="disable"
                  >
                    <span className="contact-social-icon">
                      <Icon />
                    </span>
                    <span className="contact-social-text">
                      <span className="contact-social-name">{name}</span>
                      <span className="contact-social-handle">{handle}</span>
                    </span>
                    <MdArrowOutward className="contact-social-arrow" />
                  </a>
                );
              })}
            </div>

            <div className="contact-education contact-reveal">
              <h4 className="contact-label">Education</h4>
              <p>B.E. in Computer Science Engineering</p>
            </div>
          </div>
        </div>

        <footer className="contact-footer contact-reveal">
          <p>
            Designed &amp; Developed by <span>Manan Sharma</span>
          </p>
          <p className="contact-copyright">
            <MdCopyright /> {new Date().getFullYear()}
          </p>
          <button
            type="button"
            className="contact-top"
            onClick={scrollToTop}
            data-cursor="disable"
          >
            Back to top <MdArrowUpward />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
