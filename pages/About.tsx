
import React from 'react';
import { COLORS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <h1 className="text-4xl md:text-5xl font-serif mb-12">Nice to meet you.</h1>
      
      <div className="prose prose-lg max-w-none text-opacity-80 leading-relaxed">
        <p className="mb-8">
          I started my journey into psychotherapy because I saw how often people felt unheard in traditional medical settings. My goal is to bridge that gap with a practice that feels grounded, warm, and deeply personal.
        </p>
        
        <h2 className="text-2xl font-serif mt-16 mb-6">My Philosophy</h2>
        <p className="mb-8">
          I believe that every individual holds the internal wisdom needed to heal; sometimes that wisdom just gets clouded by trauma, stress, or the expectations of others. My role isn't to "fix" you, but to walk alongside you as we clear those clouds together.
        </p>

        <div className="p-8 md:p-12 rounded-[2.5rem] my-16 flex flex-col md:flex-row gap-12" style={{ backgroundColor: COLORS.sand + '33' }}>
          <div className="md:w-1/2">
            <h3 className="text-xl font-serif mb-4">Educational Background</h3>
            <ul className="text-sm space-y-3 opacity-70">
              <li>Ph.D. in Clinical Psychology, University of Metta</li>
              <li>M.A. in Counseling Psychology, Pacifica Institute</li>
              <li>Licensed Marriage & Family Therapist (LMFT #123456)</li>
            </ul>
          </div>
          <div className="md:w-1/2">
            <h3 className="text-xl font-serif mb-4">Specialized Training</h3>
            <ul className="text-sm space-y-3 opacity-70">
              <li>Trauma-Focused Cognitive Behavioral Therapy</li>
              <li>Mindfulness-Based Stress Reduction (MBSR)</li>
              <li>Somatic Experiencing (Advanced Practitioner)</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-serif mt-16 mb-6">A Human Approach</h2>
        <p className="mb-12">
          In our sessions, you can expect a mixture of deep listening, gentle challenging, and practical skill-building. We might use creative expression, mindfulness, or traditional talk therapy—whatever aligns best with your comfort and needs.
        </p>
      </div>

      <div className="mt-12 text-center">
        <p className="text-sm opacity-50 mb-6 italic">Member of the American Psychological Association</p>
      </div>
    </div>
  );
};

export default About;
