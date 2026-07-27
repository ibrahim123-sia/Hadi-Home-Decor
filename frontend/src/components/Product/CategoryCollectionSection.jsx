import React from 'react'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi2'

const CategoryCollectionSection = () => {
  const categories = [
    {
      title: "Chandeliers & Jhomar",
      urdu: "فانوس و جھومر",
      subtitle: "Royal K9 Crystals & Antique Brass",
      image: "/images/hadi/1.jpeg",
      link: "/collections/all?category=Chandeliers %26 Jhomar",
      cols: "md:col-span-2 lg:col-span-2",
    },
    {
      title: "Fancy Tables",
      urdu: "فینسی ٹیبلز",
      subtitle: "Italian Marble & Gold Frames",
      image: "/images/hadi/6.jpeg",
      link: "/collections/all?category=Fancy Tables",
      cols: "md:col-span-1 lg:col-span-1",
    },
    {
      title: "Luxury Lamps",
      urdu: "لیپمز و آنچ",
      subtitle: "Ambient Floor & Table Lighting",
      image: "/images/hadi/aa.jpeg",
      link: "/collections/all?category=Luxury Lamps %26 Lighting",
      cols: "md:col-span-1 lg:col-span-1",
    },
    {
      title: "Wall Decor & Mirrors",
      urdu: "وال ڈیکور و آئینے",
      subtitle: "Islamic Calligraphy & Sunburst Mirrors",
      image: "/images/hadi/jj.jpeg",
      link: "/collections/all?category=Wall Decor %26 Mirrors",
      cols: "md:col-span-2 lg:col-span-2",
    },
  ];

  return (
    <section className='py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]'>
      <div className='max-w-7xl mx-auto'>
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2">
            Curated Collections
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Explore By Category
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto" />
        </div>

        {/* Categories Grid */}
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 md:gap-8'>
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className={`relative group overflow-hidden rounded-2xl shadow-luxury ${cat.cols} h-[380px] md:h-[450px] border border-gold-500/10`}
            >
              {/* Background Image */}
              <img 
                src={cat.image} 
                alt={cat.title} 
                className='w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110'
              />
              
              {/* Luxury Gradient Overlay */}
              <div className='absolute inset-0 bg-gradient-to-t from-[#0f141d]/90 via-[#0f141d]/40 to-transparent transition-opacity duration-300 group-hover:opacity-95' />

              {/* Content Panel */}
              <div className='absolute bottom-6 left-6 right-6 flex flex-col justify-end'>
                <div className='bg-[#0f141d]/85 backdrop-blur-md p-6 rounded-xl border border-gold-500/20 transition-all duration-300 group-hover:border-gold-500/60 group-hover:bg-[#0f141d]/95'>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] tracking-widest text-gold-400 uppercase font-semibold">
                      {cat.subtitle}
                    </span>
                    <span className="text-xs text-gold-300 font-serif font-medium">
                      {cat.urdu}
                    </span>
                  </div>
                  
                  <h3 className='text-xl md:text-2xl font-serif font-bold text-white mb-3'>
                    {cat.title}
                  </h3>

                  <Link 
                    to={cat.link} 
                    className='inline-flex items-center text-xs font-bold uppercase tracking-wider text-gold-400 hover:text-gold-300 transition-colors gap-2 group/link'
                  >
                    <span>View Collection</span>
                    <HiArrowRight className='w-4 h-4 group-hover/link:translate-x-1 transition-transform' />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoryCollectionSection
