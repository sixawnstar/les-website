export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">SERVICES</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          上门服务说明
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          这里会详细介绍上门服务流程、服务区域、注意事项与安全保障机制，帮助用户提前了解体验细节。
        </p>
      </header>
      <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 p-6 text-sm text-zinc-600 space-y-3">
        <p>后续将补充：</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>标准上门服务流程（预约确认、教练到达、课程结束与反馈等）</li>
          <li>覆盖城市与具体上门区域说明</li>
          <li>安全与隐私保障措施</li>
        </ul>
      </div>
    </section>
  );
}
