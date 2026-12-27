import type { AnchorHTMLAttributes, MouseEvent } from "react";

interface SectionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** id of a section on the home page */
  section: string;
}

// A real link to a home page section. Scrolls smoothly when the section is on
// the current page, and otherwise opens the home page at that section.
const SectionLink = ({ section, onClick, ...props }: SectionLinkProps) => {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    const element = document.getElementById(section);
    if (element) {
      event.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return <a href={`/#${section}`} onClick={handleClick} {...props} />;
};

export default SectionLink;
