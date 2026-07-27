import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { TbBrandMeta } from 'react-icons/tb'
import { IoLogoInstagram } from 'react-icons/io'
import { RiTwitterXLine } from 'react-icons/ri'
import { FiPhoneCall, FiMapPin, FiMail } from 'react-icons/fi'
import { toast } from 'react-toastify'
import axios from 'axios'
import { BACKEND_URL } from '../../config'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [alreadySubscribed, setAlreadySubscribed] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    
    if (!email) {
      toast.error('Email is required')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error('Please enter a valid email address')
      return
    }

    try {
      setLoading(true)
      const response = await axios.post(
        `${BACKEND_URL}/api/subscribe`, 
        { email: email.trim().toLowerCase() }
      )

      if (response.data.alreadySubscribed) {
        setAlreadySubscribed(true)
        toast.info('This email is already subscribed')
      } else {
        toast.success('Thank you for subscribing to Hadi Decor VIP updates!')
        setEmail('')
      }
    } catch (error) {
      if (error.response?.status === 409) {
        setAlreadySubscribed(true)
        toast.info('You are already subscribed')
      } else {
        toast.error(error.response?.data?.message || 'Subscription failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <footer className='bg-[#0f141d] text-gray-300 border-t border-gold-500/20 pt-16 pb-8 font-sans'>
      <div className='container mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6 lg:px-8'>
        {/* Brand & Newsletter Column */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-widest text-white">
              HADI<span className="text-gold-500 font-light ml-1">DECOR</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-gold-400 uppercase font-semibold">
              Pakistan's Premier Home Decor
            </span>
          </div>
          <p className='text-gray-400 text-xs leading-relaxed'>
            Transforming Pakistani homes with royal Jhomars, antique Fanuse, Italian marble tables, and bespoke luxury interior accents.
          </p>
          <div className="pt-2">
            <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold mb-2">
              Join Our Luxury VIP Club
            </h4>
            {alreadySubscribed ? (
              <div className="p-3 bg-gold-500/10 border border-gold-500/30 text-gold-300 rounded-lg text-xs">
                ✨ You're subscribed to Hadi Decor VIP updates!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className='flex'>
                <input
                  type="email"
                  placeholder='Enter your email address'
                  className='p-2.5 w-full text-xs bg-slate-900 border border-gold-500/30 rounded-l-lg text-white focus:outline-none focus:border-gold-500 transition-all placeholder:text-gray-500'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type='submit'
                  className='bg-gold-500 hover:bg-gold-600 text-slate-950 px-4 py-2.5 text-xs font-bold rounded-r-lg transition-all flex-shrink-0'
                  disabled={loading}
                >
                  {loading ? '...' : 'Join'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Collections Column */}
        <div>
          <h3 className='text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4 border-b border-gold-500/20 pb-2 inline-block'>
            Categories
          </h3>
          <ul className='space-y-2.5 text-xs text-gray-400'>
            <li>
              <Link 
                to="/collections/all?category=Chandeliers %26 Jhomar" 
                className="hover:text-gold-300 transition-colors block"
              >
                Chandeliers & Jhomar (جھومر)
              </Link>
            </li>
            <li>
              <Link 
                to="/collections/all?category=Fancy Tables" 
                className="hover:text-gold-300 transition-colors block"
              >
                Fancy Tables (فینسی ٹیبلز)
              </Link>
            </li>
            <li>
              <Link 
                to="/collections/all?category=Luxury Lamps %26 Lighting" 
                className="hover:text-gold-300 transition-colors block"
              >
                Luxury Lamps & Lighting
              </Link>
            </li>
            <li>
              <Link 
                to="/collections/all?category=Wall Decor %26 Mirrors" 
                className="hover:text-gold-300 transition-colors block"
              >
                Wall Decor & Calligraphy Mirrors
              </Link>
            </li>
            <li>
              <Link 
                to="/collections/all?category=Decorative Vases %26 Accents" 
                className="hover:text-gold-300 transition-colors block"
              >
                Decorative Vases & Centerpieces
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support Column */}
        <div>
          <h3 className='text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4 border-b border-gold-500/20 pb-2 inline-block'>
            Customer Care
          </h3>
          <ul className='space-y-2.5 text-xs text-gray-400'>
            <li>
              <Link to="/contact" className="hover:text-gold-300 transition-colors block">
                Contact Customer Care
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gold-300 transition-colors block">
                About Hadi Decor
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="hover:text-gold-300 transition-colors block">
                Shipping & Fragile Care FAQs
              </Link>
            </li>
            <li>
              <Link to="/features" className="hover:text-gold-300 transition-colors block">
                Why Choose Hadi Decor
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info & Socials */}
        <div>
          <h3 className='text-sm font-semibold uppercase tracking-wider text-gold-400 mb-4 border-b border-gold-500/20 pb-2 inline-block'>
            Showroom & Contact
          </h3>
          <div className='space-y-3 text-xs text-gray-400'>
            <div className='flex items-start'>
              <FiMapPin className='mr-2.5 mt-0.5 text-gold-400 flex-shrink-0'/>
              <span>Main MM Alam Road, Gulberg III, Lahore, Pakistan</span>
            </div>
            <div className='flex items-center'>
              <FiPhoneCall className='mr-2.5 text-gold-400 flex-shrink-0'/>
              <a href="tel:03313705825" className='hover:text-gold-300 transition-colors font-semibold text-gold-300'>
                03313705825
              </a>
            </div>
            <div className='flex items-center'>
              <FiMail className='mr-2.5 text-gold-400 flex-shrink-0'/>
              <a href="mailto:support@hadidecor.pk" className='hover:text-gold-300 transition-colors'>
                support@hadidecor.pk
              </a>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/5">
            <p className="text-[11px] text-gray-500 mb-2 uppercase tracking-widest font-semibold">Follow Our Design Journal</p>
            <div className='flex items-center space-x-3'>
              <a 
                href="https://facebook.com" 
                target='_blank' 
                rel='noopener noreferrer'
                className='p-2 bg-slate-900 border border-gold-500/20 hover:border-gold-500 text-gold-400 hover:text-white rounded-lg transition-all'
                aria-label="Facebook"
              >
                <TbBrandMeta className='h-4 w-4'/>
              </a>
              <a 
                href="https://instagram.com" 
                target='_blank' 
                rel='noopener noreferrer'
                className='p-2 bg-slate-900 border border-gold-500/20 hover:border-gold-500 text-gold-400 hover:text-white rounded-lg transition-all'
                aria-label="Instagram"
              >
                <IoLogoInstagram className='h-4 w-4'/>
              </a>
              <a 
                href="https://twitter.com" 
                target='_blank' 
                rel='noopener noreferrer'
                className='p-2 bg-slate-900 border border-gold-500/20 hover:border-gold-500 text-gold-400 hover:text-white rounded-lg transition-all'
                aria-label="Twitter"
              >
                <RiTwitterXLine className='h-4 w-4'/>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright & Disclaimer */}
      <div className='container mx-auto mt-12 px-6 lg:px-8 border-t border-gold-500/10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500'>
        <p>© {new Date().getFullYear()} HADI DECOR PAKISTAN. All Rights Reserved.</p>
        <p className="mt-2 md:mt-0 text-gold-400/80">Prices listed in PKR (Pakistani Rupees)</p>
      </div>
    </footer>
  )
}

export default Footer