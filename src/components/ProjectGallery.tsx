
const projects = [
  {
    id: 1,
    title: "Professional Talking-Head Video Editing",
    category: "Vertical Video · Motion Graphics · Visual Storytelling",
    videoUrl: "https://res.cloudinary.com/glxednfo/video/upload/v1797084589/Talking_Head_2.mp4",
  },

  {
    id: 2,
    title: "Creative Video Editing",
    category: "Vertical Video · Video Creation Tips",
    videoUrl: "https://res.cloudinary.com/glxednfo/video/upload/v1796561487/Instagram_Reels.mp4",
  }  
]

function ProjectGallery() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-14"
    >

      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
          My Work
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          SELECTED PROJECTS
          <span className="text-purple-400">.</span>
        </h2>

        <p className="mt-3 text-gray-400">
          A collection of my video editing projects.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {projects.map((project) => (

          <div
            key={project.id}
            className="overflow-hidden rounded-xl border border-white/10 bg-[#18181b]"
          >

            <video
              className="aspect-video w-full bg-black object-contain"
              controls
              playsInline
              preload="none"
            >
              <source
                src={project.videoUrl}
                type="video/mp4"
              />
            </video>

            <div className="p-5">

              <h3 className="font-semibold text-white">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                {project.category}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default ProjectGallery