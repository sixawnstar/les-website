import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-xs text-zinc-500 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-medium text-zinc-700">
            上门体育·运动到家 &copy; {new Date().getFullYear()}
          </p>
          <p className="mt-1">
            专业上门体育私教 · 少儿体能 · 康复训练 · 企业团建
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/about" className="hover:text-zinc-700">
            关于我们
          </Link>
          <Link href="/services" className="hover:text-zinc-700">
            上门服务说明
          </Link>
          <Link href="/faq" className="hover:text-zinc-700">
            常见问题
          </Link>
          <Link href="/privacy" className="hover:text-zinc-700">
            隐私政策
          </Link>
          <Link href="/terms" className="hover:text-zinc-700">
            使用条款
          </Link>
        </div>
      </div>
    </footer>
  );
}

