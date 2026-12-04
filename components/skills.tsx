import Image from "next/image";

const GROUPS: [string, string][] = [
  ["Languages", "Python, TypeScript, JavaScript, Java, Kotlin, Swift"],
  ["Front end", "React, Next.js, HTML5, CSS3, Tailwind CSS"],
  ["Mobile", "React Native, Android Studio"],
  ["Back end & cloud", "Flask, Django, SQLite, Firebase"],
  ["AI", "Claude API, Gemini, Groq, CrewAI"],
  ["Tools", "Git, GitHub, VS Code, Android Studio, Figma, Agile/Scrum"],
];

const Skills = () => (
  <section id="skills" className="mx-3 mt-4 rounded-[32px] bg-accent text-ink sm:mx-7">
    <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-14">
      <div className="label">03 / About &amp; Skills</div>

      {/* Who I am + Education */}
      <div className="mt-3 grid gap-x-16 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
        <article>
          <h2 className="h-sec">Who I am</h2>
          <p className="mt-8 max-w-[760px] text-balance font-display text-[clamp(26px,2.8vw,38px)] font-medium leading-[1.15] tracking-[-0.025em]">
            I&rsquo;m a Computer Science student at Drexel University who has been building mobile and web
            applications since high school.
          </p>
          <p className="mt-6 max-w-[640px] text-[19px] font-normal leading-[1.55]">
            Most recently, I worked as an Android Engineering Co-op at Urban Outfitters, where I developed and
            shipped production features used by warehouse teams in their day-to-day operations.
          </p>
          <p className="mt-4 max-w-[640px] text-[19px] font-normal leading-[1.55]">
            I enjoy going to the gym, singing, and playing the guitar. I&rsquo;m always seeking new connections in
            the Big Tech world!
          </p>
        </article>

        <article className="self-start rounded-[28px] bg-ink p-8 text-paper sm:p-10">
          <div className="label text-accent">Education</div>
          <div className="mt-5 flex items-center gap-4">
            <Image className="rounded-[8px]" src="/images/drexel_logo.png" width={48} height={48} alt="Drexel logo" />
            <div className="font-display text-[30px] font-medium leading-[1.1] tracking-[-0.02em]">
              Drexel University
            </div>
          </div>
          <div className="mt-6 text-[19px] font-normal leading-[1.5]">
            BS in Computer Science
            <br />
            <span className="text-mute">Minor in Data Science</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-8">
            <div>
              <div className="font-display text-[clamp(44px,4.4vw,60px)] font-medium leading-none tracking-[-0.03em] text-accent">
                3.63
              </div>
              <div className="label mt-3 text-mute">Current GPA</div>
            </div>
            <div>
              <div className="font-display text-[clamp(44px,4.4vw,60px)] font-medium leading-none tracking-[-0.03em] text-accent">
                2029
              </div>
              <div className="label mt-3 text-mute">Expected graduation · June</div>
            </div>
          </div>
        </article>
      </div>

      {/* Skills */}
      <div className="mt-20 border-t border-ink/30 pt-14">
        <h2 className="font-display text-[clamp(32px,4vw,52px)] font-medium leading-none tracking-[-0.03em]">
          What I work with
        </h2>
        <div className="mt-10">
          {GROUPS.map(([k, v]) => (
            <div
              key={k}
              className="flex flex-wrap items-center gap-x-10 gap-y-3 border-b border-ink/20 py-5 first:border-t"
            >
              <div className="label w-full text-[13px] lg:w-44 lg:shrink-0">{k}</div>
              <div className="flex min-w-0 flex-1 flex-wrap gap-2.5">
                {v.split(", ").map((item) => (
                  <span
                    key={item}
                    className="inline-block rounded-full border border-ink/40 px-4 py-1.5 font-mono text-sm font-normal leading-6"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Skills;
