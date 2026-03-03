import { notFound } from "next/navigation";
import { getCourseBySlug } from "@/data/courses";
import { courses } from "@/data/courses";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import type { Metadata } from "next";

interface CourseDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({
  params,
}: CourseDetailPageProps): Metadata {
  const course = getCourseBySlug(params.slug);

  if (!course) {
    return {
      title: "课程未找到 | 上门体育",
    };
  }

  return {
    title: `${course.title} | 上门体育上门课程`,
    description: course.shortDescription,
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = getCourseBySlug(params.slug);

  if (!course) {
    return notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">COURSE DETAIL</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          {course.title}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          {course.shortDescription}
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <article className="space-y-6 text-sm leading-relaxed text-zinc-700 md:text-base">
          <section className="rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="mb-2 text-sm font-semibold text-zinc-900 md:text-base">
              课程介绍
            </h2>
            <p>{course.content}</p>
          </section>
          <section className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-700 md:text-sm">
              <p className="text-zinc-500">适合人群</p>
              <ul className="mt-2 space-y-1">
                {course.suitableFor.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-700 md:text-sm">
              <p className="text-zinc-500">上门城市与区域</p>
              <ul className="mt-2 space-y-1">
                {course.serviceArea.map((area) => (
                  <li key={area}>· {area}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-700 md:text-sm">
              <p className="text-zinc-500">课时与价格</p>
              <p className="mt-2 font-medium text-zinc-900">
                ￥{course.priceFrom}
                {course.priceTo ? ` - ￥${course.priceTo}` : ""} / 节
              </p>
              <p className="mt-1">{course.duration}</p>
            </div>
          </section>
          {course.faqs.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-zinc-900 md:text-base">
                与本课程相关的常见问题
              </h2>
              <FAQAccordion items={course.faqs} />
            </section>
          )}
        </article>
        <aside className="space-y-4 text-xs text-zinc-600 md:text-sm">
          <div className="rounded-xl border border-[#f0471d]/20 bg-[#f0471d]/5 p-4">
            <h2 className="mb-2 text-sm font-semibold text-zinc-900 md:text-base">
              立即预约本课程
            </h2>
            <p>
              在预约表单中选择「{course.title}
              」，我们会根据你的城市与时间安排，为你匹配合适的教练与排期。
            </p>
          </div>
        </aside>
      </div>
      <CTASection />
    </section>
  );
}
