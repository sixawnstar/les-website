import Link from "next/link";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = "想了解更适合你的上门课程？",
  description = "留下联系方式与大致需求，我们会为你推荐合适的教练与课程组合。",
}: CTASectionProps) {
  return (
    <section className="mt-12 rounded-2xl border border-[#f0471d]/20 bg-[#f0471d]/5 px-6 py-8 text-center md:px-10 md:py-10">
      <h2 className="text-lg font-semibold text-zinc-900 md:text-xl">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-2xl text-xs text-[#7a240f] md:text-sm">
        {description}
      </p>
      <div className="mt-4 flex justify-center gap-3 text-sm">
        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-[#f0471d] px-6 py-2 text-xs font-medium text-white hover:bg-[#d43f19] md:text-sm"
        >
          预约上门体验
        </Link>
        <Link
          href="/courses"
          className="inline-flex items-center rounded-full border border-[#f0471d]/40 bg-white px-6 py-2 text-xs font-medium text-[#f0471d] md:text-sm"
        >
          浏览全部课程
        </Link>
      </div>
    </section>
  );
}

