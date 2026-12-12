
function FeaturedProject() {
  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-6 py-14"
    >

      {/* Section Heading */}
      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
          Featured Work
        </p>

        <h2 className="text-3xl font-bold text-white md:text-4xl">
          MY LATEST PROJECT
          <span className="text-purple-400">.</span>
        </h2>

        <p className="mt-3 text-gray-400">
          A closer look at my video editing work.
        </p>
      </div>

      {/* Video Player */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#18181b]">

        <video
          className="aspect-video w-full bg-black object-contain"
          controls
          playsInline
          preload="metadata"
        >
          <source
            src="https://res.cloudinary.com/glxednfo/video/upload/v1797084589/Talking_Head_2.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* Project Information */}
        <div className="p-6">

          <h3 className="text-xl font-semibold text-white">
            Professional Talking-Head Video Editing
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Talking-Head Editing | Motion Graphics | Visual Storytelling
          </p>

          <p className="mt-4 max-w-full leading-7 text-gray-400">
            Transformed raw talking-head footage into an engaging, professionally edited video using dynamic cuts, 
            animated subtitles, creative motion graphics, visual effects, smooth transitions and synchronized sound design. 
            Focused on enhancing viewer engagement through compelling visual storytelling and polished presentation.
          </p>

        </div>
      </div>

    </section>
  )
}

export default FeaturedProject