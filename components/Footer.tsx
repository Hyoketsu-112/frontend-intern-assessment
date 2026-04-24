import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <>
      <section className="w-full border-y-2 border-white/10 bg-[#22001f] px-5 py-6 md:px-16 md:py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 md:flex-row md:items-center">
          <div>
            <p className="mb-1.5 text-[0.72rem] text-white/80">Ready to be a part of something extraordinary?</p>
            <h3 className="text-[clamp(1.65rem,2.2vw,2rem)] font-semibold leading-tight text-white">
              Let&apos;s work together to create a difference
            </h3>
          </div>
          <Link href="#" className="shrink-0 bg-[#6f1f61] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#7f2a70] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Get In Touch
          </Link>
        </div>
      </section>

      <footer className="bg-[#0f0413] py-14 text-[#bba0c0]">
        <div className="mx-auto mb-10 grid max-w-6xl gap-8 px-6 md:grid-cols-4">
          <div>
            <div className="mb-3">
              <Image src="/image/Logo.png" alt="Tobams Group footer logo" width={160} height={40} className="h-10 w-auto object-contain" />
            </div>
            <p className="mb-4 text-xs leading-relaxed">Tobams Group is an innovative consultancy firm reshaping the future of tech talent development in Africa, specialising in talent acquisition, internships, and skill development with a global perspective.</p>
          </div>

          <FooterColumn
            title="What We Do"
            items={[
              "Sustainability Services",
              "Strategy Planning and Implementation",
              "Tech Talent Solutions",
              "Training and Development",
              "IT Consulting Services",
              "Social Impact",
              "Talent Recruitment",
            ]}
          />

          <FooterColumn
            title="Company"
            items={[
              "About",
              "Jobs",
              "Projects",
              "Our Founder",
              "Business Model",
              "The Team",
              "Contact Us",
              "Blog",
              "FAQs",
              "Testimonials",
            ]}
          />

          <FooterColumn
            title="Solution"
            items={[
              "Tobams Group Academy",
              "Hire a Tech Talent",
              "Campus Ambassadors Program",
              "Join Our Platform",
              "Pricing",
              "Book a Consultation",
              "Join Our Slack Community",
            ]}
          />
        </div>

        <div className="mx-auto mb-8 max-w-6xl px-6">
          <div className="rounded-md border border-white/8 bg-white/5 p-4 md:p-5">
            <div className="grid gap-5 md:grid-cols-3">
              <div className="md:border-r md:border-white/10 md:pr-4">
                <p className="mb-2 text-[0.82rem] font-bold uppercase tracking-[0.06em] text-white">Registered Offices</p>
                <p className="mb-1 text-xs font-semibold text-[#e85d6a]">United Kingdom</p>
                <p className="text-xs leading-relaxed">07451196 (Registered by Company House)<br />Vine Cottages, 215 North Street, Romford, Essex, United Kingdom, RM1 4QA</p>
              </div>

              <div className="md:border-r md:border-white/10 md:px-4 md:pt-7">
                <p className="mb-1 text-xs font-semibold text-[#e85d6a]">Nigeria</p>
                <p className="text-xs leading-relaxed">RC.1048722 (Registered by the Corporate Affairs Commission)<br />4, Muaz Close, Angwar-Rimi</p>
              </div>

              <div className="md:pl-4">
                <p className="mb-2 text-[0.82rem] font-bold uppercase tracking-[0.06em] text-white">Contact Information</p>
                <p className="mb-2 text-xs">theteam@tobamsgroup.com</p>
                <p className="text-xs">+447886600748</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-purple-900 px-6 pt-6 text-xs md:flex-row">
          <p>Copyright © Tobams Group 2024. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#" className="transition hover:text-[#e85d6a]">Terms and Conditions</Link>
            <Link href="#" className="transition hover:text-[#e85d6a]">Privacy Policy</Link>
            <Link href="#" className="transition hover:text-[#e85d6a]">Cookies Policy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}

type FooterColumnProps = {
  title: string;
  items: string[];
};

function FooterColumn({ title, items }: FooterColumnProps) {
  return (
    <div>
      <p className="mb-3 text-[0.82rem] font-bold uppercase tracking-[0.06em] text-white">{title}</p>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item}>
            <Link href="#" className="text-[0.82rem] text-[#bba0c0] transition hover:text-[#e85d6a]">
              {item}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
