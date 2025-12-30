
import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { COLORS } from '../constants';

const Booking: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 max-w-2xl mx-auto">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif mb-6">Start Your Path</h1>
        <p className="opacity-70 leading-relaxed">
          Taking the first step can be daunting. Let's make it as gentle as possible.
        </p>
      </header>

      {/* Progress Bar */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-px bg-black/10 -z-10"></div>
        {[1, 2, 3].map((s) => (
          <div 
            key={s}
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all border ${
              step >= s ? 'text-white' : 'bg-white text-black/40'
            }`}
            style={{ 
              backgroundColor: step >= s ? COLORS.sage : 'transparent',
              borderColor: step >= s ? COLORS.sage : 'rgba(0,0,0,0.1)'
            }}
          >
            {step > s ? <CheckCircle2 size={16} /> : s}
          </div>
        ))}
      </div>

      <div className="p-8 md:p-12 rounded-[3rem] bg-white/40 border" style={{ borderColor: COLORS.sand + '44' }}>
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-serif">Select your first session type</h3>
            <div className="space-y-4">
              <button 
                onClick={() => setStep(2)}
                className="w-full p-6 text-left rounded-2xl border bg-white/50 hover:border-black/20 transition-all group"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-serif text-lg">Free Consultation</span>
                  <span className="text-xs opacity-40">15 MIN</span>
                </div>
                <p className="text-sm opacity-50">A brief chat to see if we're a good fit for each other.</p>
              </button>
              <button 
                onClick={() => setStep(2)}
                className="w-full p-6 text-left rounded-2xl border bg-white/50 hover:border-black/20 transition-all group"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-serif text-lg">Full Initial Intake</span>
                  <span className="text-xs opacity-40">75 MIN</span>
                </div>
                <p className="text-sm opacity-50">Dive straight in with a comprehensive first session.</p>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
            <h3 className="text-2xl font-serif">When would you like to meet?</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-sm opacity-60">
                <Calendar size={18} /> Available times for next week
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['Mon, Oct 23 • 2:00 PM', 'Tue, Oct 24 • 10:00 AM', 'Thu, Oct 26 • 4:00 PM', 'Fri, Oct 27 • 9:30 AM'].map((time) => (
                  <button 
                    key={time}
                    onClick={() => setStep(3)}
                    className="p-4 rounded-xl border text-sm hover:bg-black/5 transition-all"
                  >
                    {time}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setStep(1)}
                className="text-sm opacity-40 hover:opacity-100"
              >
                ← Back to types
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in zoom-in-95">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-6">
                 <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-2">Request Received</h3>
              <p className="text-sm opacity-60 leading-relaxed mb-8">
                I'll review your requested time and send a confirmation email within 24 hours. You'll also receive a link to the secure client portal.
              </p>
              <div className="p-4 rounded-xl bg-black/5 text-left text-xs space-y-2 opacity-60">
                <div className="flex items-center gap-2"><Clock size={12} /> Tue, Oct 24 @ 10:00 AM</div>
                <div className="flex items-center gap-2"><CheckCircle2 size={12} /> Free 15-min Consultation</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {step < 3 && (
        <p className="text-center text-xs opacity-40 mt-12 px-8">
          All sessions are currently held via a secure, HIPAA-compliant video platform. 
          No software download is required.
        </p>
      )}
    </div>
  );
};

export default Booking;
