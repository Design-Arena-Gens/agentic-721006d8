"use client";

import { useState } from "react";

type QuizQuestion = {
  id: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

type Props = {
  questions: QuizQuestion[];
};

export function Quiz({ questions }: Props) {
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (revealed) return;
    setResponses((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  return (
    <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-amber-100 p-8 shadow-lg shadow-amber-200/50">
      <header className="space-y-3 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
          Self-Check
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Quick Knowledge Quiz
        </h2>
        <p className="text-sm text-slate-700">
          Gauge your mastery of the lecture. Select answers, then reveal the
          explanations to reinforce learning.
        </p>
      </header>

      <div className="mt-6 space-y-6">
        {questions.map((question, index) => {
          const selected = responses[question.id];
          const isCorrect = selected === question.answer;
          return (
            <div
              key={question.id}
              className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-500">
                Question {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                {question.prompt}
              </h3>
              <div className="mt-4 space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  let stateClass = "";
                  if (revealed) {
                    if (optionIndex === question.answer) {
                      stateClass =
                        "border-green-500 bg-green-50 text-green-800 font-semibold";
                    } else if (isSelected) {
                      stateClass =
                        "border-rose-500 bg-rose-50 text-rose-700 font-medium";
                    }
                  } else if (isSelected) {
                    stateClass =
                      "border-amber-400 bg-amber-50 text-amber-700 font-medium";
                  }
                  return (
                    <button
                      key={option}
                      className={`w-full rounded-2xl border border-slate-200 px-5 py-3 text-left text-sm text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 ${stateClass}`}
                      onClick={() => handleSelect(question.id, optionIndex)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {revealed && (
                <p
                  className={`mt-4 rounded-2xl px-4 py-3 text-sm ${
                    isCorrect
                      ? "bg-green-50 text-green-700"
                      : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {question.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button
        className="mt-8 w-full rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white shadow-md transition hover:bg-amber-600 sm:w-auto"
        onClick={() => setRevealed(true)}
      >
        Reveal Answers
      </button>
    </section>
  );
}
