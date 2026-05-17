'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItemData {
  question: string;
  answer: string;
}

interface AccordionItemProps {
  item: AccordionItemData;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className={cn(
          'w-full flex items-center justify-between gap-4 px-5 py-4 text-left',
          isOpen ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'
        )}
        aria-expanded={isOpen}
      >
        <span className="font-semibold text-gray-900 text-sm md:text-base pr-4">{item.question}</span>
        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
          {isOpen ? (
            <Minus className="w-3 h-3 text-primary" />
          ) : (
            <Plus className="w-3 h-3 text-primary" />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-4 pt-3 text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
          {item.answer}
        </div>
      )}
    </div>
  );
}

interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({ items, allowMultiple = false, className }: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggle = (index: number) => {
    if (allowMultiple) {
      setOpenIndices(prev =>
        prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndices(prev => (prev[0] === index ? [] : [index]));
    }
  };

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          item={item}
          isOpen={openIndices.includes(index)}
          onToggle={() => toggle(index)}
        />
      ))}
    </div>
  );
}
