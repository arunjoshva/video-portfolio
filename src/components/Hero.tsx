
function Hero() {
  return (
    <section
      id="home"
      className="mx-auto max-w-7xl px-6 py-20"
    >

      <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-purple-400">
        Video Editor & Visual Storyteller
      </p>

      <h1 className="text-5xl font-black leading-tight text-white md:text-7xl">
        CREATIVE VIDEO
        <span className="block text-purple-400">
          EDITING PORTFOLIO.
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
        Transforming ideas into engaging visual stories
        through creative editing, cinematic techniques
        and AI-assisted workflows.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">

        <a
          href="#projects"
          className="rounded-full bg-purple-400 px-7 py-3 font-semibold text-black transition hover:bg-purple-300"
        >
          View Projects
        </a>

        <a
          href="#skills"
          className="rounded-full border border-white/20 px-7 py-3 text-white transition hover:border-purple-400"
        >
          My Skills
        </a>

      </div>

    </section>
  )
}

export default Hero