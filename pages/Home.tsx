
import React from 'react';
import { ArrowRight, Heart, Shield, Sparkles } from 'lucide-react';
import { COLORS } from '../constants';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero Section */}
      <section className="mb-32">
        <div className="inline-block px-4 py-1.5 rounded-full text-xs font-medium mb-6 tracking-widest uppercase" style={{ backgroundColor: COLORS.sageLight, color: COLORS.accent }}>
          A Safe Space to Unpack
        </div>
        <h1 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
          Let's find your path <br />
          <span className="italic">back to yourself.</span>
        </h1>
        <p className="text-xl md:text-2xl opacity-80 max-w-2xl mb-12 leading-relaxed font-light">
          When life feels heavy or disconnected, having a warm, non-judgmental space to explore your inner world makes all the difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => onNavigate('booking')}
            className="px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-3 transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: COLORS.sage, color: '#FFF' }}
          >
            Begin Your Journey <ArrowRight size={20} />
          </button>
          <button 
            onClick={() => onNavigate('services')}
            className="px-8 py-4 rounded-full font-medium text-lg border transition-all hover:bg-black/5"
            style={{ borderColor: COLORS.sand }}
          >
            Explore Services
          </button>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="grid md:grid-cols-3 gap-12 mb-32">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: COLORS.sageLight }}>
            <Heart className="text-[#8DA07B]" size={24} />
          </div>
          <h3 className="text-xl font-serif">Compassionate Care</h3>
          <p className="text-sm leading-relaxed opacity-70">
            A gentle, person-centered approach that prioritizes your emotional safety and human experience over clinical labels.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: COLORS.sageLight }}>
            <Shield className="text-[#8DA07B]" size={24} />
          </div>
          <h3 className="text-xl font-serif">Deep Trust</h3>
          <p className="text-sm leading-relaxed opacity-70">
            Your privacy is sacred. We build a foundation of mutual respect and confidentiality from the very first minute.
          </p>
        </div>
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: COLORS.sageLight }}>
            <Sparkles className="text-[#8DA07B]" size={24} />
          </div>
          <h3 className="text-xl font-serif">Lasting Growth</h3>
          <p className="text-sm leading-relaxed opacity-70">
            Beyond just coping, we work towards authentic transformation and a life that feels aligned with your true values.
          </p>
        </div>
      </section>

      {/* Intro to Therapist */}
      <section className="py-20 px-8 md:px-16 rounded-[3rem] flex flex-col md:flex-row items-center gap-12" style={{ backgroundColor: COLORS.sageLight }}>
        <div className="w-full md:w-1/3">
           <img 
            src="https://picsum.photos/seed/therapist/400/500" 
            alt="The Therapist" 
            className="w-full h-auto rounded-[2rem] shadow-sm grayscale-[30%]"
           />
        </div>
        <div className="w-full md:w-2/3 space-y-6">
          <h2 className="text-3xl font-serif">Hi, I'm Dr. Elena Vance.</h2>
          <p className="text-lg opacity-80 leading-relaxed italic">
            "I believe that therapy shouldn't feel like a medical appointment. It's a conversation between two humans where one is trained to help the other see what they can't yet see themselves."
          </p>
          <button 
            onClick={() => onNavigate('about')}
            className="text-sm font-medium underline underline-offset-8 decoration-1"
          >
            Learn more about my background
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
