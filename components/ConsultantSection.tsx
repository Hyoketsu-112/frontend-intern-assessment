import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function ConsultantSection() {
  const cards = [
    {
      title: "Expert-Led Learning",
      body: "Gain insight from seasoned professionals in the field as they mentor you through the subtleties of business analysis.",
    },
    {
      title: "Interactive Workshops",
      body: "Engage in hands-on workshops designed to enhance your training capabilities and provide practical insights.",
    },
    {
      title: "Comprehensive Curriculum",
      body: "Access a robust curriculum that covers fundamental principles and advanced methodologies, ensuring a well-rounded understanding.",
    },
    {
      title: "Global Recognition",
      body: "You will attain a globally recognised certification, opening doors to new career opportunities and industry recognition.",
    },
  ];

  return (
    <section className="bg-[#e8daf0] py-[72px]" aria-labelledby="consultant-heading">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="consultant-heading" className="mb-1 text-4xl font-bold text-[#1a0a18]">
          Training The Consultant
        </h2>
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[#e85d6a]">
          Maximise Your Potential as a Certified Trainer
        </p>
        <p className="mb-10 max-w-3xl text-sm leading-relaxed text-gray-600">
          With the help of our Training Consultants program, take a revolutionary step toward becoming a distinguished
          certified training consultant. Learn from professionals in the field, immerse yourself in a thorough
          curriculum, and hone your training methods through interactive workshops.
        </p>

        <div className="mb-8 grid gap-5 md:grid-cols-2">
          {cards.map((card) => (
            <article key={card.title} className="rounded-xl bg-[#4a1240] p-6 text-white">
              <h3 className="mb-1 text-sm font-semibold">{card.title}</h3>
              <p className="text-[0.8rem] leading-relaxed text-[#e0c8e0]">{card.body}</p>
            </article>
          ))}
        </div>

        <Link
          href="#"
          className="inline-flex items-center gap-1 rounded-md border-2 border-[#4a1240] px-5 py-2.5 text-sm font-semibold text-[#4a1240] transition hover:bg-[#4a1240] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
        >
          Learn More
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}
