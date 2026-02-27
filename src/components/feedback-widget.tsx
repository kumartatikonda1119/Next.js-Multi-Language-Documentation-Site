"use client";

import { FormEvent, useState } from "react";

type Props = {
  label: string;
  buttonLabel: string;
  successLabel: string;
};

export function FeedbackWidget({ label, buttonLabel, successLabel }: Props) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;
    setSubmitted(true);
    setValue("");
  };

  return (
    <form onSubmit={onSubmit} className="mt-10 space-y-2 rounded border p-4">
      <label htmlFor="feedback-input" className="block text-sm font-medium">
        {label}
      </label>
      <textarea
        id="feedback-input"
        data-testid="feedback-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Share your feedback"
        aria-label="Feedback"
        className="min-h-20 w-full rounded border p-2 text-sm"
      />
      <button
        type="submit"
        data-testid="feedback-submit"
        className="rounded border px-3 py-2 text-sm"
      >
        {buttonLabel}
      </button>
      {submitted && (
        <div
          data-testid="feedback-success-message"
          className="text-sm text-green-600"
          role="status"
        >
          {successLabel}
        </div>
      )}
    </form>
  );
}
