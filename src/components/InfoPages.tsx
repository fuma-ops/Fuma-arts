import React, { useState } from 'react';
import { ShieldCheck, Download, Printer, Mail, HelpCircle, Info, Send, CheckCircle2 } from 'lucide-react';

export const AboutPage: React.FC<{ onShopNow: () => void }> = ({ onShopNow }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-[#ED1C80] font-bold">Brand Story</span>
        <h1 className="text-4xl md:text-5xl font-serif-display font-bold text-stone-900 mt-2">
          About Fuma Arts
        </h1>
        <p className="text-stone-600 mt-4 text-base max-w-2xl mx-auto leading-relaxed">
          Colorful & modern art prints for every space. We curate and design high-end printable wall art that brings warmth, emotion, and intentional beauty into homes and workplaces.
        </p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-sm space-y-8">
        <div>
          <h3 className="text-xl font-serif-display font-bold text-stone-900 mb-3">Our Philosophy</h3>
          <p className="text-stone-600 text-sm leading-relaxed">
            Art should be accessible, versatile, and deeply personal. With our printable digital download model, you receive high-resolution 300 DPI master files instantly after purchase. You can print them at home, at your local print shop, or via professional online printing services in whatever size and framing format suits your interior.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-stone-200">
          <div className="p-6 bg-stone-50 rounded-2xl">
            <Download className="w-6 h-6 text-[#ED1C80] mb-3" />
            <h4 className="font-bold text-sm text-stone-900">Instant Access</h4>
            <p className="text-xs text-stone-600 mt-1">Download your files immediately after checkout and via email.</p>
          </div>
          <div className="p-6 bg-stone-50 rounded-2xl">
            <Printer className="w-6 h-6 text-[#ED1C80] mb-3" />
            <h4 className="font-bold text-sm text-stone-900">Flexible Sizing</h4>
            <p className="text-xs text-stone-600 mt-1">Every purchase includes 4 ratio files adaptable from small to giant poster formats.</p>
          </div>
          <div className="p-6 bg-stone-50 rounded-2xl">
            <ShieldCheck className="w-6 h-6 text-[#ED1C80] mb-3" />
            <h4 className="font-bold text-sm text-stone-900">300 DPI Masters</h4>
            <p className="text-xs text-stone-600 mt-1">Certified high-resolution files ensuring crisp, gallery-grade print results.</p>
          </div>
        </div>

        <div className="text-center pt-6">
          <button
            onClick={onShopNow}
            className="px-8 py-3.5 bg-[#ED1C80] text-white rounded-full text-sm font-semibold hover:bg-[#d41570] transition-colors shadow-md"
          >
            Explore the Collection →
          </button>
        </div>
      </div>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How do I receive my digital art files after purchase?',
      a: 'As soon as your secure checkout is complete, your high-resolution 300 DPI files are available instantly on the screen and in your "My Downloads" portal. We also send a secure backup link directly to your email.'
    },
    {
      q: 'What file formats and sizes are included?',
      a: 'Each artwork includes 4 standard aspect ratio files (2:3, 3:4, 4:5, and ISO A-series) allowing you to print in over 20 standard frame sizes ranging from 4x6 inches up to 24x36 inches and A1 format.'
    },
    {
      q: 'Where should I print my digital art?',
      a: 'You can print at home using high-quality heavyweight matte cardstock or photo paper, at your local print shop (Staples, FedEx, local print labs), or via online printing services (Mpix, Posterjack, Printful).'
    },
    {
      q: 'Can I use these files for commercial purposes?',
      a: 'All purchases include a non-commercial personal license. You may print them as many times as you like for your personal home or office, but redistribution or resale is strictly prohibited.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-[#ED1C80] font-bold">Help & Guide</span>
        <h1 className="text-4xl md:text-5xl font-serif-display font-bold text-stone-900 mt-2">
          Frequently Asked Questions
        </h1>
        <p className="text-stone-600 mt-4 text-sm">
          Everything you need to know about instant digital downloads, printing guidelines, and licensing.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full p-6 text-left font-semibold text-stone-900 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
            >
              <span>{faq.q}</span>
              <span className="text-stone-400 text-lg">{openIndex === idx ? '−' : '+'}</span>
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-6 text-stone-600 text-sm leading-relaxed border-t border-stone-100 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-[#ED1C80] font-bold">Get in Touch</span>
        <h1 className="text-4xl md:text-5xl font-serif-display font-bold text-stone-900 mt-2">
          Contact Support
        </h1>
        <p className="text-stone-600 mt-4 text-sm">
          Have questions about your order or need custom sizing assistance? Our team is here to help.
        </p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl border border-stone-200 shadow-sm">
        {submitted ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-serif-display font-bold text-stone-900">Message Received!</h3>
            <p className="text-stone-600 text-sm mt-2 max-w-md mx-auto">
              Thank you for reaching out, {name}. We will get back to you at <span className="font-semibold text-stone-900">{email}</span> within 24 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Claire Fontaine"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-700 mb-2">Message</label>
              <textarea
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we assist you with your art prints?"
                className="w-full px-4 py-3 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#ED1C80]"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-[#ED1C80] text-white rounded-2xl font-semibold text-sm hover:bg-[#d41570] transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
