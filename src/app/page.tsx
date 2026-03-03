import Link from "next/link";

export default function Home() {
  return (
    <section className="bg-gradient-to-b from-zinc-50 to-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 md:flex-row md:items-center md:py-20 md:px-6">
        <div className="flex-1 space-y-6">
          <p className="text-sm font-medium text-[#f0471d]">
            上门体育 · 城市家庭与办公室运动解决方案
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl lg:text-5xl">
            专业教练上门到家，
            <br />
            让运动变得更轻松。
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
            少儿体能、成人塑形、康复训练、篮球羽毛球等多种课程，全部支持教练上门服务。
            无需通勤、灵活约课时间，为你和家人定制专属运动计划。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#f0471d] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#d43f19]"
            >
              立即预约体验课
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 px-6 py-2.5 text-sm font-medium text-zinc-800"
            >
              查看全部课程
            </Link>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
            <span>持证专业教练</span>
            <span>一对一/小班上门服务</span>
            <span>覆盖家庭 · 小区会所 · 办公室</span>
          </div>
        </div>
        <div className="flex-1 rounded-3xl border border-dashed border-[#f0471d]/20 bg-[#f0471d]/5 p-6 text-sm text-[#7a240f]">
          <h2 className="mb-3 text-base font-semibold">典型上门服务场景</h2>
          <ul className="space-y-2">
            <li>· 针对少儿的体能与协调性训练，提升专注力与自信心</li>
            <li>· 上班族下班后在家完成一对一力量与塑形训练</li>
            <li>· 产后人群居家恢复体态与基础体能</li>
            <li>· 小区会所/办公室会议室，定期团体运动课程</li>
          </ul>
          <p className="mt-4 text-xs text-[#a53012]">
            如需了解具体服务城市与上门范围，可前往「上门服务」页面查看详情。
          </p>
        </div>
      </div>
    </section>
  );
}
