const services = [
  {
    title: "Painting & Finishing",
    desc: "Clean lines, even coats, and zero mess left behind.",
    bullets: ["Interior & exterior painting", "Drywall patching & texture", "Caulk, trim & touch-ups"],
    icon: "🎨",
  },
  {
    title: "Door Installation",
    desc: "Perfect fit, smooth swing, tight seal — first time.",
    bullets: ["Interior / exterior doors", "Storm & closet doors", "Knobs, deadbolts, alignment"],
    icon: "🚪",
  },
  {
    title: "General Repairs",
    desc: "The growing to-do list finally handled in one visit.",
    bullets: ["Wall repair & mounting", "Furniture assembly", "Tightening, sealing, adjusting"],
    icon: "🛠️",
  },
  {
    title: "Electrical Fixes",
    desc: "Small electrical jobs done safely and neatly.",
    bullets: ["Light fixtures & fans", "Switches, outlets, dimmers", "Smoke detectors & bulbs"],
    icon: "💡",
  },
  {
    title: "Plumbing Quick-Fix",
    desc: "Stops drips and gets things flowing again.",
    bullets: ["Faucets, sinks, valves", "Toilet repair & replacement", "Garbage disposals"],
    icon: "🚿",
  },
  {
    title: "Exterior & Decks",
    desc: "Keep the outside looking as good as the inside.",
    bullets: ["Deck repair & sealing", "Fence & mailbox", "Handrails & grab bars"],
    icon: "🏡",
  },
];

const process = [
  { step: "01", title: "Tell us the job", text: "Send project details + best time to call. Add a photo for faster quote." },
  { step: "02", title: "Get clear pricing", text: "Honest, upfront estimate with timeline. No surprises, no pushy sales." },
  { step: "03", title: "We show up on time", text: "Punctual, respectful, and we clean up after ourselves — every time." },
];

