import Link from "next/link";

export function CtaSection() {
  return (
    <section id="consultation" className="bg-[linear-gradient(120deg,#4a1240_0%,#7a1f6e_100%)] py-12 text-center">
      <div className="mx-auto max-w-4xl px-6">
        <p className="mb-2 text-sm text-white/70">Want to accelerate professional growth and development at your organisation?</p>
        <p className="mb-6 font-semibold text-white">See how we can help.</p>
        <Link
          href="#"
          className="inline-flex items-center rounded-md bg-[#e85d6a] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Book a Consultation
        </Link>
      </div>
    </section>
  );
}
