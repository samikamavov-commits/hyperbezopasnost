import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export type AccordionItem = { id: string; question: string; answer: string };

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  return (
    <div className="accordion">
      {items.map((item) => {
        const open = openId === item.id;
        const contentId = `acc-${item.id}`;
        const btnId = `acc-btn-${item.id}`;
        return (
          <div className={cn('acc-item', open && 'is-open')} key={item.id}>
            <h3 className="acc-heading">
              <button
                id={btnId}
                type="button"
                className="acc-trigger"
                aria-expanded={open}
                aria-controls={contentId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span className="acc-question">{item.question}</span>
                <span className="acc-icon" aria-hidden="true">
                  <ChevronDown size={20} />
                </span>
              </button>
            </h3>
            <div
              id={contentId}
              role="region"
              aria-labelledby={btnId}
              className="acc-panel"
              style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
            >
              <div className="acc-panel-inner">
                <p className="acc-answer">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
      <style>{`
        .accordion { border-top: 1px solid var(--line-light); }
        .acc-item { border-bottom: 1px solid var(--line-light); }
        .acc-trigger {
          width: 100%;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          padding: 24px 0;
          text-align: left;
          cursor: pointer;
        }
        .acc-question {
          font-size: clamp(1.05rem, 2vw, 1.3rem);
          line-height: 1.3;
          font-weight: 500;
          letter-spacing: -0.01em;
          color: var(--ink);
          padding-right: 16px;
        }
        .acc-icon {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--muted-light);
          transition: transform var(--t-ui) var(--ease), color var(--t-fast) var(--ease);
          margin-top: 2px;
        }
        .acc-item.is-open .acc-icon { transform: rotate(180deg); color: var(--signal); }
        .acc-panel {
          display: grid;
          transition: grid-template-rows var(--t-ui) var(--ease);
        }
        .acc-panel-inner { overflow: hidden; }
        .acc-answer {
          padding: 0 56px 28px 0;
          color: var(--muted-light);
          font-size: 16px;
          line-height: 1.8;
          max-width: 860px;
        }
        @media (max-width: 640px) { .acc-answer { padding-right: 0; } }
      `}</style>
    </div>
  );
}
