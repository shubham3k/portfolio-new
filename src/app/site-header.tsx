"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const resumeUrl = "https://drive.google.com/file/d/1kZCLOSbtTa63ecW8r6O_0M84srmIU_T8/view?usp=drive_link";
const navItems = [
  ["01", "About", "#about"],
  ["02", "Work", "#work"],
  ["03", "Experience", "#experience"],
  ["04", "Contact", "#contact"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a aria-label="Shubham Kushwaha home" className="brand" href="#home">sk<span>.</span></a>
      <nav className={menuOpen ? "open" : ""} aria-label="Main navigation">
        {navItems.map(([number, label, href]) => (
          <a href={href} key={label} onClick={() => setMenuOpen(false)}><i>{number}</i>{label}</a>
        ))}
        <a href={resumeUrl} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}><i>↗</i>Resume</a>
      </nav>
      <span className="availability">AVAILABLE FOR GOOD WORK</span>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={17} /> : <Menu size={17} />}
      </button>
    </header>
  );
}
