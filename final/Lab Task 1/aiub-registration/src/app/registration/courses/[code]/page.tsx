import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export function generateStaticParams() {
  return initialCourses.map((c) => ({ code: c.code.replace(" ", "-") }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main>
      <h1>{course.code}</h1>
      <div className="reg-card">
        <p><strong>Name:</strong> {course.name}</p>
        <p><strong>Credits:</strong> {course.credits}</p>
        <p><strong>Prerequisite:</strong> {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>
          <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS}{" "}
          {course.enrolled >= MAX_SEATS ? (
            <span className="reg-full">FULL</span>
          ) : (
            <span>({MAX_SEATS - course.enrolled} seats left)</span>
          )}
        </p>
        <p>
          {missing ? (
            <span className="reg-full">Not eligible: missing {missing}</span>
          ) : (
            <span className="reg-ok">Eligible</span>
          )}
        </p>
      </div>
    </main>
  );
}