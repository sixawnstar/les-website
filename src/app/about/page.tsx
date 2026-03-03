export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">ABOUT</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          关于我们
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          这里将介绍品牌故事、团队背景与服务理念，帮助用户建立对上门体育服务的信任。
        </p>
      </header>
      <div className="space-y-4 text-sm leading-relaxed text-zinc-600 md:text-base">
        <p>
          本页面目前为内容占位与布局骨架。后续会补充公司简介、资质认证、教练甄选标准以及服务保障机制等详细信息。
        </p>
        <p>
          你可以在这里放置企业客户案例、合作伙伴 Logo 等内容，为后续投放广告与商务合作提供承载页面。
        </p>
      </div>
    </section>
  );
}
