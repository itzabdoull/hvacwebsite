
import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';
import SEO from '../components/SEO';

const Reviews: React.FC = () => {
  const reviews = [
    { name: 'Olawale Adeniyi', date: '2 weeks ago', text: 'Outstanding service! The technician arrived on time and fixed my AC in Lagos heat. Highly recommend Basseal HVAC.', rating: 5 },
    { name: 'Chinedu Obi', date: '1 month ago', text: 'Very professional team. They installed 3 new units in my office. Neat work and very efficient.', rating: 5 },
    { name: 'Fatima Yusuf', date: '3 months ago', text: 'Fair pricing and very knowledgeable. They explained exactly what was wrong with my HVAC duct system.', rating: 5 },
    { name: 'Ibrahim Bello', date: '4 months ago', text: 'Best HVAC company in Pedro. They handled our complex central cooling system repair perfectly.', rating: 5 },
    { name: 'Sarah George', date: '6 months ago', text: 'Reliable and trustworthy. They are now my go-to for all AC maintenance.', rating: 5 },
    { name: 'Tunde Bakare', date: '1 week ago', text: 'Prompt response to my emergency call. AC was leaking, they fixed it within an hour.', rating: 5 }
  ];

  return (
    <div className="pb-20">
      <SEO 
        title="Customer Reviews | 5-Star AC Services Lagos"
        description={`Read what our 265+ satisfied customers say about ${BUSINESS_DETAILS.name}. 5.0-star rating for AC repair and installation in Lagos.`}
        keywords="BASSEAL HVAC reviews, AC repair testimonials Lagos, Trusted HVAC company Nigeria"
      />
      <section className="bg-slate-50 py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center bg-white px-6 py-3 rounded-full shadow-sm mb-8">
            <div className="flex text-yellow-400 mr-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <span className="font-bold text-slate-900">{BUSINESS_DETAILS.rating} Average Rating</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">265+ Verified 5-Star Reviews</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Our commitment to quality service has made us the top-rated HVAC specialists in Lagos.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative hover:-translate-y-1 transition-transform">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(rev.rating)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <Quote className="absolute top-8 right-8 text-slate-100 w-12 h-12" />
                <p className="text-slate-700 italic mb-8 relative z-10">"{rev.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                    {rev.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 flex items-center gap-1">
                      {rev.name}
                      <CheckCircle2 size={14} className="text-blue-500" />
                    </h4>
                    <span className="text-xs text-slate-500">{rev.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
             <div className="inline-block p-1 bg-blue-600 rounded-2xl">
                <div className="bg-white px-8 py-10 rounded-xl max-w-2xl">
                   <h3 className="text-2xl font-black mb-4">Are You a Satisfied Client?</h3>
                   <p className="text-slate-600 mb-8">We would love to hear about your experience with our team.</p>
                   <a
                    href="#"
                    className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
                   >
                     Leave a Google Review
                   </a>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
