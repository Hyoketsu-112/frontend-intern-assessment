export function TestimonialsSection() {
  const testimonials = [
    {
      initials: "AY",
      name: "Aisha Yusuf",
      role: "Founder, CraftMindNG",
      body: "Working with Tobams Group on our website was a breeze. They understood our vision and transformed it into a beautiful online space.",
      avatarBg: "bg-[#4a1240]",
    },
    {
      initials: "JD",
      name: "John Davies",
      role: "Marketing Manager - Commerce & Exporters",
      body: "Tobams Group's Digital Marketing strategies gave our brand the boost it needed. Simple yet powerful techniques that delivered tangible results.",
      avatarBg: "bg-[#e85d6a]",
    },
    {
      initials: "CN",
      name: "Chinonsa Nwenkwo",
      role: "HR Director, Talent/Tech Solutions",
      body: "Tobams Group has been instrumental in our talent acquisition journey. Their Tech Talent Solution service consistently connects us with the right professionals.",
      avatarBg: "bg-[#7a1f6e]",
    },
  ];

  return (
    <section className="bg-white py-[72px]" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="testimonials-heading" className="mb-10 text-center text-4xl font-bold text-[#1a0a18]">
          Testimonials
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-xl bg-white p-6 shadow-[0_2px_16px_rgba(74,18,64,0.07)]">
              <div className="mb-3 flex items-center gap-3">
                <div className={`grid h-[38px] w-[38px] place-items-center rounded-full text-sm font-bold text-white ${item.avatarBg}`}>
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1a0a18]">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">&quot;{item.body}&quot;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
