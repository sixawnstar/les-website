import type { FAQItem } from "@/types/domain";

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  return (
    <div className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-zinc-900">
            <span>{item.question}</span>
            <span className="ml-4 text-xs text-zinc-400 group-open:hidden">
              展开
            </span>
            <span className="ml-4 hidden text-xs text-zinc-400 group-open:inline">
              收起
            </span>
          </summary>
          <div className="border-t border-zinc-100 px-4 py-3 text-xs text-zinc-600 md:text-sm">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}

