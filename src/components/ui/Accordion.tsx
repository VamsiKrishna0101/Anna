import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

// ============================================
// TYPES
// ============================================

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items?: AccordionItem[];
  children?: React.ReactNode;
  title?: string;
  isOpen?: boolean;
  onToggle?: () => void;
  allowMultiple?: boolean;
  defaultOpen?: string[];
  className?: string;
  itemClassName?: string;
  onChange?: (openIds: string[]) => void;
}

export interface AccordionItemProps {
  item: AccordionItem;
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

// ============================================
// ACCORDION ITEM COMPONENT
// ============================================

const AccordionItemComponent: React.FC<AccordionItemProps> = ({
  item,
  isOpen,
  onToggle,
  className = '',
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  useEffect(() => {
    if (contentRef.current) {
      const contentHeight = contentRef.current.scrollHeight;
      setHeight(contentHeight);
    }
  }, [item.content]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  }, [onToggle]);

  return (
    <div className={`accordion-item ${isOpen ? 'accordion-item--open' : ''} ${className}`}>
      <button
        type="button"
        className="accordion-trigger"
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${item.id}`}
        id={`accordion-header-${item.id}`}
      >
        <span className="accordion-title">{item.title}</span>
        <motion.span
          className="accordion-icon"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          aria-hidden="true"
        >
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <motion.div
        id={`accordion-content-${item.id}`}
        role="region"
        aria-labelledby={`accordion-header-${item.id}`}
        className="accordion-content"
        initial={false}
        animate={{
          height: isOpen ? height : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{
          height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
          opacity: { duration: 0.2, ease: 'easeOut' },
        }}
        style={{ overflow: 'hidden' }}
      >
        <div ref={contentRef} className="accordion-content-inner">
          {item.content}
        </div>
      </motion.div>
    </div>
  );
};

// ============================================
// MAIN ACCORDION COMPONENT
// ============================================

export const Accordion: React.FC<AccordionProps> = ({
  items,
  children,
  title,
  isOpen,
  onToggle,
  allowMultiple = false,
  defaultOpen = [],
  className = '',
  itemClassName = '',
  onChange,
}) => {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(defaultOpen));

  const handleToggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const newOpenIds = new Set(prev);
      
      if (allowMultiple) {
        if (newOpenIds.has(id)) {
          newOpenIds.delete(id);
        } else {
          newOpenIds.add(id);
        }
      } else {
        if (newOpenIds.has(id)) {
          newOpenIds.clear();
        } else {
          newOpenIds.clear();
          newOpenIds.add(id);
        }
      }
      
      const openIdsArray = Array.from(newOpenIds);
      onChange?.(openIdsArray);
      
      return newOpenIds;
    });
  }, [allowMultiple, onChange]);

  const isItemOpen = useCallback((id: string) => openIds.has(id), [openIds]);

  if (!items && title) {
    return (
      <AccordionItemComponent
        item={{ id: title, title, content: children }}
        isOpen={!!isOpen}
        onToggle={onToggle ?? (() => undefined)}
        className={className}
      />
    );
  }

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div 
      className={`accordion ${className}`}
      role="presentation"
    >
      {items.map((item) => (
        <AccordionItemComponent
          key={item.id}
          item={item}
        isOpen={isItemOpen(item.id)}
          onToggle={() => handleToggle(item.id)}
          className={itemClassName}
        />
      ))}
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================

export default Accordion;
