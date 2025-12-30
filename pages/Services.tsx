
import React from 'react';
import { SERVICES, COLORS } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="mb-20 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Ways We Work Together</h1>
        <p className="opacity-70 leading-relaxed">
          Therapy is not one-size-fits-all. We can tailor our sessions to focus on the areas that matter most to you right now.
        </p>
      </header>

      <div className="space-y-12">
        {SERVICES.map((service, index) => (
          <div 
            key={service.id}
            className={`p-8 md:p-16 rounded-[3rem] border transition-all hover:shadow-sm ${index % 2 === 0 ? 'bg-white/30' : 'bg-transparent'}`}
            style={{ borderColor: COLORS.sand + '44' }}
          >
            <div className="flex flex-col md:flex-row gap-8 md:gap-16">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-serif mb-6">{service.title}</h2>
                <p className="text-lg opacity-80 leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>
              <div className="md:w-1/2 flex flex-col justify-center gap-6">
                <div>
                  <h4 className="text-xs font-sans uppercase tracking-widest opacity-40 mb-2">Who this is for</h4>
                  <p className="text-sm leading-relaxed font-medium italic opacity-70">{service.whoItIsFor}</p>
                </div>
                <div>
                  <h4 className="text-xs font-sans uppercase tracking-widest opacity-40 mb-2">Potential Outcome</h4>
                  <p className="text-sm leading-relaxed font-medium italic opacity-70">{service.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-32 p-12 md:p-20 rounded-[3.5rem] text-center" style={{ backgroundColor: COLORS.sage }}>
        <h2 className="text-3xl font-serif text-white mb-6">Not sure which path to take?</h2>
        <p className="text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
          It's perfectly okay to feel unsure. During our initial consultation, we can discuss your current situation and determine which approach feels most supportive.
        </p>
        <button 
          className="px-10 py-4 bg-white rounded-full font-medium hover:scale-105 transition-transform"
          style={{ color: COLORS.text }}
        >
          Book a Free 15-Min Chat
        </button>
      </section>
    </div>
  );
};

export default Services;
