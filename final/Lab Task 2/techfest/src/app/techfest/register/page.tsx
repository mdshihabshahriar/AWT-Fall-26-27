
"use client";

import { useState } from "react";
import { events } from "../../data";

type FormData = {
  name: string;
  email: string;
  studentId: string;
  eventId: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const RegisterPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    studentId: "",
    eventId: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }

    if (!formData.eventId) {
      newErrors.eventId = "Please select an event.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSuccess("");
      return;
    }

    const selectedEvent = events.find(
      (event) => event.id === Number(formData.eventId)
    );

    if (!selectedEvent) {
      return;
    }

    setSuccess(
      `Registration successful! You have registered for ${selectedEvent.title}.`
    );

    setFormData({
      name: "",
      email: "",
      studentId: "",
      eventId: "",
    });

    setErrors({});
  };

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 sm:px-6">

      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">

        {/* Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Event Registration
          </h1>

          <p className="mt-2 text-sm text-slate-600">
            Register now and be part of AIUB Tech Fest 2026.
          </p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* Full Name */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`w-full rounded-lg border px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.name ? "border-red-500" : "border-slate-300"
              }`}
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@email.com"
              className={`w-full rounded-lg border px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.email ? "border-red-500" : "border-slate-300"
              }`}
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Student ID */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Student ID
            </label>

            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              placeholder="Enter your student ID"
              className={`w-full rounded-lg border px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.studentId ? "border-red-500" : "border-slate-300"
              }`}
            />

            {errors.studentId && (
              <p className="mt-1 text-sm text-red-600">
                {errors.studentId}
              </p>
            )}
          </div>

          {/* Select Event */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Select Event
            </label>

            <select
              name="eventId"
              value={formData.eventId}
              onChange={handleChange}
              className={`w-full rounded-lg border bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-blue-500 ${
                errors.eventId ? "border-red-500" : "border-slate-300"
              }`}
            >
              <option value="">Choose an event</option>

              {events
                .filter((event) => event.booked < event.seats)
                .map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.title}
                  </option>
                ))}
            </select>

            {errors.eventId && (
              <p className="mt-1 text-sm text-red-600">
                {errors.eventId}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Submit Registration
          </button>

        </form>

      </div>

    </main>
  );
};

export default RegisterPage;
