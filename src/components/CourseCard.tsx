import Link from "next/link";
import type { Course } from "@/types/domain";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 shadow-sm shadow-zinc-100">
      <div className="space-y-2">
        <h2 className="text-base font-semibold text-zinc-900 md:text-lg">
          {course.title}
        </h2>
        <p className="text-xs text-[#f0471d]">
          {course.tags.join(" · ")} · {course.level}
        </p>
        <p className="text-xs text-zinc-600 md:text-sm">
          {course.shortDescription}
        </p>
      </div>
      <div className="mt-4 flex items-end justify-between text-xs md:text-sm">
        <div className="space-y-1">
          <p className="font-medium text-zinc-900">
            ￥{course.priceFrom}
            {course.priceTo ? ` - ￥${course.priceTo}` : ""} / 节
          </p>
          <p className="text-zinc-500">{course.duration}</p>
        </div>
        <Link
          href={`/courses/${course.slug}`}
          className="inline-flex items-center rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white"
        >
          查看详情
        </Link>
      </div>
    </article>
  );
}

