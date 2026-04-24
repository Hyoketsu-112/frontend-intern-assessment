import Image from "next/image";
import { CheckIcon } from "./icons";

export function ManagementSection() {
  const points = [
    "Enhanced Leadership Skills",
    "Improved Employee Engagement",
    "Stronger Organisational Culture",
    "Sustainable Growth",
  ];

  return (
    <section id="management" className="bg-[#2c0922] py-12" aria-labelledby="management-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="h-72 overflow-hidden rounded-xl shadow-lg">
          <Image src="/image/MDP.jpg" alt="Leadership cohort in management development program" width={680} height={480} className="h-full w-full object-cover" />
        </div>
        <div>
          <h2 id="management-heading" className="mb-3 text-3xl font-bold text-white">
            Management Development Program
          </h2>
          <p className="mb-2 text-sm leading-relaxed text-gray-300">
            Tobams Group offers a comprehensive Management Development Program designed to provide corporate
            organisations with the high-performing leaders they need to thrive.
          </p>
          <p className="mb-5 text-sm leading-relaxed text-gray-300">
            Our program includes workshops, seminars, coaching sessions, online courses, and experiential learning
            opportunities designed to improve leadership, strategic thinking, communication, and other essential
            managerial competencies for corporate organisations.
          </p>
          <ul className="space-y-2">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-2 rounded-lg border border-[#e8daf0] bg-white px-4 py-2 text-[0.82rem] font-medium text-[#1a0a18]">
                <CheckIcon className="h-4 w-4 text-[#e85d6a]" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
