

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#061A2B] text-[#F0FFFF]">

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-8">
        <h2 className="text-2xl font-bold tracking-[0.3em]">
          AQUA
        </h2>

        <div className="flex items-center gap-10 text-sm text-white/70">
          <a href="#explore" className="transition hover:text-[#40DDE0]">
            Explore
          </a>
          <a href="#creatures" className="transition hover:text-[#40DDE0]">
            Creatures
          </a>
          <a href="#about" className="transition hover:text-[#40DDE0]">
            About
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">

{/* Floating Jellyfish */}
<div
  aria-hidden="true"
  className="relative mb-12 flex h-44 w-48 justify-center"
>
  {/* Jellyfish body */}
  <div className="absolute top-0 h-28 w-36 rounded-t-full rounded-b-[45%] bg-gradient-to-b from-[#B7F7F2] via-[#40DDE0] to-[#087E8B] shadow-[0_0_35px_#40DDE0,0_0_80px_#087E8B]">

    {/* Inner glow */}
    <div className="absolute left-1/2 top-5 h-10 w-16 -translate-x-1/2 rounded-full bg-white/40 blur-xl" />
  </div>

  {/* Tentacles */}
  <div className="absolute top-24 flex gap-5">
    <div className="h-16 w-1 rounded-full bg-gradient-to-b from-[#40DDE0] to-transparent" />
    <div className="mt-3 h-20 w-1 rounded-full bg-gradient-to-b from-[#B7F7F2] to-transparent" />
    <div className="h-24 w-1 rounded-full bg-gradient-to-b from-[#40DDE0] to-transparent" />
    <div className="mt-3 h-16 w-1 rounded-full bg-gradient-to-b from-[#B7F7F2] to-transparent" />
  </div>
</div>


        <p className="mb-6 text-sm uppercase tracking-[0.5em] text-[#40DDE0]">
          An underwater experience
        </p>

        <h1 className="text-7xl font-bold tracking-tight md:text-9xl">
          Dive into
          <br />
          <span className="text-[#40DDE0]">the unknown.</span>
        </h1>

        <p className="mt-8 max-w-lg text-base leading-8 text-white/60">
          Discover a mysterious world beneath the waves.
          Experience the beauty, magic and life of the deep ocean.
        </p>

        <button
          type="button"
          className="mt-10 rounded-full border border-[#40DDE0]/50 px-8 py-4 text-sm tracking-widest text-[#40DDE0] transition duration-300 hover:bg-[#40DDE0] hover:text-[#061A2B]"
        >
          EXPLORE THE OCEAN →
        </button>

      </section>
    </main>
  );
}

export default App;

