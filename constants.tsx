
import React from 'react';
import { Service, FAQ } from './types';

export const COLORS = {
  bg: '#F9F7F2', // Warm Beige / Linen
  sage: '#B2C2A2', // Muted Sage
  sageLight: '#E8EFE3', // Pale Sage
  sand: '#D4C4B5', // Soft Sand
  text: '#4A443F', // Deep Charcoal/Brown (Softer than black)
  textLight: '#7A726A', // Muted text
  accent: '#A8917A', // Muted Earthy Accent
};

export const SERVICES: Service[] = [
  {
    id: 'anxiety',
    title: 'Anxiety & Stress Support',
    description: 'When the world feels loud and your mind won\'t stop racing, we work together to find your center and build sustainable tools for calm.',
    whoItIsFor: 'Individuals feeling overwhelmed by daily life, panic, or persistent worry.',
    outcome: 'A nervous system that feels more regulated and a mind that feels more like a friend than a foe.'
  },
  {
    id: 'trauma',
    title: 'Trauma-Informed Healing',
    description: 'Gently processing past experiences at a pace that feels safe for you. We focus on healing the body and the mind in tandem.',
    whoItIsFor: 'Those carrying the weight of past events that continue to impact their present.',
    outcome: 'A sense of safety within your own skin and the freedom to define your future.'
  },
  {
    id: 'relationships',
    title: 'Relationship Dynamics',
    description: 'Exploring how we connect with others and learning to communicate our needs with clarity and compassion.',
    whoItIsFor: 'Anyone struggling with boundary setting, conflict, or feeling disconnected in their relationships.',
    outcome: 'Deeper connections and the confidence to show up authentically with others.'
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'How do I know if therapy is right for me?',
    answer: 'If you feel like you\'re struggling to cope with daily life, or simply want a safe space to explore your thoughts and feelings, therapy can be incredibly beneficial. Most people find that the simple act of being heard without judgment provides significant relief.'
  },
  {
    question: 'What happens during the first session?',
    answer: 'The first session is a "get to know you" time. We\'ll talk about what brought you here, what you hope to achieve, and most importantly, we\'ll see if we feel like a good match. There is no pressure to dive into difficult topics right away.'
  },
  {
    question: 'How long does therapy usually take?',
    answer: 'This varies greatly for everyone. Some people find short-term support (8-12 weeks) helpful for specific goals, while others prefer ongoing support for deeper exploration. We will check in regularly to ensure the pace feels right for you.'
  },
  {
    question: 'Is our work confidential?',
    answer: 'Yes, absolutely. Confidentiality is the cornerstone of therapy. Everything we discuss is private, with very few legal exceptions related to safety, which we will discuss in detail during our first meeting.'
  }
];
