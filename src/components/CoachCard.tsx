import Link from "next/link";
import type { Coach } from "@/types/domain";

interface CoachCardProps {
  coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm shadow-zinc-100">
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900 md:text-lg">
          {coach.name}
        </h2>
        <p className="text-xs text-[#f0471d]">
          擅长项目：{coach.specialties.join(" · ")}
        </p>
        <p className="text-xs text-zinc-600 md:text-sm line-clamp-3">
          {coach.bio}
        </p>
      </div>
      <div className="mt-4 flex items-end justify-between text-xs md:text-sm">
        <div className="space-y-1">
          <p className="text-zinc-700">
            从业年限：{coach.years} 年 · 评分 {coach.rating.toFixed(1)} / 5
          </p>
          <p className="text-zinc-500">
            服务城市：{coach.serviceCities.join("、")}
          </p>
        </div>
        <Link
          href={`/coaches/${coach.slug}`}
          className="inline-flex items-center rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white"
        >
          查看详情
        </Link>
      </div>
    </article>
  );
}