const gallery = [
  {
    title: "Paint refresh - Living room",
    beforeAfter: "Before → After",
    img: "https://images.pexels.com/photos/7218562/pexels-photo-7218562.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Interior door leveling",
    beforeAfter: "Precision install",
    img: "https://images.pexels.com/photos/8470042/pexels-photo-8470042.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Drywall patch & sand",
    beforeAfter: "Quick repair",
    img: "https://images.pexels.com/photos/6474129/pexels-photo-6474129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Trim & wall finish",
    beforeAfter: "Detailed finish",
    img: "https://images.pexels.com/photos/11427055/pexels-photo-11427055.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Paint & ladder work",
    beforeAfter: "Interior refresh",
    img: "https://images.pexels.com/photos/7218683/pexels-photo-7218683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    title: "Sanding & prep",
    beforeAfter: "Ready for paint",
    img: "https://images.pexels.com/photos/6473978/pexels-photo-6473978.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-amber-200">
      {/* Top trust bar */}
      <div className="w-full bg-[#0D1C37] text-[11px] font-medium tracking-wide text-white/80">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-6 py-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-amber-300">★★★★★ 5.0</span> on Google · 124 reviews
            </span>
            <span className="hidden h-3 w-px bg-white/20 md:block" />
            <span className="hidden md:inline">Licensed & Insured · Locally Owned</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon-Fri 8AM-6PM · Sat by appt</span>
            <a href="tel:2175550142" className="font-bold text-white underline-offset-4 hover:underline">
              (217) 555-0199
            </a>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Johnson's Handyman Logo" className="h-10 w-10 rounded-xl object-contain bg-[#0D1C37] p-1.5 shadow-sm" />
            <div className="leading-[0.9]">
              <p className="text-[16px] font-black tracking-tight text-[#0D1C37]">
                JOHNSON'S <span className="font-light text-slate-500">HANDYMAN</span>
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                Reliable · On Time · Done Right
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-[13.5px] font-semibold text-slate-600 md:flex">
            <a href="#services" className="hover:text-[#0D1C37]">Services</a>
            <a href="#about" className="hover:text-[#0D1C37]">About</a>
            <a href="#gallery" className="hover:text-[#0D1C37]">Gallery</a>
            <a href="#contact" className="hover:text-[#0D1C37]">Book Now</a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="rounded-full bg-[#FF7A00] px-5 py-2.5 text-[12.5px] font-black uppercase tracking-wide text-white shadow-[0_8px_20px_-10px_rgba(255,122,0,0.8)] hover:bg-[#ff8c24]"
            >
              Request Free Quote
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO with background image */}
        <section className="relative isolate overflow-hidden bg-slate-50">
          <div className="absolute inset-0">
            <img src="/hero-bg.jpg" alt="Johnson's Handyman at work" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D1C37]/95 via-[#0D1C37]/85 to-[#0D1C37]/30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(255,122,0,0.18),transparent_40%)]" />
          </div>

          <div className="relative mx-auto grid max-w-[1280px] gap-10 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24 lg:gap-14">
            {/* Left */}
            <div className="flex flex-col justify-center">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-200 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Punctual · Quick Comms · Honest Pricing
              </div>
              <h1 className="mt-6 text-4xl font-black leading-[0.95] tracking-tight text-white md:text-[58px]">
                Reliable Handyman Services.
                <br />
                <span className="text-[#FF8A3D]">Done Right, On Time,</span>
                <br />
                Every Time.
              </h1>
              <p className="mt-5 max-w-[560px] text-[15px] leading-7 text-white/75 md:text-[17px]">
                We believe your home projects should be stress-free. Whether it's a quick repair or a complete
                refresh, we bring expertise, transparency, and commitment to quality — your local go-to team.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF7A00] px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-xl hover:bg-[#ff8c24]"
                >
                  Request a Free Quote
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#0D1C37]">→</span>
                </a>
                <a
                  href="tel:2175550199"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur hover:bg-white/15"
                >
                  Call Now: (217) 555-0199
                </a>
              </div>

              {/* Trust badges */}
              <div className="mt-10 grid max-w-[520px] grid-cols-3 gap-3">
                {[
                  { l: "On-Time", d: "Arrival window" },
                  { l: "Clear Timeline", d: "No ghosting" },
                  { l: "5-Star Rated", d: "Verified reviews" },
                ].map((b) => (
                  <div key={b.l} className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur">
                    <p className="text-[13px] font-bold text-white">{b.l}</p>
                    <p className="text-[11px] text-white/60">{b.d}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right card - How it works */}
            <div className="relative">
              <div className="rounded-[26px] bg-white/10 p-2 backdrop-blur-xl ring-1 ring-white/20 md:ml-auto md:max-w-[440px]">
                <div className="rounded-[20px] bg-white p-7 shadow-2xl">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-500">How We Work</h2>
                    <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-amber-300">Fast Response</span>
                  </div>

                  <div className="mt-6 space-y-6">
                    {process.map((p) => (
                      <div key={p.step} className="flex gap-4">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0D1C37] text-[11px] font-black text-white">
                          {p.step}
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-slate-900">{p.title}</p>
                          <p className="mt-1 text-[13px] leading-5 text-slate-600">{p.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 rounded-2xl bg-[#FFF4EB] p-4 ring-1 ring-[#FFD5B0]">
                    <p className="text-[12px] font-bold text-[#7A3D12]">Need it today?</p>
                    <p className="mt-1 text-[13px] leading-5 text-[#7A3D12]/80">
                      Most small jobs get a same-day callback. Upload a photo below for an instant ballpark.
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 py-3 text-[12px] font-bold uppercase tracking-wide text-white hover:bg-black"
                  >
                    Book in 60 Seconds
                  </a>
                </div>
              </div>

              {/* Floating stat */}
              <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl md:flex md:items-center md:gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-lg">✓</div>
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-widest text-slate-500">Jobs done</p>
                  <p className="text-[15px] font-black text-slate-900">1,248 · 98% on-time</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="inline-flex rounded-full bg-[#0D1C37] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Services · We Handle It All
              </div>
              <h2 className="mt-4 max-w-[560px] text-3xl font-black leading-[1.05] tracking-tight text-slate-900 md:text-[40px]">
                Straightforward services, clearly priced, expertly done.
              </h2>
            </div>
            <p className="max-w-[380px] text-[14px] leading-6 text-slate-600">
              Painting, door installs, general repairs and more. One team, one call, no running around for
              specialists.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-[20px] border border-slate-200 bg-white p-6 transition hover:border-[#0D1C37] hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]"
              >
                <div className="flex items-start justify-between">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-50 text-[18px] ring-1 ring-slate-200">
                    {s.icon}
                  </div>
                  <span className="rounded-full bg-[#FFF4EB] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#FF7A00] ring-1 ring-orange-200">
                    Popular
                  </span>
                </div>
                <h3 className="mt-5 text-[17px] font-black text-[#0D1C37]">{s.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-5 text-slate-500">{s.desc}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-[13px] text-slate-700">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-[7px] h-1 w-1 rounded-full bg-[#FF7A00]" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-[#F6F7F9] py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.28em] text-[#FF7A00]">About Johnson's</p>
                <h2 className="mt-3 text-3xl font-black leading-[1.05] text-[#0D1C37] md:text-[38px]">
                  The neighbor you can trust with your home.
                </h2>
                <p className="mt-5 max-w-[560px] text-[15px] leading-7 text-slate-600">
                  At Johnson's Handyman Services, we believe your home projects should be stress-free. Whether
                  it's a quick repair or a complete refresh, we bring expertise, transparency, and a commitment to
                  quality to every job. We're proud to be your local go-to team — delivering prompt service, clear
                  timelines, and work that stands the test of time.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { num: "15+ Yrs", label: "Local experience" },
                    { num: "100%", label: "Clean-up guarantee" },
                    { num: "<2hr", label: "Avg. response time" },
                  ].map((stat) => (
                    <div key={stat.num} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                      <p className="text-[18px] font-black text-[#0D1C37]">{stat.num}</p>
                      <p className="text-[12px] text-slate-500">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#0D1C37] px-4 py-2 text-xs font-bold text-white">Punctual & Communicative</span>
                  <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700">Honest Pricing</span>
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800">High-Quality Finish</span>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl">
                  <img
                    src="https://images.pexels.com/photos/7218683/pexels-photo-7218683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000"
                    alt="Johnson's team at work"
                    className="h-[420px] w-full object-cover"
                  />
                  <div className="grid grid-cols-2 gap-px bg-slate-200">
                    <div className="bg-white p-5">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Promise</p>
                      <p className="mt-1 text-[13px] font-semibold text-slate-900">We treat your home like our own.</p>
                    </div>
                    <div className="bg-[#0D1C37] p-5">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-amber-300">Owner</p>
                      <p className="mt-1 text-[13px] font-semibold text-white">Johnson — lead craftsman on every job</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-5 -left-5 hidden rounded-2xl bg-[#FF7A00] px-5 py-3 text-white shadow-lg md:block">
                  <p className="text-[11px] font-bold uppercase tracking-widest">Booked today</p>
                  <p className="text-sm font-black">Next slot: Tomorrow 9AM</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-[1280px] px-6 py-20 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-slate-500">Proof, Not Promises</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#0D1C37] md:text-[36px]">Before → After you can see.</h2>
            </div>
            <p className="max-w-[420px] text-[14px] leading-6 text-slate-600">
              Real jobs from around town. No stock photos — just clean, documented finishes.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g) => (
              <div key={g.title} className="group overflow-hidden rounded-[20px] border border-slate-200 bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img src={g.img} alt={g.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute left-3 top-3 rounded-full bg-[#0D1C37]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">
                    {g.beforeAfter}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-[13.5px] font-bold text-slate-900">{g.title}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA / Contact */}
        <section id="contact" className="bg-[#0D1C37] py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-300 ring-1 ring-white/15">
                  Highest-Value Action: Get a Quote + Photo Upload
                </div>
                <h2 className="mt-5 text-3xl font-black leading-[0.95] md:text-[44px]">
                  Want a fast price? <br />
                  <span className="text-[#FF8A3D]">Tell us the details.</span>
                </h2>
                <p className="mt-4 max-w-[520px] text-[15px] leading-6 text-white/70">
                  Low-friction quote. Takes 60 seconds. We ask for Project Details and Best Time to Call so we don't
                  chase you at the wrong time.
                </p>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="mt-8 space-y-4 rounded-[24px] bg-white p-6 text-slate-900 shadow-2xl md:p-7"
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-600">
                      Full Name
                      <input
                        required
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-[14px] outline-none focus:border-[#0D1C37] focus:ring-2 focus:ring-[#0D1C37]/10"
                        placeholder="John Doe"
                      />
                    </label>
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-600">
                      Phone *
                      <input
                        required
                        type="tel"
                        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-[14px] outline-none focus:border-[#0D1C37] focus:ring-2 focus:ring-[#0D1C37]/10"
                        placeholder="(555) 123-4567"
                      />
                    </label>
                  </div>

                  <label className="text-[11px] font-black uppercase tracking-widest text-slate-600">
                    Project Details *
                    <textarea
                      required
                      className="mt-2 min-h-[110px] w-full rounded-xl border border-slate-200 px-4 py-3 text-[14px] outline-none focus:border-[#0D1C37] focus:ring-2 focus:ring-[#0D1C37]/10"
                      placeholder="Example: Paint 12x14 bedroom, patch 2 holes, install 1 interior door. House built 1998."
                    />
                  </label>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-600">
                      Best Time to Call *
                      <select className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[14px] outline-none focus:border-[#0D1C37] focus:ring-2 focus:ring-[#0D1C37]/10">
                        <option>Morning (8am-12pm)</option>
                        <option>Afternoon (12pm-5pm)</option>
                        <option>Evening (5pm-8pm)</option>
                        <option>Anytime</option>
                      </select>
                    </label>
                    <label className="text-[11px] font-black uppercase tracking-widest text-slate-600">
                      Upload Photo (optional, recommended)
                      <input
                        type="file"
                        accept="image/*"
                        className="mt-2 w-full rounded-xl border border-dashed border-amber-300 bg-amber-50/60 px-4 py-[11px] text-[12px] file:mr-2 file:rounded-full file:border-0 file:bg-[#0D1C37] file:px-3 file:py-1 file:text-[11px] file:font-bold file:text-white"
                      />
                    </label>
                  </div>

                  <button className="w-full rounded-full bg-[#FF7A00] py-4 text-[13px] font-black uppercase tracking-wide text-white shadow-lg hover:bg-[#ff8c24]">
                    Request Free Quote →
                  </button>

                  <p className="text-center text-[11px] text-slate-500">
                    We reply within 2 hours during business hours. No spam — just a clear estimate.
                  </p>
                </form>
              </div>

              <div className="space-y-5">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur">
                  <h3 className="text-[13px] font-black uppercase tracking-widest text-white/60">Why Johnson's</h3>
                  <div className="mt-5 space-y-4 text-[13.5px] leading-6 text-white/80">
                    <p>✓ <span className="font-bold text-white">Punctuality matters:</span> We text before arrival.</p>
                    <p>✓ <span className="font-bold text-white">Quick coms:</span> Photos, updates, no ghosting.</p>
                    <p>✓ <span className="font-bold text-white">Honest pricing:</span> Written scope before we start.</p>
                  </div>
                  <div className="mt-6 rounded-xl bg-white p-4 text-slate-900">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Testimonial</p>
                    <p className="mt-2 text-[13px] leading-5">
                      “Showed up early, explained everything, finished the door install perfectly. Feels like a neighbor
                      you can trust.”
                    </p>
                    <p className="mt-2 text-[11px] font-bold text-slate-500">— Local homeowner, 5★ Google Review</p>
                  </div>
                </div>

                <div className="rounded-[24px] bg-white p-6 text-slate-900 shadow-xl">
                  <h3 className="text-[14px] font-black">Contact & Hours</h3>
                  <div className="mt-4 space-y-3 text-[13px]">
                    <p>
                      <span className="text-slate-500">Phone:</span>{" "}
                      <a href="tel:2175550199" className="font-black text-[#0D1C37]">
                        (217) 555-0199
                      </a>
                    </p>
                    <p>
                      <span className="text-slate-500">Email:</span>{" "}
                      <span className="font-semibold">hello@johnsonshandyman.com</span>
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-2 text-[12px]">
                      <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                        <p className="font-bold text-slate-500">Mon-Fri</p>
                        <p className="font-black text-slate-900">8AM - 6PM</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                        <p className="font-bold text-slate-500">Saturday</p>
                        <p className="font-black text-slate-900">By Appointment</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 overflow-hidden rounded-xl ring-1 ring-slate-200">
                    <iframe
                      className="h-[200px] w-full"
                      loading="lazy"
                      title="Service area"
                      src="https://maps.google.com/maps?q=Champaign%2C%20IL&t=&z=11&ie=UTF8&iwloc=&output=embed"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10 text-center text-[12px] text-slate-500">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-6 md:flex-row">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="logo" className="h-6 w-6 rounded bg-[#0D1C37] p-1" />
            <span className="font-bold text-slate-900">Johnson's Handyman Services</span>
            <span>· Dependable, approachable, highly efficient</span>
          </div>
          <span>© 2026 · Stress-free home projects · Built for speed & trust</span>
        </div>
      </footer>
    </div>
  );
}
