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
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className={cn(
          'w-full flex items-center justify-between gap-4 px-6 py-4 text-left transition-colors duration-200',
          isOpen ? 'bg-primary/5' : 'bg-white hover:bg-gray-50'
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
      <div
        className={cn(
          'overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-96' : 'max-h-0'
        )}
      >
        <div className="px-6 pb-5 pt-2 text-sm text-muted leading-relaxed border-t border-border bg-white">
          {item.answer}
        </div>
      </div>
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
    <div className={cn('flex flex-col gap-3', className)}>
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
