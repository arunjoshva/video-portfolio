
const tools = [
  {
    name: "Claude",
    logo: "/logos/claude.webp",
    description:
      "AI assistance for video editing ideas, planning, prompts, problem-solving and improving creative workflows.",
  },
  {
    name: "Google Antigravity",
    logo: "/logos/antigravity.png",
    description:
      "AI-assisted support for video editing workflows, task assistance and improving work efficiency.",
  },
]

function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-7xl px-6 py-14"
    >
      <div className="mb-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
          My Expertise
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          SKILLS & TOOLS
          <span className="text-purple-400">.</span>
        </h2>

        <p className="mt-3 max-w-xl text-gray-400">
          Creative video editing powered by professional
          software and AI-assisted workflows.
        </p>
      </div>

      {/* Primary Editing Software */}
      <div className="mb-10 rounded-2xl border border-purple-400/20 bg-[#18181b] p-8">

        <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-purple-400">
          Primary Video Editing Software
        </p>

        <div className="flex items-center gap-5">

          <img
            src="/logos/davinci.png"
            alt="DaVinci Resolve logo"
            className="h-16 w-16 object-contain"
          />

          <div>
            <h3 className="text-2xl font-bold text-white">
              DaVinci Resolve
            </h3>

            <p className="mt-1 text-sm text-purple-300">
              Professional Video Editing Software
            </p>
          </div>

        </div>

        <p className="mt-6 leading-7 text-gray-400">
          Video editing, color correction, color grading,
          visual effects, motion graphics and audio
          post-production.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {[
            "Media",
            "Cut",
            "Edit",
            "Fusion",
            "Color",
            "Fairlight",
            "Deliver",
          ].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>

      </div>

      {/* AI-Assisted Tools */}
      <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-purple-400">
        AI-Assisted Video Editing Workflow
      </p>

      <div className="grid gap-6 sm:grid-cols-2">

        {tools.map((tool) => (
          <div
            key={tool.name}
            className="rounded-xl border border-white/10 bg-[#18181b] p-6 transition hover:border-purple-400/40"
          >

            <div className="mb-5 flex items-center gap-4">

              <img
                src={tool.logo}
                alt={`${tool.name} logo`}
                className="h-12 w-12 object-contain"
              />

              <h3 className="text-xl font-semibold text-white">
                {tool.name}
              </h3>

            </div>

            <p className="text-sm leading-7 text-gray-400">
              {tool.description}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Skills