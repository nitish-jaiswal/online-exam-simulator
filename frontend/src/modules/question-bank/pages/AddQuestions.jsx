import { useState } from "react";
import SectionForm from "../components/SectionForm";
import QuestionForm from "../components/QuestionForm";
import ChoicesForm from "../components/ChoicesForm";

export default function AddQuestions() {
  const [step, setStep] = useState(1);
  const [sectionId, setSectionId] = useState(null);
  const [questionId, setQuestionId] = useState(null);

  const steps = [
    { id: 1, label: "Section" },
    { id: 2, label: "Question" },
    { id: 3, label: "Choices" },
  ];

  return (
    <div className="bg-cyan-50">
      {/* Top header */}
      <header className="bg-white border-b border-cyan-200">
        <div className="max-w-3xl mx-auto px-6 py-6">
          <h1 className="text-2xl font-bold text-cyan-700">Enter Questions</h1>

          {/* Step indicator */}
          <div className="mt-4 flex items-center gap-3">
            {steps.map((s, idx) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center">
                  <div
                    className={[
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold",
                      isActive
                        ? "bg-cyan-600 text-white"
                        : isDone
                        ? "bg-cyan-100 text-cyan-700"
                        : "bg-gray-100 text-gray-500",
                    ].join(" ")}
                    title={s.label}
                  >
                    {s.id}
                  </div>
                  <span
                    className={[
                      "ml-2 text-sm font-medium",
                      isActive
                        ? "text-cyan-700"
                        : isDone
                        ? "text-cyan-600"
                        : "text-gray-500",
                    ].join(" ")}
                  >
                    {s.label}
                  </span>
                  {idx < steps.length - 1 && (
                    <div className="mx-3 h-px w-10 bg-cyan-200" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Content card */}
      <main className="max-w-3xl mx-auto px-6 py-8">
        <div className="bg-white border border-cyan-200 rounded-xl shadow-sm p-6">
          {step === 1 && (
            <SectionForm
              onNext={(id) => {
                setSectionId(id);
                setStep(2);
              }}
            />
          )}

          {step === 2 && sectionId && (
            <QuestionForm
              sectionId={sectionId}
              onNext={(id) => {
                setQuestionId(id);
                setStep(3);
              }}
            />
          )}

          {step === 3 && questionId && (
            <ChoicesForm
              questionId={questionId}
              onDone={() => {
                alert("Question with choices added successfully!");
                setStep(1);
                setSectionId(null);
                setQuestionId(null);
              }}
            />
          )}

          {/* Navigation controls */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="px-4 py-2 rounded-lg border border-cyan-300 bg-white text-cyan-700 hover:bg-cyan-50 disabled:opacity-50"
              disabled={step === 1}
            >
              ← Back
            </button>
            <div className="text-sm text-gray-500">
              Step {step} of {steps.length}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
