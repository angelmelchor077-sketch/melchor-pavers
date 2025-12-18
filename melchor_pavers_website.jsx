export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* HEADER */}
      <header className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 font-bold">MP</div>
            <h1 className="text-2xl font-bold">Melchor Pavers</h1>
          </div>
          <nav className="space-x-6 text-sm">
            <a href="#services" className="hover:text-orange-400">Services</a>
            <a href="#gallery" className="hover:text-orange-400">Gallery</a>
            <a href="#about" className="hover:text-orange-400">About</a>
            <a href="#contact" className="hover:text-orange-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Fencing, Paving & Concrete Done Right</h2>
            <p className="mb-8 text-lg text-slate-200">Durable outdoor construction you can trust — patios, driveways, fences, retaining walls, and more.</p>
            <a href="#contact" className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl shadow">Get a Free Estimate</a>
          </div>
          <div className="bg-slate-700 rounded-2xl shadow h-72 flex items-center justify-center text-slate-300">
            Logo / Hero Image
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <h3 className="text-3xl font-bold mb-12 text-center">Our Services</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[{ title: 'Fencing', desc: 'Wood, vinyl, chain-link, and custom fences.' },{ title: 'Paving', desc: 'Driveways, walkways, patios, and pavers.' },{ title: 'Concrete', desc: 'Slabs, sidewalks, foundations, stamped concrete.' },{ title: 'Retaining Walls', desc: 'Structural and decorative retaining walls.' }].map((s) => (
            <div key={s.title} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h4 className="text-xl font-semibold mb-3">{s.title}</h4>
              <p className="text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h3 className="text-3xl font-bold mb-12 text-center">Project Gallery</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="bg-slate-300 h-56 rounded-2xl shadow flex items-center justify-center text-slate-600">
                Project Image
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h3 className="text-3xl font-bold mb-6">Why Choose Melchor Pavers</h3>
        <p className="text-lg text-slate-700">We bring years of hands-on experience, quality materials, and honest pricing to every job. Our goal is long-lasting work that adds value and beauty to your property.</p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <h3 className="text-3xl font-bold mb-10 text-center">Request a Free Estimate</h3>
          <form className="grid gap-6 max-w-xl mx-auto">
            <input className="rounded-xl p-3 text-slate-900" placeholder="Name" />
            <input className="rounded-xl p-3 text-slate-900" placeholder="Phone Number" />
            <input className="rounded-xl p-3 text-slate-900" placeholder="Email" />
            <textarea className="rounded-xl p-3 text-slate-900" rows={4} placeholder="Tell us about your project"></textarea>
            <button className="bg-orange-500 hover:bg-orange-600 py-3 rounded-xl font-semibold">Send Request</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 text-center py-6">
        <p>© {new Date().getFullYear()} Melchor Pavers. All rights reserved.</p>
      </footer>
    </div>
  );
}
