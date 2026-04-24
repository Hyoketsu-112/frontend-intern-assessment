import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";

export function TransformationSection() {
  const points = [
    "Strategic Career Guidance",
    "Leadership Development",
    "CV Development",
    "Sustainability Leadership",
    "Communication Skills",
    "Business Model",
  ];

  return (
    <section className="bg-[#ef435333] py-[72px]" aria-labelledby="transformation-heading">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#e85d6a]">Learning With Our CEO:</p>
        <h2 id="transformation-heading" className="mb-4 text-3xl font-bold text-[#1a0a18] md:text-4xl">
          Transformation Hub With Jite Newton
        </h2>

        <div className="grid items-start gap-8 md:grid-cols-2">
          <div className="order-first h-64 overflow-hidden rounded-xl shadow-lg">
            <Image src="/image/transformation.jpg" alt="Jite Newton leading a transformation webinar" width={640} height={420} className="h-full w-full object-cover" />
          </div>

          <div>
            <p className="mb-6 text-sm leading-relaxed text-gray-600">
              Transformation Hub with Jite Newton is a flagship webinar series curated by the CEO, Dr. Jite Newton.
              Designed to elevate career trajectories and leadership capabilities, this exclusive event offers
              invaluable insights and strategies for personal and professional growth.
            </p>

            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {points.map((point) => (
                <div key={point} className="flex items-center gap-2 rounded-lg border border-[#e8daf0] bg-white px-4 py-2 text-[0.82rem] font-medium text-[#1a0a18]">
                  <CheckIcon className="h-4 w-4 text-[#e85d6a]" />
                  {point}
                </div>
              ))}
            </div>

            <Link
              href="#"
              className="inline-flex items-center gap-1 rounded-md bg-[#e85d6a] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
            >
              Learn More
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
