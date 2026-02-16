
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';
import SEO from '../components/SEO';

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: 'AC Repair',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (Nigerian format focus)
    const phoneClean = formData.phone.replace(/\s/g, '');
    const phoneRegex = /^(\+234|0)[789]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(phoneClean)) {
      newErrors.phone = 'Enter a valid Nigerian phone number (e.g. 080...)';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us about your requirements';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message is too short (min 10 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');

    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Log for "server-side" validation simulation
      console.log('Form Submitted Successfully:', formData);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'AC Repair',
        message: ''
      });
    } catch (error) {
      console.error('Submission Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-20">
      <SEO 
        title="Contact Us | Book Your HVAC Service in Lagos"
        description={`Get in touch with ${BUSINESS_DETAILS.name}. Fast response for AC repair, maintenance, and installations. Located at ${BUSINESS_DETAILS.address}.`}
        keywords="Contact HVAC Lagos, AC repair Pedro phone, HVAC service appointment, WhatsApp AC repair Lagos"
      />
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Get In Touch</h1>
          <p className="text-slate-400 text-lg">Quick support and expert advice just a call away.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-slate-500 text-sm mb-4">Speak directly with a specialist.</p>
              <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="text-blue-600 font-black text-lg hover:underline">
                {BUSINESS_DETAILS.phone}
              </a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                <MessageCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <p className="text-slate-500 text-sm mb-4">Chat instantly for bookings.</p>
              <a href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`} className="text-green-600 font-black text-lg hover:underline">
                Chat Now
              </a>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Working Hours</h3>
              <p className="text-slate-500 text-sm mb-4">When we are available.</p>
              <p className="font-bold text-slate-800">{BUSINESS_DETAILS.hours}</p>
            </div>
          </div>

          {/* Contact Form / Map */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-2xl font-black mb-2">Send a Quick Message</h2>
              <p className="text-slate-500 mb-8">Fill out the form below and we'll get back to you within 2 hours during business hours.</p>
              
              {submitStatus === 'success' && (
                <div className="mb-8 p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                  <CheckCircle2 size={24} className="shrink-0" />
                  <p className="font-semibold">Thank you! Your message has been sent successfully. We'll contact you soon.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                  <AlertCircle size={24} className="shrink-0" />
                  <p className="font-semibold">Something went wrong. Please try again or call us directly.</p>
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-50 border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-500'} rounded-xl p-4 focus:ring-2 outline-none transition-all`} 
                      placeholder="John Doe" 
                    />
                    {errors.name && <p className="mt-1 text-xs font-semibold text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-500'} rounded-xl p-4 focus:ring-2 outline-none transition-all`} 
                      placeholder="080 0000 0000" 
                    />
                    {errors.phone && <p className="mt-1 text-xs font-semibold text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-500'} rounded-xl p-4 focus:ring-2 outline-none transition-all`} 
                    placeholder="john@example.com" 
                  />
                  {errors.email && <p className="mt-1 text-xs font-semibold text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Service Needed</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  >
                    <option>AC Repair</option>
                    <option>New Installation</option>
                    <option>Maintenance</option>
                    <option>HVAC Cleaning</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-50 border ${errors.message ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-500'} rounded-xl p-4 focus:ring-2 outline-none transition-all`} 
                    placeholder="Tell us about your HVAC needs..."
                  ></textarea>
                  {errors.message && <p className="mt-1 text-xs font-semibold text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white font-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Inquiry
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-3xl h-[450px] shadow-sm border border-slate-100 overflow-hidden relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.6663583626217!2d3.3694000758416037!3d6.5637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8d960f4e223d%3A0x6b89694098939c0d!2s11%20Adeola%20St%2C%20Pedro%2C%20Lagos%20100233%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
               <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-lg md:max-w-xs border border-blue-50">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-blue-600 shrink-0 mt-1" size={18} />
                    <div>
                      <h4 className="font-bold text-slate-900">Visit Our Shop</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">{BUSINESS_DETAILS.address}</p>
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
