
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
            src="https://res.cloudinary.com/glxednfo/video/upload/v1796561487/Instagram_Reels.mp4"
            type="video/mp4"
          />

          Your browser does not support video playback.
        </video>

        {/* Project Information */}
        <div className="p-6">

          <h3 className="text-xl font-semibold text-white">
            My First Reels Project
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Short-form Video Editing | Visual Storytelling
          </p>

          <p className="mt-4 max-w-3xl leading-7 text-gray-400">
            A creative video editing project focused on
            storytelling, visual presentation, smooth
            transitions and audio synchronization.
          </p>

        </div>
      </div>

    </section>
  )
}

export default FeaturedProject