
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS, COLORS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="mb-20">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Common Questions</h1>
        <p className="opacity-70 leading-relaxed max-w-xl">
          It's natural to have questions before starting therapy. If you don't see your question here, please feel free to reach out.
        </p>
      </header>

      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <div 
            key={index} 
            className="border-b transition-all"
            style={{ borderColor: COLORS.sand + '44' }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full py-8 flex justify-between items-center text-left hover:opacity-70 transition-opacity"
            >
              <h3 className="text-xl font-serif pr-8">{faq.question}</h3>
              <div className="flex-shrink-0">
                {openIndex === index ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
              </div>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === index ? 'max-h-[500px] pb-8' : 'max-h-0'
              }`}
            >
              <p className="opacity-70 leading-relaxed max-w-2xl">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-12 rounded-[2.5rem] border text-center" style={{ backgroundColor: COLORS.bg, borderColor: COLORS.sand }}>
         <h3 className="font-serif text-xl mb-4">Still feeling hesitant?</h3>
         <p className="text-sm opacity-70 mb-8 max-w-md mx-auto">
          That is a completely normal part of the process. You are taking a big step for yourself.
         </p>
         <button className="text-sm font-medium underline underline-offset-4">Read about my privacy practices</button>
      </div>
    </div>
  );
};

export default FAQ;
