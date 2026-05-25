import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  HeartHandshake,
  MapPin,
  MessageCircle,
  PawPrint,
  Phone,
  Scissors,
  ShieldPlus,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
} from 'lucide-react'

const clinic = {
  name: 'Fur O Feathers',
  city: 'Kolkata',
  area: 'Kasba / Rajdanga',
  founder: 'Mr. Gopal Bhaumik',
  phoneDisplay: '+91 9230092000',
  phoneLink: 'tel:+919230092000',
  landlineDisplay: '033 3544 7757',
  email: 'furofeathers@gmail.com',
  emailLink: 'mailto:furofeathers@gmail.com',
  whatsapp: 'https://wa.me/919230092000',
  instagram: 'https://instagram.com/fur_o_feathers',
  maps: 'https://www.google.com/maps/search/?api=1&query=Fur+O+Feathers+Kolkata',
  mapEmbed: 'https://www.google.com/maps?q=Fur%20O%20Feathers%20Kolkata&output=embed',
  hours: 'Monday to Sunday · 8 AM to 10 PM',
}

const trustSignals = [
  'Multi-specialty pet hospital',
  'Dog, cat, and bird care',
  'Emergency-friendly contact path',
]

const focusStats = [
  {
    label: 'Primary goal',
    value: 'More bookings',
    note: 'A sharper landing-page structure for routine care, grooming, and high-intent local traffic.',
  },
  {
    label: 'Conversion lever',
    value: 'WhatsApp + Call',
    note: 'Urgent and routine enquiries get separate action paths so pet owners do not hesitate.',
  },
  {
    label: 'Brand direction',
    value: 'Trust-first',
    note: 'Cleaner hierarchy, doctor-led confidence, and softer premium cues for worried pet parents.',
  },
]

const pathways = [
  {
    title: 'Need urgent pet care?',
    text: 'Push emergency visitors into an instant call path with a visible backup option for WhatsApp triage.',
    points: ['Emergency CTA above the fold', 'Fast phone-first handling', 'Less friction for anxious pet parents'],
    button: 'Call Emergency Desk',
    href: clinic.phoneLink,
    style: 'path-card-emergency',
  },
  {
    title: 'Planning a routine visit?',
    text: 'Guide pet parents into the right service bucket first, then make booking or consultation feel simple.',
    points: ['Clear service categories', 'Appointment-led flow', 'Better paid campaign conversion'],
    button: 'Book Appointment',
    href: '#booking',
    style: 'path-card-routine',
  },
]

const services = [
  {
    icon: Stethoscope,
    title: 'Veterinary consultations',
    text: 'General checkups, condition-based visits, and treatment guidance positioned with more confidence and clarity.',
  },
  {
    icon: Syringe,
    title: 'Preventive and diagnostic care',
    text: 'Vaccination, routine wellness, testing, and follow-up services grouped so pet parents can find the right care faster.',
  },
  {
    icon: Scissors,
    title: 'Grooming and wellness',
    text: 'A cleaner showcase for grooming, pet spa, and ongoing wellness support that feels premium instead of scattered.',
  },
  {
    icon: ShieldPlus,
    title: 'Emergency and aftercare support',
    text: 'A dedicated contact route for urgent cases plus visible reassurance around compassionate handling and next steps.',
  },
]

const bookingSteps = [
  {
    title: 'Choose care type',
    text: 'Separate emergency, consultation, grooming, and wellness so visitors reach the right action without guessing.',
  },
  {
    title: 'Share pet details',
    text: 'Collect just enough information to confirm a slot quickly on mobile-first traffic.',
  },
  {
    title: 'Confirm by call or WhatsApp',
    text: 'Keep the final step human and fast, which suits local intent and ad-driven enquiries.',
  },
]

const testimonials = [
  {
    quote:
      'I am very satisfied with the service of Fur-o-Feather. I always opt for their grooming services as they know exactly what they are doing.',
    author: 'Giriraj Singh',
  },
  {
    quote:
      'Very passionate people and very happy with their service. I always take both my dogs here. Keep it up!',
    author: 'Swati Gupta',
  },
]

const faqs = [
  {
    question: 'What makes this mockup different from the current site?',
    answer:
      'It gives Fur O Feathers stronger service hierarchy, clearer doctor-and-care trust signals, and a simpler booking path for paid and local traffic.',
  },
  {
    question: 'How does the page help emergency cases convert faster?',
    answer:
      'The design surfaces an urgent-care route early, keeps the clinic number visible, and adds a backup WhatsApp path for quick triage.',
  },
  {
    question: 'Can this support grooming and wellness campaigns too?',
    answer:
      'Yes. Grooming and wellness are positioned as distinct entry points so landing pages or ads can send visitors into the right section cleanly.',
  },
]

function App() {
  return (
    <div className="site-shell overflow-hidden text-[var(--ink)]">
      <div className="page-aura" aria-hidden="true" />

      <header className="relative z-20 px-4 pt-4 sm:px-6 lg:px-10">
        <nav className="nav-shell mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="brand-mark">
              <PawPrint className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-heading text-lg leading-none">{clinic.name}</span>
              <span className="block text-xs uppercase tracking-[0.28em] text-[var(--muted)]">
                Multi-specialty pet care in {clinic.city}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-2 text-sm text-[var(--muted)] md:flex">
            <a href="#services" className="nav-link">
              Services
            </a>
            <a href="#team" className="nav-link">
              Trust
            </a>
            <a href="#booking" className="nav-link">
              Booking
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </div>

          <a
            href={clinic.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark btn-compact text-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-white" />
            <span className="text-white">WhatsApp</span>
          </a>
        </nav>
      </header>

      <main className="relative z-10">
        <section id="home" className="px-4 pb-14 pt-8 sm:px-6 lg:px-10 lg:pb-20">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
            <div>
              <span className="eyebrow">
                <BadgeCheck className="h-4 w-4" />
                Conversion-focused website concept
              </span>

              <h1 className="mt-6 max-w-4xl font-heading text-5xl leading-[0.92] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                Trusted multi-specialty pet care in Kolkata, designed to feel calmer and book faster.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                This mockup turns Fur O Feathers into a more modern, trust-rich, appointment-led
                experience for pet owners who need veterinary care, grooming, diagnostics, or urgent
                support without confusion.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#booking" className="btn btn-primary">
                  Book Appointment
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </a>
                <a
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Consultation
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-[var(--muted)]">
                {trustSignals.map((item) => (
                  <span key={item} className="info-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <article className="mini-card">
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Location</p>
                  <p className="mt-3 font-heading text-2xl">{clinic.area}</p>
                </article>
                <article className="mini-card">
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Hours</p>
                  <p className="mt-3 font-heading text-2xl">8 AM to 10 PM</p>
                </article>
                <article className="mini-card">
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Primary CTA</p>
                  <p className="mt-3 font-heading text-2xl">Book Appointment</p>
                </article>
              </div>
            </div>

            <div className="relative">
              <div className="image-glow image-glow-left" aria-hidden="true" />
              <div className="image-glow image-glow-right" aria-hidden="true" />

              <div className="hero-frame">
                <div className="hero-photo-grid">
                  <img
                    src="https://images.pexels.com/photos/6235664/pexels-photo-6235664.jpeg?auto=compress&cs=tinysrgb&w=1400"
                    alt="Veterinarian caring for a dog in a bright clinic"
                    className="hero-photo hero-photo-main"
                  />
                  <img
                    src="https://images.pexels.com/photos/6816859/pexels-photo-6816859.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Pet owner with a cat during a clinic visit"
                    className="hero-photo hero-photo-side"
                  />
                </div>

                <div className="hero-overlay top-5 left-5 max-w-[15rem]">
                  <span className="block text-xs uppercase tracking-[0.26em] text-white/72">
                    Emotional goal
                  </span>
                  <span className="mt-2 block font-heading text-2xl text-white">
                    Caring, premium, and reassuring
                  </span>
                </div>

                <div className="hero-overlay bottom-5 right-5 max-w-[18rem]">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[var(--accent)] text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-white/70">
                        Emergency support
                      </p>
                      <p className="mt-2 text-sm leading-7 text-white/88">
                        Strong call-first handling with WhatsApp backup for worried pet parents on
                        mobile.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <article className="glass-card">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--primary)] text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">
                        Local trust
                      </p>
                      <p className="mt-1 font-heading text-2xl">Kolkata-ready contact flow</p>
                    </div>
                  </div>
                </article>

                <article className="glass-card bg-[var(--warm)]">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[var(--accent)]">
                      <Clock3 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">
                        Founder-led signal
                      </p>
                      <p className="mt-1 font-heading text-2xl">{clinic.founder}</p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-8 grid max-w-7xl gap-4 md:grid-cols-3">
            {focusStats.map((item) => (
              <article key={item.label} className="glass-card">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">{item.label}</p>
                <p className="mt-3 font-heading text-4xl leading-none">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="px-4 py-6 sm:px-6 lg:px-10">
          <div className="section-shell mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="eyebrow">
                  <HeartHandshake className="h-4 w-4" />
                  Better landing-page logic
                </span>
                <h2 className="mt-5 max-w-3xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                  Separate the urgent path from the routine path so the next step feels obvious.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-[var(--muted)]">
                This structure is built for paid traffic, local search, and anxious mobile users who
                need reassurance before they decide to call or book.
              </p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              {pathways.map((item) => (
                <article key={item.title} className={`path-card ${item.style}`}>
                  <p className="text-sm uppercase tracking-[0.24em] text-current/70">{item.title}</p>
                  <p className="mt-4 max-w-xl font-heading text-3xl leading-tight">{item.text}</p>
                  <ul className="mt-5 grid gap-3 text-sm leading-7 text-current/82">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-current" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={item.href} className="btn btn-surface mt-7 self-start">
                    {item.button}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="px-4 py-14 sm:px-6 lg:px-10">
          <div className="section-shell mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="eyebrow">
                  <Sparkles className="h-4 w-4" />
                  Service hierarchy
                </span>
                <h2 className="mt-5 max-w-3xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                  Group the clinic offer around the care decisions pet owners actually make.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-[var(--muted)]">
                Veterinary care, grooming, emergency handling, and preventive services now read as
                deliberate entry points instead of scattered homepage blocks.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => {
                const Icon = service.icon

                return (
                  <article key={service.title} className="service-card">
                    <span className="grid h-14 w-14 place-items-center rounded-3xl bg-[var(--primary)] text-white shadow-[0_16px_34px_rgba(15,109,122,0.24)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-6 font-heading text-2xl leading-tight">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{service.text}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="team" className="px-4 py-4 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="glass-card bg-[var(--warm)]">
              <span className="eyebrow bg-white/80 text-[var(--accent)]">
                <BadgeCheck className="h-4 w-4" />
                Team trust section
              </span>
              <h2 className="mt-5 max-w-xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                Show the people and philosophy behind the care, not just the list of services.
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--muted)]">
                The concept introduces a stronger doctor and clinic-trust module anchored by the
                founder-led story, multi-specialty positioning, and more structured reassurance for
                first-time pet parents.
              </p>

              <div className="team-note mt-7">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">Founder signal</p>
                <p className="mt-2 font-heading text-3xl">{clinic.founder}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Positioned as the human anchor for a one-of-a-kind, all-inclusive, multi-specialty
                  pet hospital in Kolkata. A future live build can expand this block into doctor cards,
                  specialties, and consultation availability.
                </p>
              </div>

              <div className="team-points mt-5 grid gap-3">
                <div className="team-point">
                  <Star className="h-4 w-4" />
                  Premium-but-warm visual tone instead of a brochure-style layout
                </div>
                <div className="team-point">
                  <Star className="h-4 w-4" />
                  Clearer credibility for emergency, diagnostics, and grooming
                </div>
                <div className="team-point">
                  <Star className="h-4 w-4" />
                  Stronger trust block for ad traffic that lands cold on the homepage
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {testimonials.map((item) => (
                <article key={item.author} className="testimonial-card">
                  <p className="text-lg leading-8 text-[var(--ink)]">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-5 text-sm uppercase tracking-[0.24em] text-[var(--muted)]">
                    {item.author}
                  </p>
                </article>
              ))}

              <article className="testimonial-card testimonial-card-soft">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--muted)]">
                  Why this matters
                </p>
                <p className="mt-3 font-heading text-3xl">
                  Trust is a conversion feature for veterinary websites.
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  Reviews, founder story, service clarity, and a stronger emergency pathway all reduce
                  hesitation and improve booking readiness.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="booking" className="px-4 py-14 sm:px-6 lg:px-10">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.95fr]">
            <div className="booking-form-shell">
              <span className="eyebrow">
                <Clock3 className="h-4 w-4" />
                Appointment booking section
              </span>
              <h2 className="mt-5 max-w-2xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                Make appointment requests feel easy, fast, and mobile-friendly.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--muted)]">
                The form is intentionally short, service-led, and ready for paid landing-page use.
                Routine care keeps the primary CTA, while urgent visitors can break out into a faster
                contact path.
              </p>

              <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
                <label className="field-shell">
                  <span className="field-label">Pet parent name</span>
                  <input className="input-shell" type="text" placeholder="Your name" />
                </label>
                <label className="field-shell">
                  <span className="field-label">Phone number</span>
                  <input className="input-shell" type="tel" placeholder="+91" />
                </label>
                <label className="field-shell">
                  <span className="field-label">Pet type</span>
                  <select className="input-shell" defaultValue="Dog">
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Bird</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="field-shell">
                  <span className="field-label">Service needed</span>
                  <select className="input-shell" defaultValue="Veterinary consultation">
                    <option>Veterinary consultation</option>
                    <option>Emergency care</option>
                    <option>Grooming and wellness</option>
                    <option>Diagnostics</option>
                  </select>
                </label>
                <label className="field-shell md:col-span-2">
                  <span className="field-label">Preferred time or concern</span>
                  <textarea
                    className="input-shell input-shell-textarea"
                    placeholder="Tell us what your pet needs help with"
                  />
                </label>

                <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row">
                  <button type="submit" className="btn btn-primary">
                    Book Appointment
                    <ArrowRight className="btn-arrow h-4 w-4" />
                  </button>
                  <a
                    href={clinic.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Consultation
                  </a>
                </div>
              </form>
            </div>

            <div className="booking-panel">
              <div>
                <span className="eyebrow bg-white/12 text-white">
                  <HeartHandshake className="h-4 w-4" />
                  Booking UX strategy
                </span>
                <h2 className="mt-5 max-w-xl font-heading text-4xl tracking-[-0.04em] text-white sm:text-5xl">
                  Let every visitor understand what happens next.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/76">
                  The mockup makes the path explicit: choose the type of care, share a few details,
                  and confirm quickly through the clinic team.
                </p>
              </div>

              <div className="mt-7 grid gap-4">
                {bookingSteps.map((item) => (
                  <article key={item.title} className="schedule-card schedule-card-dark">
                    <p className="text-sm uppercase tracking-[0.24em] text-white/72">{item.title}</p>
                    <p className="mt-3 text-sm leading-7 text-white/86">{item.text}</p>
                  </article>
                ))}
              </div>

              <div className="emergency-inline-card mt-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--ink)]">Urgent case?</p>
                <a href={clinic.phoneLink} className="mt-2 block font-heading text-3xl text-[var(--ink)]">
                  {clinic.phoneDisplay}
                </a>
                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  Keep the emergency route one tap away for mobile visitors who cannot wait through a
                  longer form journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-8 sm:px-6 lg:px-10">
          <div className="emergency-shell mx-auto max-w-7xl px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/78">Emergency care CTA</p>
                <h2 className="mt-3 max-w-3xl font-heading text-3xl leading-tight sm:text-4xl">
                  When a pet owner feels stressed, the website should reduce delay instead of adding it.
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={clinic.phoneLink} className="btn btn-light">
                  Call Now
                </a>
                <a
                  href={clinic.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light"
                >
                  WhatsApp Consultation
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6 lg:px-10">
          <div className="section-shell mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="eyebrow">
                  <BadgeCheck className="h-4 w-4" />
                  FAQ section
                </span>
                <h2 className="mt-5 max-w-2xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                  Answer the hesitations before they turn into drop-off.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-[var(--muted)]">
                FAQs support local SEO, paid campaign quality, and confidence for pet owners who are
                still deciding whether to contact the clinic.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {faqs.map((faq) => (
                <article key={faq.question} className="faq-card">
                  <h3 className="font-heading text-2xl leading-tight">{faq.question}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 pb-16 pt-2 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-[2.4rem] border border-[var(--line)] bg-[var(--ink)] px-5 py-6 text-white shadow-[0_25px_90px_rgba(6,33,40,0.34)] sm:px-8 sm:py-8">
            <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
              <div>
                <span className="eyebrow bg-white/10 text-white">
                  <MapPin className="h-4 w-4" />
                  Contact and Google Maps integration
                </span>
                <h2 className="mt-5 max-w-xl font-heading text-4xl tracking-[-0.04em] sm:text-5xl">
                  Give local visitors every trust signal they need in one place.
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
                  This final section combines contact actions, operating hours, map visibility, and
                  locality context so Fur O Feathers feels easier to reach from search, ads, and mobile.
                </p>

                <div className="mt-7 grid gap-4">
                  <a href={clinic.phoneLink} className="contact-card">
                    <span className="block text-sm uppercase tracking-[0.24em] text-white/58">
                      Call the clinic
                    </span>
                    <span className="mt-2 block font-heading text-3xl">{clinic.phoneDisplay}</span>
                  </a>

                  <div className="contact-card">
                    <span className="block text-sm uppercase tracking-[0.24em] text-white/58">
                      Landline and hours
                    </span>
                    <span className="mt-2 block font-heading text-2xl">{clinic.landlineDisplay}</span>
                    <span className="mt-2 block text-sm text-white/72">{clinic.hours}</span>
                  </div>

                  <a
                    href={clinic.emailLink}
                    className="contact-card"
                  >
                    <span className="block text-sm uppercase tracking-[0.24em] text-white/58">
                      Email
                    </span>
                    <span className="mt-2 block break-all font-heading text-2xl">{clinic.email}</span>
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-3">
                <iframe
                  title="Fur O Feathers map"
                  src={clinic.mapEmbed}
                  className="h-[420px] w-full rounded-[1.45rem] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={clinic.maps}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-light"
                  >
                    <MapPin className="h-4 w-4" />
                    Open in Google Maps
                  </a>
                  <a
                    href={clinic.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light"
                  >
                    <Sparkles className="h-4 w-4" />
                    View Instagram
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
              <p>Concept focus: trust, service clarity, faster appointment flow, and better ad conversion.</p>
              <p>Mockup visuals use demo photography for presentation only.</p>
            </div>
          </div>
        </section>
      </main>

      <a
        href={clinic.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Start WhatsApp consultation"
      >
        <MessageCircle className="h-5 w-5" />
        WhatsApp Consultation
      </a>
    </div>
  )
}

export default App
