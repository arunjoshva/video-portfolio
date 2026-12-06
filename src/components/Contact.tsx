
function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-16"
    >
      <div className="rounded-3xl border border-purple-400/20 bg-[#18181b] px-8 py-16 text-center md:px-16">

        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-purple-400">
          Get In Touch
        </p>

        <h2 className="text-4xl font-black text-white md:text-5xl">
          HAVE A PROJECT
          <span className="block text-purple-400">
            IN MIND?
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
          Let's work together to create engaging videos
          and bring your creative ideas to life.
        </p>

        <a
          href="mailto:arjose1993@gmail.com"
          className="mt-8 inline-block rounded-full bg-purple-400 px-8 py-3 font-semibold text-black transition hover:bg-purple-300"
        >
          Contact Me
        </a>

      </div>
    </section>
  )
}

export default Contact