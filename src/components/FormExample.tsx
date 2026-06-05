import { useState } from "react";

function FormExample() {
  const [name, setName] = useState("");

  return (
    <section className="demo-section">
      <h2>Form ve Input Örneği</h2>

      <div className="demo-box">
        <p>
          React içinde input değerleri state ile tutulabilir. Kullanıcı yazı
          yazdıkça state güncellenir.
        </p>

        <input
          type="text"
          placeholder="Adını yaz"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <div className="result-box">
          {name
            ? `Merhaba ${name}, React öğrenmeye hoş geldin.`
            : "Henüz bir isim yazılmadı."}
        </div>

        <pre>
          <code>{`const [name, setName] = useState("");

<input
  value={name}
  onChange={(event) => setName(event.target.value)}
/>`}</code>
        </pre>
      </div>
    </section>
  );
}

export default FormExample;