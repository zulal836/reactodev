import { useState } from "react";

function QuizBox() {
  const [answer, setAnswer] = useState("");

  const checkAnswer = (selectedAnswer: string) => {
    setAnswer(selectedAnswer);
  };

  return (
    <section className="quiz-section">
      <h2>Mini Quiz</h2>

      <div className="quiz-box">
        <h3>React projelerinde props ne işe yarar?</h3>

        <div className="quiz-buttons">
          <button onClick={() => checkAnswer("wrong")}>
            Sayfanın rengini değiştirir
          </button>

          <button onClick={() => checkAnswer("correct")}>
            Bileşene dışarıdan veri göndermeyi sağlar
          </button>

          <button onClick={() => checkAnswer("wrong")}>
            Projeyi otomatik yayınlar
          </button>
        </div>

        {answer === "correct" && (
          <p className="correct-answer">Doğru cevap! Props veri aktarmak için kullanılır.</p>
        )}

        {answer === "wrong" && (
          <p className="wrong-answer">Yanlış cevap. Tekrar deneyebilirsin.</p>
        )}
      </div>
    </section>
  );
}

export default QuizBox;