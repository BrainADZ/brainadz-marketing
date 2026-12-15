"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

type CategoryLink = { label: string; count: number; href: string; active: boolean };

const TOPICS = [
  "All digital growth topics",
  "Social media",
  "SEO and content",
  "Performance marketing",
  "Web design and conversion",
];

export default function BlogSidebar({ categories }: { categories: CategoryLink[] }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "").trim();
    const subject = "BrainADZ blog updates request";
    const body = [
      "Please add me to the BrainADZ insights update list.",
      "",
      `Email: ${email}`,
      `Topic preference: ${topic}`,
    ].join("\n");

    setSubmitted(true);
    window.location.href = `mailto:enquiry@brainadz.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <aside className="space-y-5 self-start lg:sticky lg:top-[108px]">
      <div className="rounded-[14px] border border-black/10 bg-white p-6 shadow-[0_16px_42px_rgba(0,0,0,0.05)]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E1122B]">
          Categories
        </p>
        <nav aria-label="Blog categories" className="mt-5">
          {categories.map((category) => (
            <a
              key={category.label}
              href={category.href}
              aria-current={category.active ? "page" : undefined}
              className={`group flex min-h-13 items-center gap-3 border-b border-black/10 text-[14px] transition-colors last:border-b-0 hover:text-[#E1122B] ${category.active ? "font-semibold text-[#E1122B]" : "text-black/72"}`}
            >
              <span className="flex-1">{category.label}</span>
              <span className="text-[12px] text-black/38">
                {String(category.count).padStart(2, "0")}
              </span>
              <ChevronRight
                className="h-4 w-4 text-[#E1122B] transition-transform group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </a>
          ))}
        </nav>
      </div>

      <div className="rounded-[14px] border border-black/10 bg-white p-6 shadow-[0_16px_42px_rgba(0,0,0,0.05)]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#E1122B]">
          Stay informed
        </p>
        <h3 className="mt-4 text-[25px] font-semibold leading-tight tracking-[-0.035em] text-black">
          Get useful insights in your inbox
        </h3>
        <p className="mt-3 text-[14px] leading-6 text-black/56">
          Choose what you care about and send us your update request.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="blog-email"
              className="mb-2 block text-[13px] font-medium text-black/68"
            >
              Email address
            </label>
            <input
              id="blog-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="name@company.com"
              className="h-12 w-full rounded-[10px] border border-black/14 bg-white px-4 text-[14px] text-black outline-none transition placeholder:text-black/28 focus:border-[#E1122B]"
            />
          </div>

          <div>
            <label
              htmlFor="blog-topic"
              className="mb-2 block text-[13px] font-medium text-black/68"
            >
              Topic preference
            </label>
            <select
              id="blog-topic"
              name="topic"
              className="h-12 w-full rounded-[10px] border border-black/14 bg-white px-4 text-[14px] text-black outline-none transition focus:border-[#E1122B]"
            >
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#E1122B] px-5 text-[14px] font-semibold text-white transition hover:bg-black"
          >
            Request updates
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </button>

          {submitted ? (
            <p
              role="status"
              className="flex items-start gap-2 text-[12px] leading-5 text-[#E1122B]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              Your email app is ready with the request.
            </p>
          ) : null}
        </form>
      </div>
    </aside>
  );
}
