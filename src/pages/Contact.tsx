import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We'd love to hear from you! Send us a message or give us a call.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="relative rounded-xl shadow-lg overflow-hidden">
              {/* Background picture behind the words */}
              <img
                src="https://i.pinimg.com/1200x/1d/ef/b8/1defb8a03ead8afe5a6330c1ff57022f.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  // Hide broken image so the overlay backdrop still looks clean
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              {/* Light overlay so the words stay readable in front of the picture */}
              <div className="absolute inset-0 bg-white/80" />

              {/* Words in front of the picture */}
              <div className="relative z-10 p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L11.343 10.343m-1.114 2.214a4.5 4.5 0 015.556-5.556 4.5 4.5 0 015.556 5.556 4.5 4.5 0 01-5.556 5.556 4.5 4.5 0 01-5.556-5.556z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">Our Location</p>
                      <p className="text-slate-600">Nairobi, Kenya<br />
                        Exact address shared after order confirmation
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 12v5a2 2 0 002 2h10a2 2 0 002-2v-5"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">Email Us</p>
                      <p className="text-slate-600">wolangalan@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-emerald-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.547 1.28l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.28-.547l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H12a2 2 0 01-2-2V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">WhatsApp</p>
                      <p className="text-slate-600">@wolangalan_apothecary</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-emerald-200/60">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">
                    Business Hours
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-slate-600">
                    <div>
                      <p>Monday - Friday</p>
                      <p>9:00 AM - 6:00 PM</p>
                    </div>
                    <div>
                      <p>Saturday</p>
                      <p>10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-8 shadow-lg">
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-colors"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-slate-300 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-teal-600 transition-all duration-300 shadow-lg hover:shadow-emerald-200"
                >
                  Send Message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}