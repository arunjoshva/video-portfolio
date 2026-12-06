function Header() {
  return (
    <header className="w-full border-b border-white/10" id="head">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

        <a href="#home" className="text-base font-bold text-white">
          ARUN JOSHVA<span className="text-purple-400">.</span>
        </a>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#projects" className="hover:text-purple-400">
            Projects
          </a>

          <a href="#skills" className="hover:text-purple-400">
            Skills
          </a>

          <a href="#contact" className="hover:text-purple-400">
            Contact
          </a>
        </div>

      </nav>
    </header>
  )
}

export default Header