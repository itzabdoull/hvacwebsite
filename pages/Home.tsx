
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Shield, Award, Users, Star, ArrowRight, Wind, Snowflake, Flame, Settings } from 'lucide-react';
import { BUSINESS_DETAILS, SERVICES } from '../constants';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      <SEO 
        title="Reliable AC Repair & HVAC Services in Lagos"
        description={`Top-rated HVAC services in Lagos. Expert AC installation, maintenance, and repair with a 5.0-star rating. Serving Pedro and all Lagos areas.`}
        keywords="HVAC Lagos, AC repair Lagos, Air conditioning installation Nigeria, BASSEAL HVAC, Pedro AC service"
      />
      {/* Hero Section */}
      <section className="relative bg-white pt-10 pb-20 lg:pt-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-12">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div>
                <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold mb-6">
                  <Star size={16} className="mr-2 fill-current" />
                  Rated {BUSINESS_DETAILS.rating}/5.0 by {BUSINESS_DETAILS.reviewCount} Clients
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
                  Reliable & Fast <span className="text-blue-600 underline decoration-blue-200">HVAC Services</span> In Lagos
                </h1>
                <p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  Keeping your home and office cool under the Lagos sun. We specialize in AC installation, professional maintenance, and rapid repairs. Professional technicians you can trust.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
                >
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  Get a Free Quote
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`}
                  className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-blue-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">Certified Techs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-blue-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">Rapid Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-blue-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-blue-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">Best Prices</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:w-1/2 relative mt-12 lg:mt-0">
               <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-1">
                 <img
                   src="https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?auto=format&fit=crop&q=80&w=1000"
                   alt="Professional HVAC Technician at work"
                   className="w-full h-auto object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent"></div>
               </div>
               {/* Decorative blobs */}
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-blue-600">5.0</div>
            <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-1">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-600">{BUSINESS_DETAILS.reviewCount}+</div>
            <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-1">Happy Clients</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-600">3+</div>
            <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-1">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-600">Lagos</div>
            <div className="text-xs uppercase tracking-widest font-bold text-slate-500 mt-1">Service Hub</div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">What We Do</h2>
            <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">Complete Comfort Solutions</h3>
            <p className="text-slate-600">From precision repairs to full HVAC installations, we handle it all with a focus on efficiency and long-term performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-500 transition-colors group">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Snowflake size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4">Cooling Solutions</h4>
              <p className="text-slate-600 mb-6">Expert AC installation, maintenance, and emergency repairs for the ultimate chill.</p>
              <Link to="/services" className="text-blue-600 font-bold flex items-center gap-2">Learn More <ArrowRight size={16} /></Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-500 transition-colors group">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Flame size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4">Heating Systems</h4>
              <p className="text-slate-600 mb-6">Stay warm when temperatures drop with our heating unit servicing and installations.</p>
              <Link to="/services" className="text-blue-600 font-bold flex items-center gap-2">Learn More <ArrowRight size={16} /></Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-500 transition-colors group">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Settings size={32} />
              </div>
              <h4 className="text-xl font-bold mb-4">Duct & Ventilation</h4>
              <p className="text-slate-600 mb-6">Professional cleaning and repairs for better air quality and system efficiency.</p>
              <Link to="/services" className="text-blue-600 font-bold flex items-center gap-2">Learn More <ArrowRight size={16} /></Link>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="/services" className="inline-block px-8 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors">
              Explore All {SERVICES.length} Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">The BASSEAL Difference</h2>
            <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight">Why Lagos Homeowners Trust Us Every Day</h3>
            <div className="space-y-6">
              {[
                { title: 'Fixed Price Guarantee', desc: 'No hidden costs. We provide upfront pricing for all work.' },
                { title: 'Licensed & Insured', desc: 'Work with peace of mind knowing you are covered.' },
                { title: 'Emergency Availability', desc: 'AC broke down at 2 AM? We are on the way.' },
                { title: 'Local Expertise', desc: 'We understand the specific HVAC challenges in the Lagos climate.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 bg-blue-800 rounded-full flex items-center justify-center border border-blue-700">
                    <CheckCircle size={16} />
                  </div>
                  <div>
                    <h5 className="font-bold text-lg">{item.title}</h5>
                    <p className="text-blue-200/80 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
              alt="Technician testing air flow"
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-6 -right-6 bg-blue-600 p-8 rounded-2xl shadow-xl z-20 hidden sm:block max-w-[200px] text-center">
              <div className="text-4xl font-black mb-1">5.0</div>
              <div className="text-xs uppercase tracking-tighter font-bold">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-[2.5rem] p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black mb-6">Ready to Breathe Better?</h2>
              <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Contact the HVAC experts today for a diagnostic or a new installation quote.
                Serving all of Lagos and surrounding communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={`tel:${BUSINESS_DETAILS.phoneRaw}`} className="px-10 py-4 bg-white text-blue-700 font-black rounded-full hover:bg-slate-50 transition-all text-lg shadow-xl shadow-blue-900/20">
                  Call Now: {BUSINESS_DETAILS.phone}
                </a>
                <a href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}`} className="px-10 py-4 bg-transparent border-2 border-white/30 text-white font-black rounded-full hover:bg-white/10 transition-all text-lg">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/3"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
