import { describe, expect, it, vi } from "vite-plus/test";
import { renderToString } from "react-dom/server";
import App from "./App";

vi.stubGlobal("localStorage", {
  getItem: () => null,
  setItem: () => {},
});

describe("App", () => {
  it("renders the hero with name and role", () => {
    const html = renderToString(<App />);

    expect(html).toContain("Ranjith Kumar M");
    expect(html).toContain("Dynamics 365");
  });

  it("renders every section", () => {
    const html = renderToString(<App />);

    for (const id of ["about", "experience", "skills", "credentials", "contact"]) {
      expect(html).toContain(`id="${id}"`);
      expect(html).toContain(`href="#${id}"`);
    }
  });

  it("offers contact and resume links without opening the terminal", () => {
    const html = renderToString(<App />);
    const intro = html.slice(html.indexOf('<section id="about"'), html.indexOf("</section>"));
    expect(intro).toContain('href="mailto:mailranjith7022@gmail.com"');
    expect(intro).toContain('href="/Ranjith-Kumar-Resume.pdf" target="_blank"');
    expect(intro).toContain("View resume");
    expect(intro).toContain('href="/Ranjith-Kumar-Resume.pdf" download');
    expect(intro).toContain('aria-label="Download resume"');
  });
});
