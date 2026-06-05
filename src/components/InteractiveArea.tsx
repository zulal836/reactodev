import { useState } from "react";

function InteractiveArea() {
  const [selectedTopic, setSelectedTopic] = useState("react");

  return (
    <section id="etkilesim" className="interactive-section">
      <h2>Etkileşimli Konu Alanı</h2>

      <div className="button-group">
        <button
          className={selectedTopic === "react" ? "active" : ""}
          onClick={() => setSelectedTopic("react")}
        >
          React
        </button>

        <button
          className={selectedTopic === "tsx" ? "active" : ""}
          onClick={() => setSelectedTopic("tsx")}
        >
          TSX
        </button>

        <button
          className={selectedTopic === "state" ? "active" : ""}
          onClick={() => setSelectedTopic("state")}
        >
          State
        </button>
      </div>

      <div className="info-box">
        {selectedTopic === "react" && (
          <p>
            React, kullanıcı arayüzü geliştirmek için kullanılan modern bir
            JavaScript kütüphanesidir.
          </p>
        )}

        {selectedTopic === "tsx" && (
          <p>
            TSX, React içerisinde TypeScript kullanmamızı sağlar ve daha güvenli
            kod yazmayı kolaylaştırır.
          </p>
        )}

        {selectedTopic === "state" && (
          <p>
            State, bir bileşen içerisinde değişebilen verileri saklamak için
            kullanılır.
          </p>
        )}
      </div>
    </section>
  );
}

export default InteractiveArea;