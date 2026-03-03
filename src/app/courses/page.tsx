import { courses } from "@/data/courses";
import { CourseCard } from "@/components/CourseCard";

export default function CoursesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
      <header className="mb-6 space-y-2">
        <p className="text-xs font-medium text-[#f0471d]">COURSES</p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 md:text-3xl">
          课程中心
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          提供少儿体能、成人塑形、康复训练、办公室团体等多种上门课程。你可以根据人群与场景选择合适的方案，后续也可让顾问协助推荐。
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}
