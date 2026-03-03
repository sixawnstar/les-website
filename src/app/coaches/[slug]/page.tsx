import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { coaches, getCoachBySlug } from "@/data/coaches";
import { CTASection } from "@/components/CTASection";

interface CoachDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return coaches.map((coach) => ({ slug: coach.slug }));
}

export function generateMetadata({
  params,
}: CoachDetailPageProps): Metadata {
  const coach = getCoachBySlug(params.slug);

  if (!coach) {
    return {
      title: "教练未找到 | 上门体育",
    };
  }

  return {
    title: `${coach.name} | 上门体育上门教练`,
    description: coach.bio.slice(0, 80),
  };
}

export default function CoachDetailPage({ params }: CoachDetailPageProps) {
  const coach = getCoachBySlug(params.slug);

  if (!coach) {
    return notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">COACH DETAIL</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          {coach.name}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          {coach.bio}
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <article className="space-y-6 text-sm leading-relaxed text-zinc-700 md:text-base">
          <section className="rounded-xl border border-zinc-200 bg-white p-5">
            <h2 className="mb-2 text-sm font-semibold text-zinc-900 md:text-base">
              教练简介与擅长方向
            </h2>
            <p>从业年限：{coach.years} 年</p>
            <p className="mt-1">
              擅长项目：{coach.specialties.join(" · ")}
            </p>
            <p className="mt-1">
              服务城市：{coach.serviceCities.join("、")}
            </p>
          </section>
          {coach.certificates.length > 0 && (
            <section className="rounded-xl border border-zinc-200 bg-white p-5">
              <h2 className="mb-2 text-sm font-semibold text-zinc-900 md:text-base">
                资质与认证
              </h2>
              <ul className="space-y-1 text-xs text-zinc-700 md:text-sm">
                {coach.certificates.map((cert) => (
                  <li key={cert}>· {cert}</li>
                ))}
              </ul>
            </section>
          )}
          {coach.reviews.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-zinc-900 md:text-base">
                学员评价
              </h2>
              <div className="space-y-3">
                {coach.reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-xl border border-zinc-200 bg-white p-4 text-xs text-zinc-700 md:text-sm"
                  >
                    <p className="font-medium text-zinc-900">
                      {review.userName}
                    </p>
                    <p className="mt-1">{review.content}</p>
                    <p className="mt-1 text-zinc-500">
                      评分：{review.rating} / 5
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
        <aside className="space-y-4 text-xs text-zinc-600 md:text-sm">
          <div className="rounded-xl border border-[#f0471d]/20 bg-[#f0471d]/5 p-4">
            <h2 className="mb-2 text-sm font-semibold text-zinc-900 md:text-base">
              预约本教练
            </h2>
            <p>
              在预约表单中备注「优先意向教练：{coach.name}
              」，我们会尽量为你安排该教练的上门时间档期。
            </p>
          </div>
        </aside>
      </div>
      <CTASection />
    </section>
  );
}
