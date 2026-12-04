const ITEMS = [
  { k: "2nd place · UPenn", t: "IvyHacks 2026" },
  { k: "Android co-op", t: "URBN · Nuuly" },
  { k: "GenAI co-op", t: "PhoenixTeam" },
  { k: "BS Computer Science · '29", t: "Drexel University" },
];

const Recognition = () => (
  <section aria-label="Recognition" className="bg-ink-deep">
    <div className="mx-auto grid max-w-[1440px] grid-cols-2 px-5 lg:grid-cols-4 lg:px-14">
      {ITEMS.map((i, idx) => (
        <div
          key={i.k}
          className={`border-line py-6 ${idx % 2 === 1 ? "border-l pl-5" : "pr-5"} ${
            idx > 1 ? "border-t lg:border-t-0" : ""
          } lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0`}
        >
          <div className="label text-accent">{i.k}</div>
          <div className="mt-1.5 font-display text-[19px] font-medium leading-[1.2] tracking-[-0.01em] sm:text-[22px]">
            {i.t}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Recognition;
