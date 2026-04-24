import Image from "next/image";
import Link from "next/link";
import { ChevronDownIcon, UserIcon } from "./icons";

const navItems = [
  { label: "About", hasMenu: true },
  { label: "What We Do", hasMenu: true },
  { label: "Jobs", hasMenu: true },
  { label: "Projects", hasMenu: false },
  { label: "TG Academy", hasMenu: false },
  { label: "Strategic Partnership", hasMenu: false },
  { label: "Pricing", hasMenu: false },
  { label: "Book a Consultation", hasMenu: false },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white shadow-[0_2px_18px_rgba(74,18,64,0.06)]">
      <div className="mx-auto flex h-14 max-w-[80rem] items-center justify-between border-b border-[#ede0f0] px-6">
        <Link href="#" className="flex shrink-0 items-center gap-2">
          <Image
            src="/image/Logo.png"
            alt="Tobams Group logo"
            width={132}
            height={32}
            className="h-8 w-auto object-contain [filter:invert(1)_sepia(1)_saturate(2)_hue-rotate(280deg)_brightness(.45)]"
            priority
          />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-[13px] font-medium text-gray-700 transition-colors hover:border-[#4a124066] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
          >
            <UserIcon className="h-4 w-4 text-[#4a1240]" />
            Account
            <ChevronDownIcon className="h-3 w-3" />
          </button>
          <Link
            href="#"
            className="inline-flex items-center gap-1 rounded-md bg-[#e85d6a] px-4 py-2 text-[13px] font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
          >
            Take Assessment
          </Link>
        </div>
      </div>

      <nav aria-label="Primary" className="mx-auto flex h-10 max-w-[80rem] items-center gap-6 overflow-x-auto px-6 text-[13px]">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href="#"
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-gray-700 transition-colors hover:text-[#4a1240] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a1240]"
          >
            {item.label}
            {item.hasMenu ? <ChevronDownIcon /> : null}
          </Link>
        ))}
      </nav>
    </header>
  );
}
