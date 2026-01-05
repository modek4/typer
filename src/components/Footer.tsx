const FooterComponent = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer w-full text-center h-16 flex items-center justify-center">
      <p className="font-mono text-gray-500 text-sm">
        {year}
        {" © "}
        <a href="https://modek4.com" target="_blank" rel="noopener noreferrer">
          Modek4
        </a>{" "}
        <a href="https://github.com/modek4" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </p>
    </footer>
  );
};

export default FooterComponent;
