import { useState } from "react";
import AboutComponent from "../about/About";

const FooterComponent = () => {
  const year = new Date().getFullYear();

  const [isAboutOpen, setIsAboutOpen] = useState(false);

  return (
    <>
      <footer className="footer w-full text-center h-16 flex items-center justify-center">
        <p className="font-mono text-gray-500 text-sm">
          {year}
          {" © "}
          <a
            href="https://modek4.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Modek4's website">
            Modek4
          </a>
          {" ▪ "}
          <a
            href="https://github.com/modek4"
            target="_blank"
            rel="noopener noreferrer"
            title="Modek4 on GitHub">
            GitHub
          </a>
          {" ▪ "}
          <a
            href="#"
            rel="noopener noreferrer"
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
