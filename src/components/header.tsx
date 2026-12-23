import { useEffect, useRef, useState } from "react";
import IconMenu2 from "@tabler/icons-react/icons/IconMenu2";
import IconMoon from "@tabler/icons-react/icons/IconMoon";
import IconSun from "@tabler/icons-react/icons/IconSun";
import IconTerminal from "@tabler/icons-react/icons/IconTerminal";
import IconX from "@tabler/icons-react/icons/IconX";
import { CommandPrompt } from "@/components/command-prompt";
import { useTheme } from "@/hooks/use-theme";
import { openTerminal, terminalId } from "@/lib/terminal";

const sections = ["About", "Experience", "Skills", "Credentials", "Contact"];

export function Header() {
  const [active, setActive] = useState("about");
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const { setTheme } = useTheme();

  useEffect(() => {
    const targets = [...sections]
      .reverse()
      .map((name) => document.getElementById(name.toLowerCase()));
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.find((el) => el && el.getBoundingClientRect().top <= 112);
      // On tall displays the last two links can land at the same scroll position.
      const last =
        window.location.hash === "#credentials" &&
        (document.getElementById("credentials")?.getBoundingClientRect().top ?? 0) > 0
          ? "credentials"
          : "contact";
      setActive(bottom ? last : (current?.id ?? "about"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header
      onKeyDown={(event) => {
        if (expanded && event.key === "Escape") {
          setExpanded(false);
          menu.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="#home"
          className="logo"
          aria-label="Ranjith Kumar M, home"
          onClick={() => setExpanded(false)}
        >
          <svg viewBox="0 0 19 7" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M0 0h5v1h1v3H5v1h1v2H4V5H2v2H0zm2 1.5v2h2v-2z" />
            <path d="M7 0h2v3h1V2h1V0h2v2h-1v1h-1v1h1v1h1v2h-2V5h-1V4H9v3H7z" />
            <path fill="var(--primary)" d="M14 5.5h5V7h-5z" />
          </svg>
        </a>
        <button
          className="icon-button mobile-menu"
          ref={menu}
          aria-label={expanded ? "Close navigation" : "Open navigation"}
          aria-expanded={expanded}
          aria-controls="sections"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <IconX /> : <IconMenu2 />}
        </button>
        <nav id="sections" className={expanded ? "expanded" : ""} aria-label="Sections">
          {sections.map((name) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              aria-current={active === name.toLowerCase() ? "location" : undefined}
              onClick={() => setExpanded(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="terminal-button"
            onClick={() => {
              setExpanded(false);
              openTerminal();
            }}
            aria-haspopup="dialog"
          >
            <IconTerminal size={19} stroke={2.4} />
            Terminal
          </button>
          <button
            className="icon-button mode"
            aria-label="Toggle light and dark theme"
            onClick={() =>
              setTheme(document.documentElement.classList.contains("dark") ? "light" : "dark")
            }
          >
            <IconMoon className="moon" size={22} />
            <IconSun className="sun" size={22} />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        id={terminalId}
        aria-labelledby="terminal-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="terminal-title">
            <span id="terminal-title">ranjith@site ~</span>
            <button
              className="icon-button"
              aria-label="Close terminal"
              onClick={() => dialog.current?.close()}
            >
              <IconX size={20} />
            </button>
          </div>
          <CommandPrompt onClose={() => dialog.current?.close()} />
        </div>
      </dialog>
    </header>
  );
}
