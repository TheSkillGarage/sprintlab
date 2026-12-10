const values = [
  {
    title: 'Understand First',
    description:
      'Before we design or build anything, we take the time to understand your business, your users and what success means to you. Good solutions start with the right questions.',
  },
  {
    title: 'Customer Centricity',
    description:
      'Every recommendation we make is shaped by your goals, not ours. We listen closely, think from your users’ perspective, and advise what’s best for your business.',
  },
  {
    title: 'Built Together',
    description:
      'Whether we’re leading the work or part of your team, we collaborate openly and share accountability. Our aim is to leave your organization more capable than when we arrived.',
  },
  {
    title: 'Rigor Without Bureaucracy',
    description:
      'We hold ourselves to enterprise standards of quality, security and delivery, without the layers and complexity that slow growing organizations down.',
  },
  {
    title: 'Outcomes Over Output',
    description:
      'We don’t measure success by how much we deliver, but by what it changes.',
  },
];

export function AboutValues() {
  return (
    <section className="bg-black py-16 text-white lg:py-[70px]" id="values">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-[70px]">
        <h2 className="mb-10 text-4xl font-bold leading-tight lg:mb-[70px] lg:text-[80px]">
          Our Values<span className="text-[#F6D9C8]">.</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-6 lg:gap-y-16">
          {values.map((value, index) => (
            <article
              key={value.title}
              className={`rounded-[24px] bg-[#141414] px-6 py-8 lg:px-10 lg:py-16 ${index < 3 ? 'md:col-span-2' : 'md:col-span-3'}`}
            >
              <h3 className="mb-4 text-xl font-bold lg:text-[28px] leading-[1.3]">
                <span className="mr-3 text-[#A499EC]">{index + 1}.</span>
                {value.title}
              </h3>
              <p className="text-base leading-[1.4] text-white/80 lg:text-[23px]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
