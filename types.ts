export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FeatureItem {
  title: string;
  description?: string;
}