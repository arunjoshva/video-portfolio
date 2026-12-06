
function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">

        <a
          href="#head"
          className="text-2xl font-bold text-white"
        >
          ARUN JOSHVA<span className="text-purple-400">.</span>
        </a>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} <a href="#head">Arun Joshva</a>. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm text-gray-400 transition hover:text-purple-400"
        >
          Back to Top ↑
        </a>

      </div>
    </footer>
  )
}

export default Footer