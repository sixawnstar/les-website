import Link from "next/link";

const navItems: { href: string; label: string }[] = [
  { href: "/", label: "首页" },
  { href: "/courses", label: "课程中心" },
  { href: "/coaches", label: "教练团队" },
  { href: "/services", label: "上门服务" },
  { href: "/pricing", label: "收费与套餐" },
  { href: "/blog", label: "运动文章" },
  { href: "/contact", label: "预约与咨询" },
];

export default function Navbar() {
  return (
    <header className="border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-lg font-semibold tracking-tight">
            上门体育·运动到家
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-700 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#f0471d]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden rounded-full bg-[#f0471d] px-4 py-2 text-sm font-medium text-white hover:bg-[#d43f19] md:inline-flex"
        >
          立即预约
        </Link>
      </div>
    </header>
  );
}

