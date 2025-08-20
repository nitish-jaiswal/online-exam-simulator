import { useState } from "react";
import SectionSelector from "../components/SectionSelector";
import QuestionForm from "../components/QuestionForm";
import ChoicesForm from "../components/ChoicesForm";

export default function AddQuestions() {
  const [step, setStep] = useState(1);
  const [sectionId, setSectionId] = useState(null);
  const [questionId, setQuestionId] = useState(null);

  console.log("Current step:", step, "SectionId:", sectionId, "QuestionId:", questionId);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Questions</h1>

      {step === 1 && (
        <SectionSelector
          onNext={(id) => {
            console.log("Selected Section:", id);
            setSectionId(id);
            setStep(2);
          }}
        />
      )}

      {step === 2 && sectionId && (
        <QuestionForm
          sectionId={sectionId}
          onNext={(id) => {
            console.log("Created Question:", id);
            setQuestionId(id);
            setStep(3);
          }}
        />
      )}

      {step === 3 && questionId && (
        <ChoicesForm
          questionId={questionId}
          onDone={() => {
            console.log("Choices added for Question:", questionId);
            alert("Question with choices added successfully!");
            setStep(1); // reset to first step
            setSectionId(null); // reset state if needed
            setQuestionId(null);
          }}
        />
      )}
    </div>
  );
}
