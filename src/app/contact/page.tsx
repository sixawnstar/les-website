import { BookingForm } from "@/components/Form/BookingForm";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">CONTACT</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          预约与咨询
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          填写下方表单，我们会尽快联系你确认上门时间与课程安排。也可通过电话或微信添加客服进行沟通。
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
        <BookingForm />
        <aside className="space-y-3 text-xs text-zinc-600">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-4">
            <h2 className="mb-2 text-sm font-semibold text-zinc-900">
              其他联系方式
            </h2>
            <p>可在此放置客服电话与客服微信二维码说明。</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
