import type { BlogPost } from "@/types/domain";

export const blogPosts: BlogPost[] = [
  {
    id: "kids-home-training",
    slug: "shaonian-shangmen-tineng-ke-de-sihe-renqun",
    title: "哪些孩子适合上门少儿体能课？家长需要提前了解什么",
    summary:
      "从年龄段、性格特点与家庭场景三个维度，拆解上门少儿体能课适合的人群与注意事项。",
    category: "少儿体能",
    tags: ["少儿体能", "上门体育", "家庭教育"],
    publishedAt: "2025-01-10",
    updatedAt: "2025-01-10",
    content:
      "本文将从孩子当前的体能基础、注意力情况以及家庭时间安排三个方面，帮助家长判断是否适合开启上门少儿体能课程。同时，我们也会介绍课程中常见的训练内容与安全保护措施，方便家长提前和孩子沟通预期。",
  },
  {
    id: "office-activity",
    slug: "bangongshi-shangmen-yundong-ke-de-shiwu-anli",
    title: "办公室上门运动课实战案例：如何在 45 分钟里让同事动起来",
    summary:
      "结合真实企业项目，分享一次办公室上门运动课从策划到落地的完整流程。",
    category: "办公室运动",
    tags: ["企业团建", "办公室运动", "上门体育"],
    publishedAt: "2025-02-02",
    content:
      "对于很多企业来说，如何在有限的时间与空间里，让不同基础水平的员工都能参与运动，是一件具有挑战的事情。文章将以一个实际项目为例，拆解我们如何沟通需求、设计课程结构以及在现场进行风险控制与氛围调动。",
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

