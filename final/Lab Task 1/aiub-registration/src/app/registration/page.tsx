'use client';
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <main>
      <h1>AIUB Course Registration</h1>
      <p>Welcome, <strong>{student.name}</strong></p>
      <p>Student ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2>Registration rules (checked in this order)</h2>
      <ol className="reg-rules">
        <li>No duplicate: you cannot take a course twice.</li>
        <li>Prerequisite: every prerequisite must be completed.</li>
        <li>Seat limit: a course holds at most {MAX_SEATS} students.</li>
        <li>Credit limit: at most {MAX_CREDITS} credits in total.</li>
      </ol>

      <Link href="/registration/register" className="reg-btn">Start registration</Link>
    </main>
  );
}