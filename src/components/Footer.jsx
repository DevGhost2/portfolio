function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-6 text-center text-sm">
      <p>
        © {new Date().getFullYear()} Suraj Charuka. All rights reserved.
      </p>

      <div className="mt-2 flex justify-center gap-4">
        <a
          href="https://github.com/"
          target="_blank"
          className="hover:text-white"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          className="hover:text-white"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
