import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="flex min-h-[420px] flex-col items-center justify-center bg-[linear-gradient(135deg,rgba(20,5,18,0.82)_0%,rgba(74,18,64,0.75)_60%,rgba(232,93,106,0.25)_100%),url('/image/homepage.jpg')] bg-cover bg-center px-6 text-center"
      aria-labelledby="hero-heading"
    >
      <div className="mb-4 inline-flex items-center rounded-full bg-[#e8daf0] px-4 py-1 text-[0.72rem] font-bold uppercase tracking-[0.08em] text-[#4a1240]">
        What We Do
      </div>
      <h1 id="hero-heading" className="mb-4 max-w-4xl text-5xl font-extrabold leading-tight text-white md:text-6xl">
        Training and Development
      </h1>
      <p className="mb-8 max-w-xl text-base text-white/75">
        Our comprehensive range of programs and resources is designed to enhance skills, broaden knowledge, and
        propel careers forward in today&apos;s ever-evolving landscape.
      </p>
      <Link
        href="#consultation"
        className="rounded-md bg-[#4a1240] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Book a Consultation
      </Link>
    </section>
  );
}
