import React from 'react';
import { Link } from 'react-router-dom';
import { HiSparkles, HiShieldCheck, HiTruck, HiSparkles as HiStar } from 'react-icons/hi2';

const FeaturesPage = () => {
  const features = [
    {
      icon: <HiSparkles className="w-8 h-8 text-gold-500" />,
      title: "Royal Pakistani Artistry",
      description: "Handcrafted Jhomars, Fanuse lanterns, and marble accent tables designed to add regal elegance to every corner of your home."
    },
    {
      icon: <HiTruck className="w-8 h-8 text-gold-500" />,
      title: "Crate-Protected Shipping",
      description: "Custom wooden-crate packaging engineered to protect crystal glass and marble slabs during nationwide shipping in Pakistan."
    },
    {
      icon: <HiShieldCheck className="w-8 h-8 text-gold-500" />,
      title: "Cash On Delivery & Inspection",
      description: "Convenient payment options with Cash on Delivery available across all major Pakistani cities."
    },
    {
      icon: <HiStar className="w-8 h-8 text-gold-500" />,
      title: "Premium Material Guarantee",
      description: "High-grade optical K9 crystals, rust-resistant electroplated brass, and heat-treated natural Italian marble slabs."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#faf8f5]">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-2">Why Choose Us</p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">The Hadi Decor Advantage</h1>
        <div className="w-20 h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-slate-600 text-sm max-w-2xl mx-auto">
          Discover why discerning homeowners and interior designers across Pakistan trust Hadi Decor for luxury living.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-8 rounded-2xl border border-gold-500/15 shadow-luxury flex gap-6 items-start">
            <div className="p-4 bg-gold-500/10 rounded-2xl flex-shrink-0">
              {f.icon}
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-2">{f.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{f.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center bg-[#0f141d] text-white p-12 rounded-3xl border border-gold-500/30">
        <h2 className="text-3xl font-serif font-bold mb-4">Ready To Elevate Your Interior?</h2>
        <p className="text-gray-300 text-sm max-w-xl mx-auto mb-8 font-light">
          Browse our curated catalog of Jhomars, Fanuse lanterns, marble tables, and decorative accessories today.
        </p>
        <Link 
          to="/collections/all"
          className="inline-block bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-gold-glow"
        >
          Shop Entire Catalog
        </Link>
      </div>
    </div>
  );
};

export default FeaturesPage;