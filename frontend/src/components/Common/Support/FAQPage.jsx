import React, { useState } from 'react';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How are fragile items like crystal Jhomars and marble tables shipped?",
      answer: "Every fragile item is packed in reinforced wooden crates lined with high-density shock-absorbing foam. We partner with specialized logistics carriers across Pakistan to ensure safe, damage-free delivery to your home."
    },
    {
      question: "Is Cash on Delivery (COD) available across Pakistan?",
      answer: "Yes! Cash on Delivery is available for all standard items up to PKR 50,000 across major cities in Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Multan, and Faisalabad."
    },
    {
      question: "What if an item arrives damaged during transit?",
      answer: "In the rare event of transit damage, notify us within 24 hours at support@hadidecor.pk or call 03313705825 with photos/videos. We will immediately dispatch a free replacement component or full item at no extra cost."
    },
    {
      question: "Are LEDs and bulb fittings included with Chandeliers and Fanuse?",
      answer: "Yes, all our Jhomar chandeliers and Fanuse lanterns come equipped with high-efficiency warm white LED bulbs or integrated LED strips ready for immediate installation."
    },
    {
      question: "Do you offer professional installation services?",
      answer: "We provide detailed installation manuals and video guides with all products. Professional technician installation services are available in Lahore, Islamabad, and Karachi upon request."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-[#faf8f5]">
      <div className="text-center mb-16">
        <p className="text-xs uppercase tracking-[0.25em] text-gold-600 font-bold mb-2">Got Questions?</p>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Frequently Asked Questions</h1>
        <div className="w-20 h-1 bg-gold-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          Everything you need to know about purchasing, shipping, and installing Hadi Decor products.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx}
            className="bg-white rounded-2xl border border-gold-500/15 overflow-hidden shadow-sm transition-all"
          >
            <button
              onClick={() => toggleFAQ(idx)}
              className="w-full p-6 text-left flex justify-between items-center focus:outline-none"
            >
              <span className="font-serif font-bold text-slate-900 text-base md:text-lg pr-4">
                {faq.question}
              </span>
              <FiChevronDown className={`w-5 h-5 text-gold-600 transform transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-6 text-slate-600 text-sm leading-relaxed border-t border-gold-500/10 pt-4">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQPage;
