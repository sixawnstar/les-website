import type { Metadata } from "next";

const defaultTitle = "上门体育服务 | 上门私教与体能课程";
const defaultDescription =
  "提供上门体育私教、少儿体能、康复训练等课程，专业持证教练上门服务，覆盖家庭、小区会所与办公室场景，支持在线预约与咨询。";

export const siteConfig = {
  name: "上门体育·运动到家",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  description: defaultDescription,
};

export function createMetadata(
  overrides: Metadata = {},
  options?: { title?: string; description?: string },
): Metadata {
  const title = options?.title ?? defaultTitle;
  const description = options?.description ?? defaultDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      type: "website",
    },
    alternates: {
      canonical: siteConfig.url,
    },
    ...overrides,
  };
}

