import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">BLOG</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          运动知识与上门指导
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          围绕少儿体能、上班族健康、办公室运动与上门体育场景，我们会持续输出实用的运动知识文章，帮助你更科学地安排运动计划。
        </p>
      </header>
      <div className="space-y-4">
        {blogPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700 shadow-sm shadow-zinc-100 md:p-5"
          >
            <header className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-wide text-[#f0471d]">
                {post.category}
              </p>
              <h2 className="text-base font-semibold text-zinc-900 md:text-lg">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-xs text-zinc-500">
                发布于 {post.publishedAt}
              </p>
            </header>
            <p className="mt-2 text-xs text-zinc-600 md:text-sm">
              {post.summary}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <p>标签：{post.tags.join(" · ")}</p>
              <Link
                href={`/blog/${post.slug}`}
                className="text-[#f0471d] hover:underline"
              >
                阅读全文
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
