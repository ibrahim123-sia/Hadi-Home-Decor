import React from 'react';
import { Link } from 'react-router-dom';

const AboutUsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#faf8f5]">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-2">Our Heritage & Craft</p>
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-6">About Hadi Decor</h1>
        <div className="w-24 h-1 bg-gold-500 mx-auto mb-8 rounded-full"></div>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
          Transforming Pakistani homes with royal K9 crystal Jhomars, antique brass Fanuse, natural Italian marble center tables, and bespoke interior accents.
        </p>
      </div>

      {/* Who We Are Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div className="order-2 md:order-1">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-600">Established in Lahore, Pakistan</span>
          <h2 className="text-3xl font-serif font-bold text-slate-900 my-4">Elevating Pakistani Interiors</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Hadi Decor was born out of a passion to bring regal grandeur and contemporary elegance into homes across Pakistan. We specialize in handcrafted lighting fixtures and luxury accent furniture designed to withstand decades of admiring glances.
          </p>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Each crystal chandelier, brass Fanuse lantern, and marble tabletop is hand-inspected by master artisans. We combine traditional metalworking techniques with modern LED technology to offer pieces that are both breathtaking and energy-efficient.
          </p>
          <Link 
            to="/collections/all" 
            className="inline-block bg-gold-500 hover:bg-gold-600 text-slate-950 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-gold-glow"
          >
            Explore Masterpiece Collection
          </Link>
        </div>
        <div className="order-1 md:order-2 bg-slate-900 h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-gold-500/20 relative">
          <img 
            src="/images/hadi/1.jpeg" 
            alt="Hadi Decor Showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d]/80 via-transparent to-transparent" />
        </div>
      </div>

      {/* Values Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="bg-white p-8 rounded-2xl border border-gold-500/15 shadow-luxury hover:border-gold-500/50 transition-all duration-300">
          <div className="text-gold-500 font-serif text-3xl font-bold mb-4">01</div>
          <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Authentic K9 Crystals</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            We use precision-cut optical K9 crystal prisms that refract light into vibrant rainbow hues, turning any room into a luminous palace.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gold-500/15 shadow-luxury hover:border-gold-500/50 transition-all duration-300">
          <div className="text-gold-500 font-serif text-3xl font-bold mb-4">02</div>
          <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Crate Protective Packaging</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Every fragile glass and marble item is packed in custom cushioned wooden crates ensuring 100% damage-free delivery anywhere in Pakistan.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gold-500/15 shadow-luxury hover:border-gold-500/50 transition-all duration-300">
          <div className="text-gold-500 font-serif text-3xl font-bold mb-4">03</div>
          <h3 className="text-lg font-serif font-bold text-slate-900 mb-3">Lifetime Rust Resistance</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our brass and steel frames undergo multi-layer electroplating and lacquering to resist oxidation and discoloration over years of use.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
