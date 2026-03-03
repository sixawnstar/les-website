import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getPostBySlug } from "@/data/blogPosts";

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: BlogDetailPageProps): Metadata {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "文章未找到 | 上门体育",
    };
  }

  return {
    title: `${post.title} | 上门体育运动文章`,
    description: post.summary,
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return notFound();
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">BLOG POST</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          {post.title}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          {post.summary}
        </p>
      </header>
      <article className="rounded-xl border border-zinc-200 bg-white p-5 text-sm leading-relaxed text-zinc-700 shadow-sm shadow-zinc-100 md:p-6 md:text-base">
        <p className="mb-4 text-xs text-zinc-500 md:text-sm">
          发布于 {post.publishedAt}
        </p>
        <p>{post.content}</p>
      </article>
    </section>
  );
}
