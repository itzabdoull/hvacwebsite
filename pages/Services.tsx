
import React from 'react';
import { CheckCircle, ArrowRight, Snowflake, Flame, Wind, Droplets, ShoppingCart, Settings } from 'lucide-react';
import { SERVICES, BUSINESS_DETAILS } from '../constants';
import SEO from '../components/SEO';

const Services: React.FC = () => {
  const getIcon = (id: string) => {
    if (id.includes('ac')) return <Snowflake className="w-6 h-6" />;
    if (id.includes('heat')) return <Flame className="w-6 h-6" />;
    if (id.includes('duct')) return <Wind className="w-6 h-6" />;
    if (id.includes('maint')) return <Settings className="w-6 h-6" />;
    if (id.includes('purchase')) return <ShoppingCart className="w-6 h-6" />;
    return <CheckCircle className="w-6 h-6" />;
  };

  return (
    <div className="pb-20">
      <SEO 
        title="HVAC Services in Lagos | AC Repair, Install & Maintenance"
        description={`Full range of HVAC services: AC installation, system repair, heating maintenance, and duct cleaning. Residential and commercial HVAC solutions in Lagos.`}
        keywords="AC maintenance Lagos, Heating repair Nigeria, Duct cleaning Lagos, Central cooling system service"
      />
      <section className="bg-blue-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-4">Our HVAC Expertise</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive air conditioning and heating services for home and business in Lagos.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all flex flex-col h-full group">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {getIcon(service.id)}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${BUSINESS_DETAILS.whatsapp}?text=Hi, I'm interested in ${service.title}`}
                    className="text-blue-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all"
                  >
                    Request Service <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-slate-900 mb-8">Need a Custom HVAC Plan?</h2>
          <p className="text-slate-600 mb-10 text-lg">
            We offer contract maintenance for commercial buildings, hotels, and office complexes. Keep your environment perfect year-round with our enterprise packages.
          </p>
          <a
            href={`tel:${BUSINESS_DETAILS.phoneRaw}`}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  );
};

export default Services;
