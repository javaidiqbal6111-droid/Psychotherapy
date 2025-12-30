
import React from 'react';
import { COLORS } from '../constants';

const Fees: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <h1 className="text-4xl md:text-5xl font-serif mb-12">Transparent Pricing</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-serif mb-4">Session Rates</h2>
            <div className="p-6 rounded-3xl bg-white/40 border space-y-4" style={{ borderColor: COLORS.sand + '44' }}>
              <div className="flex justify-between items-center">
                <span className="opacity-70">15-Minute Consultation</span>
                <span className="font-serif">Free</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="opacity-70">50-Minute Individual Session</span>
                <span className="font-serif">$175</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="opacity-70">Intake / First Session (75 min)</span>
                <span className="font-serif">$225</span>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">Good Faith Estimate</h2>
            <p className="text-sm opacity-70 leading-relaxed">
              Under the law, health care providers need to give patients who don’t have insurance or who are not using insurance an estimate of the bill for medical items and services.
            </p>
          </section>
        </div>

        <div className="space-y-8">
          <section className="p-8 rounded-[2.5rem]" style={{ backgroundColor: COLORS.sageLight }}>
            <h2 className="text-2xl font-serif mb-4">Insurance</h2>
            <p className="text-sm opacity-80 leading-relaxed mb-6">
              I am currently an "out-of-network" provider. This means I do not bill insurance companies directly. However, I can provide you with a monthly "superbill" that you may submit to your insurance company for potential reimbursement.
            </p>
            <h4 className="text-xs font-sans uppercase tracking-widest opacity-60 mb-2">Questions for your insurance</h4>
            <ul className="text-xs space-y-2 opacity-60 list-disc pl-4 italic">
              <li>"Do I have out-of-network behavioral health benefits?"</li>
              <li>"What is my out-of-network deductible?"</li>
              <li>"What is the reimbursement rate for CPT code 90834?"</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif mb-4">Payment Methods</h2>
            <p className="text-sm opacity-70 leading-relaxed">
              I accept all major credit cards, as well as HSA (Health Savings Account) and FSA (Flexible Spending Account) cards.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Fees;
