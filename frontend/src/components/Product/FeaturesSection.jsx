import React from 'react'
import { HiShieldCheck, HiTruck, HiSparkles } from 'react-icons/hi2'

const FeaturesSection = () => {
  const features = [
    {
      icon: <HiTruck className="h-7 w-7 text-gold-500" />,
      title: "FRAGILE-SAFE PAKISTAN DELIVERY",
      description: "Custom wooden-crate protective packaging ensuring 100% damage-free delivery to your doorstep in Pakistan.",
    },
    {
      icon: <HiShieldCheck className="h-7 w-7 text-gold-500" />,
      title: "CASH ON DELIVERY AVAILABLE",
      description: "Pay conveniently upon inspection with our trusted nationwide delivery partners.",
    },
    {
      icon: <HiSparkles className="h-7 w-7 text-gold-500" />,
      title: "ROYAL FINISH GUARANTEE",
      description: "Authentic K9 crystals, rust-proof electroplated brass, and heat-treated natural Italian marble.",
    }
  ]

  return (
    <section className='py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5] border-t border-gold-500/10'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12'>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className='bg-white p-8 rounded-2xl border border-gold-500/20 shadow-luxury hover:border-gold-500/50 transition-all duration-300 flex flex-col items-center text-center group'
            >
              <div className='p-4 rounded-full mb-5 bg-gold-500/10 group-hover:bg-gold-500 group-hover:text-slate-950 transition-all duration-300'>
                {feature.icon}
              </div>
              <h4 className='text-sm font-bold uppercase tracking-wider text-slate-900 mb-3'>
                {feature.title}
              </h4>
              <p className='text-slate-600 text-xs leading-relaxed max-w-xs'>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection