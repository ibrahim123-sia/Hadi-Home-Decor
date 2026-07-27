import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi';

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#faf8f5]">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-2">We Are Here To Assist</p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Contact Hadi Decor</h1>
        <div className="w-20 h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-base text-slate-600 max-w-2xl mx-auto">
          Have questions about chandelier installation, custom table dimensions, or shipping in Pakistan? Reach out to our design consultants.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1 bg-[#0f141d] text-white p-8 rounded-2xl border border-gold-500/20 shadow-2xl flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-serif font-bold text-gold-300 mb-6">Flagship Showroom</h2>
            <p className="text-xs text-gray-400 mb-8 leading-relaxed">
              Visit our flagship store in Lahore or get in touch with our customer service team.
            </p>

            <div className="space-y-6 text-xs text-gray-300">
              <div className="flex items-start">
                <FiMapPin className="h-5 w-5 text-gold-400 mr-3 flex-shrink-0 mt-0.5" />
                <span>Main MM Alam Road, Gulberg III, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center">
                <FiPhone className="h-5 w-5 text-gold-400 mr-3 flex-shrink-0" />
                <a href="tel:03313705825" className="hover:text-gold-300 font-semibold text-gold-300">03313705825</a>
              </div>
              <div className="flex items-center">
                <FiMail className="h-5 w-5 text-gold-400 mr-3 flex-shrink-0" />
                <a href="mailto:support@hadidecor.pk" className="hover:text-gold-300">support@hadidecor.pk</a>
              </div>
              <div className="flex items-start">
                <FiClock className="h-5 w-5 text-gold-400 mr-3 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon - Sat: 11:00 AM - 9:00 PM</p>
                  <p className="text-gold-400">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gold-500/20 mt-8 text-[11px] text-gray-400">
            Nationwide Shipping & Cash on Delivery Available Across Pakistan.
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-2xl border border-gold-500/15 shadow-luxury">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gold-500/20 text-gold-700 rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl">✓</div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">Message Sent Successfully</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Thank you for contacting Hadi Decor. Our senior interior consultant will call or reply via email within 24 business hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Your Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500"
                    placeholder="Syed Ibrahim"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-3 text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500"
                    placeholder="0331 3705825"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Subject / Inquiry Item</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full p-3 text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500"
                    placeholder="e.g. Jhomar Chandelier Dimensions"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Your Message</label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full p-3 text-sm bg-slate-50 border border-gray-200 rounded-xl focus:outline-none focus:border-gold-500"
                  placeholder="How can we assist you with your home decor needs?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold py-3.5 rounded-xl uppercase tracking-wider text-xs transition-all shadow-gold-glow"
              >
                Send Message To Hadi Decor
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
