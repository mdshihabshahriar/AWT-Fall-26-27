"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Msg = { type: "success" | "error"; text: string } | null;

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}{" "}
        {full ? (
          <span className="reg-full">FULL</span>
        ) : (
          <span>{MAX_SEATS - course.enrolled} seats left</span>
        )}
      </td>
      <td>
        <button className="reg-btn" onClick={() => onTake(course.code)}>Take</button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  total: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, total, onDrop }: RegisteredListProps) {
  return (
    <div className="reg-panel">
      <h2 style={{ marginTop: 0 }}>Registered courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {registered.map((c) => (
            <li key={c.code}>
              <span>{c.code} - {c.name} ({c.credits} cr)</span>
              <button className="reg-btn drop" onClick={() => onDrop(c.code)}>Drop</button>
            </li>
          ))}
        </ul>
      )}
      <p><strong>Total credits: {total} / {MAX_CREDITS}</strong></p>
    </div>
  );
}

function MessageBox({ message }: { message: Msg }) {
  if (!message) return <div className="reg-msg" />;
  return <div className={`reg-msg ${message.type}`}>{message.text}</div>;
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Msg>(null);

  const total = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. Duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ type: "error", text: `You have already taken ${code}.` });
      return;
    }

    // 2. Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
      });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ type: "error", text: `${code} is FULL (${course.enrolled}/${MAX_SEATS}).` });
      return;
    }

    // 4. Credit limit
    if (total + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${total} cr).`,
      });
      return;
    }

    // Success: immutable updates
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ type: "success", text: `${code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "success", text: `${code} dropped.` });
  }

  return (
    <main>
      <h1>Register courses</h1>
      <MessageBox message={message} />
      <table>
        <thead>
          <tr>
            <th>Code</th><th>Name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th></th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
      <RegisteredList registered={registered} total={total} onDrop={handleDrop} />
    </main>
  );
}