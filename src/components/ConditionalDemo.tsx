import { useState } from "react";

function ConditionalDemo() {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <section className="demo-section">
      <h2>Conditional Rendering Örneği</h2>

      <div className="demo-box">
        <p>
          Conditional rendering, bir bilginin belirli bir koşula göre ekranda
          gösterilmesi ya da gizlenmesidir.
        </p>

        <button onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? "Bilgiyi Gizle" : "Bilgiyi Göster"}
        </button>

        {showInfo && (
          <div className="result-box">
            React içinde koşullu gösterim yapmak için && operatörü veya ternary
            yapı kullanılabilir.
          </div>
        )}

        <pre>
          <code>{`{showInfo && <p>Bu bilgi ekranda gösterilir.</p>}`}</code>
        </pre>
      </div>
    </section>
  );
}

export default ConditionalDemo;