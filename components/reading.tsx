type Book = { title: string; author: string };

const NOW: Book & { note: string } = {
  title: "AI Engineering: Building Applications with Foundation Models",
  author: "Chip Huyen · O’Reilly",
  note: "Evaluation, retrieval and agents: the parts I’m putting into practice in my own agent project.",
};

const NEXT: Book[] = [
  { title: "Hands-On Large Language Models", author: "Jay Alammar & Maarten Grootendorst" },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann" },
];

const Reading = () => (
  <section id="reading" className="mx-auto max-w-[1440px] px-5 py-20 lg:px-14">
    <div className="label text-accent">04 / Reading</div>
    <h2 className="h-sec mb-10 mt-3">What I&rsquo;m reading</h2>

    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[1.4fr_1fr]">
      <article className="rounded-[28px] border border-line bg-surface p-8 sm:p-10">
        <div className="label flex items-center gap-2 text-accent">
          <span aria-hidden="true">●</span> Reading now
        </div>
        <h3 className="mt-5 max-w-[640px] text-balance font-display text-[clamp(28px,3vw,42px)] font-medium leading-[1.1] tracking-[-0.025em]">
          {NOW.title}
        </h3>
        <div className="label mt-4 text-mute">{NOW.author}</div>
        <p className="mt-6 max-w-[560px] font-normal text-mute">{NOW.note}</p>
      </article>

      <div>
        <div className="label text-accent">Up next</div>
        <ul className="mt-5 border-t border-line">
          {NEXT.map((b) => (
            <li key={b.title} className="border-b border-line py-6">
              <div className="font-display text-[24px] font-medium leading-[1.15] tracking-[-0.02em]">{b.title}</div>
              <div className="label mt-2 text-mute">{b.author}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Reading;
