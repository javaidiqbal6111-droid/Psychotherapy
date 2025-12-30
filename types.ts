
export interface Service {
  id: string;
  title: string;
  description: string;
  whoItIsFor: string;
  outcome: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export type Page = 'home' | 'about' | 'services' | 'faq' | 'booking' | 'fees' | 'contact';
