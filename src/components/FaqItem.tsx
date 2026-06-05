import { useState } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <button onClick={() => setIsOpen(!isOpen)}>
        {question}
        <span>{isOpen ? "-" : "+"}</span>
      </button>

      {isOpen && <p>{answer}</p>}
    </div>
  );
}

export default FaqItem;