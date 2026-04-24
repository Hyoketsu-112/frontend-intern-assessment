import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "./icons";

export function LearningManagementSection() {
  const courses = [
    "Business Analysis",
    "Design Thinking",
    "Effective Communication",
    "Entrepreneurship",
    "Career Development",
    "Business Model",
  ];

  return (
    <section className="bg-[#e8daf0] py-[72px]" aria-labelledby="lms-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <div className="flex justify-center">
          <div className="relative h-[280px] w-[280px] overflow-hidden rounded-full shadow-xl">
            <Image src="/image/LMS.jpg" alt="Learners in a digital training session" fill className="object-cover" />
          </div>
        </div>

        <div>
          <h2 id="lms-heading" className="mb-4 text-3xl font-bold text-[#1a0a18] md:text-4xl">
            Learning Management System
          </h2>
          <p className="mb-5 text-sm leading-relaxed text-gray-700">
            TG Academy is a hub of knowledge and skill-building resources designed to empower tech talents on their
            learning journey. From technical courses covering the latest programming languages and development
            frameworks to soft skills training in leadership, effective communication and project management, TG
            Academy offers a wide range of courses to cater to diverse learning needs.
          </p>
          <p className="mb-3 text-sm font-semibold text-[#4a1240]">Some of our courses include:</p>
          <div className="mb-6 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-gray-700">
            {courses.map((course) => (
              <span key={course}>• {course}</span>
            ))}
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-1 rounded-md bg-[#4a1240] px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
          >
            Learn More
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
