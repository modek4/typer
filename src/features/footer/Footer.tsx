import { useState } from "react";
import AboutComponent from "../about/About";

const FooterComponent = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <>
      <footer className="footer w-full text-center h-16 flex items-center justify-center">
        <p className="font-mono text-(--highlight-color) text-sm">
          {new Date().getFullYear()}
          {" © "}
          <a
            href="https://modek4.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-(--pending-color) transition-colors duration-200"
            title="Modek4's website">
            Modek4
          </a>
          {" ▪ "}
          <a
            href="https://github.com/modek4"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-(--pending-color) transition-colors duration-200"
            title="Modek4 on GitHub">
            GitHub
          </a>
          {" ▪ "}
          <a
            href="#"
            rel="noopener noreferrer"
            className="hover:text-(--pending-color) transition-colors duration-200"
            onClick={() => setIsAboutOpen(true)}
            title="About Typer">
            About
          </a>
        </p>
      </footer>

      {isAboutOpen && <AboutComponent onClose={() => setIsAboutOpen(false)} />}
    </>
  );
};

export default FooterComponent;
