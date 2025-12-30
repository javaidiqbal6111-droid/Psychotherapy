
import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { COLORS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="grid md:grid-cols-2 gap-20">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif mb-8">Say Hello.</h1>
          <p className="opacity-70 leading-relaxed mb-12">
            Whether you have a specific question or just want to introduce yourself, I'd love to hear from you.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="mt-1 opacity-40"><Mail size={20} /></div>
              <div>
                <h4 className="text-xs font-sans uppercase tracking-widest opacity-40 mb-1">Email</h4>
                <p className="text-lg">hello@serenepath.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 opacity-40"><Phone size={20} /></div>
              <div>
                <h4 className="text-xs font-sans uppercase tracking-widest opacity-40 mb-1">Phone</h4>
                <p className="text-lg">(555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 opacity-40"><MapPin size={20} /></div>
              <div>
                <h4 className="text-xs font-sans uppercase tracking-widest opacity-40 mb-1">Location</h4>
                <p className="text-lg">Online Sessions Only (California)</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <form className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-sans uppercase tracking-widest opacity-40 pl-1">Your Name</label>
              <input 
                type="text" 
                className="w-full bg-white/50 border-b border-black/10 p-3 focus:outline-none focus:border-black/30 transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-sans uppercase tracking-widest opacity-40 pl-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-white/50 border-b border-black/10 p-3 focus:outline-none focus:border-black/30 transition-colors"
                placeholder="jane@example.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-sans uppercase tracking-widest opacity-40 pl-1">What's on your mind?</label>
              <textarea 
                rows={5}
                className="w-full bg-white/50 border-b border-black/10 p-3 focus:outline-none focus:border-black/30 transition-colors resize-none"
                placeholder="Feel free to share as much or as little as you'd like..."
              />
            </div>
            <button 
              type="submit"
              className="px-10 py-4 rounded-full font-medium transition-transform hover:scale-105"
              style={{ backgroundColor: COLORS.sage, color: '#FFF' }}
              onClick={(e) => e.preventDefault()}
            >
              Send Message
            </button>
            <p className="text-[10px] opacity-30 italic px-2">
              Please note: This form is not for urgent crises. If you are experiencing an emergency, please call 988 or go to the nearest emergency room.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
