import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

interface AccordionProps {
  items: FAQItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`
            border rounded-xl overflow-hidden transition-all duration-300
            ${activeIndex === index 
              ? 'bg-brand-card border-brand-red/30 shadow-[0_0_15px_rgba(0,0,0,0.5)]' 
              : 'bg-white/5 border-white/5 hover:border-white/10'
            }
          `}
        >
          <button
            className="w-full flex justify-between items-center p-6 text-left transition-colors"
            onClick={() => toggleIndex(index)}
          >
            <span className={`text-lg font-poppins font-medium pr-4 ${activeIndex === index ? 'text-white' : 'text-gray-400'}`}>
              {item.question}
            </span>
            {activeIndex === index ? (
              <ChevronUp className="text-brand-red min-w-[24px]" />
            ) : (
              <ChevronDown className="text-gray-500 min-w-[24px]" />
            )}
          </button>
          
          <div 
            className={`transition-all duration-300 ease-in-out ${
              activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="p-6 pt-0 text-gray-400 font-poppins font-light leading-relaxed border-t border-white/5 mt-2">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;