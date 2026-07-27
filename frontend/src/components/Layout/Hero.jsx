import React from 'react'
import { Link } from 'react-router-dom'
import { HiSparkles, HiArrowRight } from 'react-icons/hi2'

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0f141d]">
      {/* Background Image with Dark & Gold Overlay */}
      <div className="relative w-full h-[75vh] min-h-[550px] max-h-[850px]">
        <img 
          src="/images/hero-main.jpg" 
          alt="Hadi Decor Luxury Home & Interior Lighting" 
          className="w-full h-full object-cover object-center opacity-50 scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Multi-layered luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f141d] via-[#0f141d]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d] via-transparent to-black/40" />
      </div>

      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs tracking-widest uppercase font-semibold mb-6 backdrop-blur-sm shadow-sm">
              <HiSparkles className="w-3.5 h-3.5 text-gold-400" />
              <span>Royal Pakistani Interiors</span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-[1.1] tracking-tight">
              Transform Your Space With <span className="gold-gradient-text italic font-normal">Timeless Luxury</span>
            </h1>
            
            {/* Subheading */}
            <p className="text-base md:text-lg text-gray-300 mb-8 max-w-xl font-sans font-light leading-relaxed">
              Explore Pakistan's most exclusive collection of Crystal Jhomars, Antique Fanuse lanterns, Italian Marble tables, and designer wall accents crafted for regal homes.
            </p>
            
            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link 
                to="/collections/all?category=Chandeliers %26 Jhomar" 
                className="gold-gradient-bg hover:opacity-95 text-slate-950 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-gold-glow flex items-center justify-center gap-2 group"
              >
                <span>Shop Jhomar & Fanuse</span>
                <HiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link 
                to="/collections/all?category=Fancy Tables" 
                className="bg-white/5 hover:bg-white/15 text-white px-8 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-300 border border-gold-500/30 hover:border-gold-400 text-center backdrop-blur-sm"
              >
                Browse Fancy Tables
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gold-500/20 max-w-lg">
              <div>
                <p className="font-serif text-2xl font-bold text-gold-300">100%</p>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">Safe Delivery</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold-300">500+</p>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">Premium Items</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-gold-300">PKR</p>
                <p className="text-[11px] text-gray-400 uppercase tracking-wider">Best Prices</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero