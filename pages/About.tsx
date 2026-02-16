
import React from 'react';
import { Shield, Target, Users, Zap, Award } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';
import SEO from '../components/SEO';

const About: React.FC = () => {
  return (
    <div className="pb-20">
      <SEO 
        title="About Us | Expert AC & Heating Technicians"
        description={`Learn more about ${BUSINESS_DETAILS.name}, Lagos' most trusted HVAC professionals. 3+ years of experience in AC maintenance, repair, and installation.`}
        keywords="HVAC experts Lagos, AC technicians Pedro, BASSEAL HVAC history, Professional HVAC Nigeria"
      />
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Our Story & Mission</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Leading the way in HVAC innovation and customer care across Lagos.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1595841696677-54302b279617?auto=format&fit=crop&q=80&w=800"
              alt="HVAC system installation"
              className="rounded-3xl shadow-xl"
            />
            <div className="absolute -top-6 -left-6 bg-blue-600 text-white p-6 rounded-2xl shadow-xl hidden sm:block">
              <span className="text-3xl font-bold block">100%</span>
              <span className="text-xs font-semibold uppercase">Commitment</span>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">Dedicated Professionals for Every Project</h2>
            <p className="text-slate-600 leading-relaxed">
              Founded on the principles of integrity and technical excellence, {BUSINESS_DETAILS.name} began as a small team with a big vision: to provide the most reliable HVAC services in Lagos.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We understand that air conditioning is more than a luxury in our climate—it's a necessity for health, productivity, and comfort. That's why we've invested in continuous training for our technicians and only source the best components and units for our clients.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <Shield size={20} />
                </div>
                <h4 className="font-bold">Trust</h4>
                <p className="text-xs text-slate-500">Honest advice and transparent pricing always.</p>
              </div>
              <div className="space-y-2">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <Zap size={20} />
                </div>
                <h4 className="font-bold">Speed</h4>
                <p className="text-xs text-slate-500">Efficient scheduling and rapid on-site repairs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Core Values That Drive Us</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Customer Focus</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Every home and office is unique. We tailor our HVAC solutions to fit your specific space and budget constraints perfectly.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Quality Engineering</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We don't do "quick fixes" that fail next week. We solve the root cause of your HVAC issues for long-lasting performance.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Professional Team</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Our technicians are professional, uniformed, and respect your property. We leave every job site cleaner than we found it.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
