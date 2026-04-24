import Image from "next/image";
import { CheckIcon } from "./icons";

type ProgramBlockProps = {
  heading: string;
  description: string;
  items: string[];
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
};

function ProgramBlock({ heading, description, items, imageSrc, imageAlt, reverse = false }: ProgramBlockProps) {
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
      <div className={reverse ? "order-last rounded-xl overflow-hidden shadow-lg h-64 md:order-first md:h-80" : "rounded-xl overflow-hidden shadow-lg h-64 md:h-80"}>
        <Image src={imageSrc} alt={imageAlt} width={640} height={420} className="h-full w-full object-cover" />
      </div>
      <div>
        <h2 className="mb-3 text-4xl font-bold text-[#1a0a18]">{heading}</h2>
        <p className="mb-6 text-sm leading-relaxed text-gray-600">{description}</p>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-lg border border-[#e8daf0] bg-white px-4 py-2 text-[0.82rem] font-medium text-[#1a0a18]">
              <CheckIcon className="h-4 w-4 text-purple-700" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function TrainingProgramsSection() {
  return (
    <section className="py-[72px]" aria-label="Training programs">
      <ProgramBlock
        heading="Corporate Trainings"
        description="Empower your team with our customised Corporate Training programs designed to address the unique needs and objectives of your organisation. Our expert facilitators work closely with your team to deliver tailored learning experiences that align with your company's goals and values."
        imageSrc="/image/coperate-training.jpg"
        imageAlt="Team in a corporate training workshop"
        items={[
          "Leadership Training",
          "Strategic Planning and Implementation",
          "Project Management",
          "Sustainability Training",
          "Customised Training",
        ]}
      />

      <div className="mt-20">
        <ProgramBlock
          heading="Personalised Individual Training"
          description="Begin a journey of lifelong learning and professional development with Tobams Group's diverse range of training programs for individuals. From technical skills mastery to soft skills enhancement, our courses cover a wide spectrum of topics to meet the evolving needs of today's professionals."
          imageSrc="/image/personalised.jpg"
          imageAlt="Mentor coaching an individual learner"
          reverse
          items={[
            "Leadership Development",
            "Personalised Mentorship",
            "Industry Specific Knowledge",
            "Technical Skills Enhancement",
            "Time Management and Productivity",
            "Career Development",
          ]}
        />
      </div>

      <div className="mt-20">
        <ProgramBlock
          heading="Capacity Development"
          description="At Tobams Group, we empower individuals and organisations through tailored training programs, expert-led workshops, and personalised mentorship. We are committed to your success and growth, providing a comprehensive suite of benefits designed to foster your development and success."
          imageSrc="/image/cap-dev.jpg"
          imageAlt="Professionals collaborating during capacity development training"
          items={[
            "Tailored Training Programs",
            "Expert-Led Workshops",
            "Personalised Mentorship",
            "Technical Skills Enhancement",
            "Collaborative Learning Environment",
            "Ongoing Support and Resources",
          ]}
        />
      </div>
    </section>
  );
}
