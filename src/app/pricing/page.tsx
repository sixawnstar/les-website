export default function PricingPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">PRICING</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          收费与套餐
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          本页面将展示标准课时价格、课程套餐与退款/改期政策，降低用户咨询成本并提升信任感。
        </p>
      </header>
      <div className="rounded-xl border border-dashed border-zinc-200 bg-zinc-50/60 p-6 text-sm text-zinc-600">
        这里暂时为价格与套餐信息的占位区域。后续可根据实际业务设计不同城市/课程类型的价格表以及优惠套餐。
      </div>
    </section>
  );
}
