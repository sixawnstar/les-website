import { commonFaqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/FAQAccordion";

export default function FAQPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">FAQ</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          常见问题
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          这里将整理用户最关心的问题，并以结构化的方式呈现，方便搜索与检索。
        </p>
      </header>
      <div className="space-y-4">
        <FAQAccordion items={commonFaqs} />
      </div>
    </section>
  );
}
