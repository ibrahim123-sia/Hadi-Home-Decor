import React from 'react'
import { Link } from 'react-router-dom'

const FeaturedCollection = () => {
  return (
    <section className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]'>
      <div className='max-w-7xl mx-auto flex flex-col lg:flex-row items-center bg-[#0f141d] rounded-3xl overflow-hidden shadow-2xl border border-gold-500/20'>
        {/* Text Content */}
        <div className='lg:w-1/2 p-8 md:p-12 lg:p-16 text-center lg:text-left'>
          <span className='inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold-400 mb-3'>
            Modern Royal Collection
          </span>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 leading-tight'>
            Crafted For Homes That <span className='gold-gradient-text italic font-normal'>Command Respect</span>
          </h2>
          <p className='text-base md:text-lg text-gray-300 mb-8 max-w-lg mx-auto lg:mx-0 font-light leading-relaxed'>
            From natural Italian Carrara marble center tables to hand-welded gold leaf side stands, every piece in our collection is an investment in timeless architectural beauty.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
            <Link 
              to="/collections/all?category=Fancy Tables" 
              className='gold-gradient-bg hover:opacity-95 text-slate-950 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-gold-glow text-center'
            >
              Explore Fancy Tables
            </Link>
            <Link 
              to="/collections/all?category=Chandeliers %26 Jhomar" 
              className='border border-gold-500/40 text-gold-300 hover:bg-gold-500/10 px-8 py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider transition-all duration-300 text-center'
            >
              View Jhomar & Fanuse
            </Link>
          </div>
        </div>

        {/* Image Content */}
        <div className='lg:w-1/2 h-[400px] md:h-[500px] w-full relative overflow-hidden'>
          <img 
            src="/images/hadi/6.jpeg" 
            alt="Hadi Decor Featured Italian Marble Table" 
            className='w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000 ease-out'
            loading='lazy'
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f141d] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0f141d] lg:via-transparent lg:to-transparent" />
        </div>
      </div>
    </section>
  )
}

export default FeaturedCollection