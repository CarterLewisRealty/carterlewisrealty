export default function CarterLewisLuxuryRealty() {
  return (
    <div className="min-h-screen bg-[#07192d] text-white font-sans overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-black/65" />

        <header className="absolute top-0 left-0 right-0 z-20 px-10 py-6 flex items-center justify-between border-b border-white/10 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <img
              src="/mnt/data/Logo1.png"
              alt="Carter Lewis Realty"
              className="h-16 w-auto"
            />
          </div>

          <nav className="hidden md:flex gap-8 text-sm tracking-[0.2em] uppercase text-white/80">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#properties" className="hover:text-white transition">Properties</a>
            <a href="#investments" className="hover:text-white transition">Investments</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>
        </header>

        <div className="relative z-10 max-w-5xl px-8 text-center">
          <p className="uppercase tracking-[0.5em] text-sm text-[#d8b55b] mb-6">
            Multifamily Apartment Investment Specialists
          </p>

          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8 tracking-wide">
            Elevating Commercial
            <span className="block text-[#d8b55b]">Real Estate Investments</span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed mb-10">
            Specializing in multifamily apartment complexes, strategic acquisitions, and premium investment opportunities designed for sophisticated real estate investors.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button className="bg-[#d8b55b] hover:bg-[#caa041] transition text-black px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase font-semibold shadow-2xl">
              View Properties
            </button>

            <button className="border border-white/30 hover:border-[#d8b55b] hover:text-[#d8b55b] transition px-10 py-4 rounded-full text-sm tracking-[0.2em] uppercase">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-24 px-8 md:px-20 bg-gradient-to-b from-[#07192d] to-[#0b223c]"
      >
        <div className="grid lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
          <div>
            <p className="uppercase tracking-[0.4em] text-[#d8b55b] text-sm mb-5">
              About Carter Lewis Realty
            </p>

            <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
              Multifamily Apartment
              <span className="block text-[#d8b55b]">Investment Expertise</span>
            </h2>

            <div className="space-y-6 text-white/70 leading-8 text-lg mb-8">
              <p>
                Carter Lewis is a driven and relationship-focused commercial real
                estate professional with a background built on discipline,
                competition, and leadership. A graduate of Ottawa University
                Arizona with a degree in Business, Carter earned a golf
                scholarship and was recognized as Conference Player of the Year
                during his collegiate career.
              </p>

              <p>
                His experience as a student-athlete helped shape the work ethic,
                focus, and competitive mindset he now brings to the commercial
                real estate industry. Carter is passionate about building
                long-term relationships and delivering a client experience rooted
                in trust, communication, and consistency.
              </p>

              <p>
                His strengths include customer loyalty and creating meaningful
                connections that help clients feel confident throughout every
                step of the process. He approaches business with professionalism,
                energy, and a genuine commitment to helping others succeed.
              </p>

              <p>
                Outside of work, Carter has a strong passion for golf and hockey.
                Whether on the course, at the rink, or working with clients, he
                values teamwork, dedication, and continuous improvement in
                everything he does.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-white/10">
              <div>
                <h3 className="text-4xl font-light text-[#d8b55b] mb-2">$50M+</h3>
                <p className="text-white/60 uppercase tracking-[0.2em] text-xs">
                  Investment Volume
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-light text-[#d8b55b] mb-2">100+</h3>
                <p className="text-white/60 uppercase tracking-[0.2em] text-xs">
                  Commercial Deals
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-[#d8b55b]/20 blur-3xl rounded-full" />

            <img
              src="/mnt/data/Headshot.jpg"
              alt="Carter Lewis"
              className="relative z-10 rounded-[2rem] shadow-2xl border border-white/10 max-w-md w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section
        id="properties"
        className="py-24 px-8 md:px-20 bg-[#061321]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <p className="uppercase tracking-[0.4em] text-[#d8b55b] text-sm mb-4">
                Featured Opportunities
              </p>

              <h2 className="text-4xl md:text-5xl font-light leading-tight">
                Featured Multifamily
                <span className="block text-[#d8b55b]">Investment Opportunities</span>
              </h2>
            </div>

            <button className="border border-white/20 px-8 py-3 rounded-full uppercase tracking-[0.2em] text-sm hover:border-[#d8b55b] hover:text-[#d8b55b] transition">
              Explore Portfolio
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Luxury Multifamily Community',
                image:
                  'https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Class A Apartment Complex',
                image:
                  'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Premier Multifamily Asset',
                image:
                  'https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((property, index) => (
              <div
                key={index}
                className="group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden hover:-translate-y-2 transition duration-500"
              >
                <div className="overflow-hidden h-72">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-light mb-4">{property.title}</h3>

                  <p className="text-white/60 leading-7 mb-6">
                    Premium investment opportunity located within a high-growth
                    commercial market with exceptional long-term upside.
                  </p>

                  <button className="text-[#d8b55b] uppercase tracking-[0.2em] text-sm hover:tracking-[0.3em] transition-all">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT SECTION */}
      <section
        id="investments"
        className="py-24 px-8 md:px-20 bg-gradient-to-r from-[#07192d] to-[#102a46]"
      >
        <div className="max-w-6xl mx-auto text-center">
          <p className="uppercase tracking-[0.4em] text-[#d8b55b] text-sm mb-5">
            Investment Strategy
          </p>

          <h2 className="text-4xl md:text-6xl font-light leading-tight mb-10">
            Institutional-Level Multifamily
            <span className="block text-[#d8b55b]">Investment Solutions</span>
          </h2>

          <p className="text-lg text-white/70 leading-8 max-w-4xl mx-auto mb-14">
            Our investment philosophy focuses on identifying high-performing
            commercial assets in growth-driven markets while delivering premium
            service and sophisticated advisory solutions to investors and
            stakeholders.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'Acquisitions',
              'Development',
              'Multifamily Investments',
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-[2rem] p-10 backdrop-blur-md"
              >
                <h3 className="text-2xl font-light mb-4 text-[#d8b55b]">
                  {item}
                </h3>

                <p className="text-white/65 leading-7">
                  Strategic commercial real estate solutions built for long-term
                  portfolio growth and investment performance.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-24 px-8 md:px-20 bg-[#050d18]"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="uppercase tracking-[0.4em] text-[#d8b55b] text-sm mb-5">
            Connect With Us
          </p>

          <h2 className="text-4xl md:text-6xl font-light mb-8 leading-tight">
            Start Your Next
            <span className="block text-[#d8b55b]">Commercial Investment</span>
          </h2>

          <p className="text-white/65 text-lg max-w-3xl mx-auto leading-8 mb-12">
            Contact Carter Lewis Realty Investments to discuss acquisition
            opportunities, strategic partnerships, and premium commercial real
            estate solutions.
          </p>

          <div className="mb-12 space-y-4 text-center">
            <p className="text-white/80 text-lg tracking-wide">
              <span className="text-[#d8b55b] font-semibold">Office:</span> 7150 East Camelback Road, Suite 425, Scottsdale, AZ 85251
            </p>

            <p className="text-white/80 text-lg tracking-wide">
              <span className="text-[#d8b55b] font-semibold">Phone:</span> (406) 899-1048
            </p>

            <p className="text-white/80 text-lg tracking-wide">
              <span className="text-[#d8b55b] font-semibold">Email:</span> carter.lewis@orionprop.com
            </p>
          </div>

          <div className="mt-14 rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
            <iframe
              title="Google Maps Location"
              src="https://www.google.com/maps?q=7150+East+Camelback+Road+Suite+425+Scottsdale+AZ+85251&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">
            <button className="bg-[#d8b55b] hover:bg-[#c8a34a] transition text-black px-10 py-4 rounded-full uppercase tracking-[0.2em] text-sm font-semibold">
              Contact Now
            </button>

            <button className="border border-white/20 hover:border-[#d8b55b] hover:text-[#d8b55b] transition px-10 py-4 rounded-full uppercase tracking-[0.2em] text-sm">
              View Listings
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-8 md:px-20 bg-[#040a13] text-center">
        <img
          src="/mnt/data/Logo1.png"
          alt="Carter Lewis Realty"
          className="h-16 mx-auto mb-6"
        />

        <p className="text-white/40 text-sm tracking-[0.2em] uppercase">
          CarterLewisRealty.com
        </p>
      </footer>
    </div>
  );
}
