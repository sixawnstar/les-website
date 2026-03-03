import { coaches } from "@/data/coaches";
import { CoachCard } from "@/components/CoachCard";

export default function CoachesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">COACHES</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          教练团队
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          所有上门体育课程均由持证、经过筛选的专业教练执教。你可以先了解他们的擅长方向与服务区域，再进行预约咨询。
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {coaches.map((coach) => (
          <CoachCard key={coach.id} coach={coach} />
        ))}
      </div>
    </section>
  );
}
