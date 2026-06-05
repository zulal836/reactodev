import { useState } from "react";

function EventExample() {
  const [message, setMessage] = useState("Henüz butona tıklanmadı.");

  const handleClick = () => {
    setMessage("Butona tıklandı ve state güncellendi.");
  };

  return (
    <section className="demo-section">
      <h2>Event Handling Örneği</h2>

      <div className="demo-box">
        <p>
          React içinde kullanıcı olayları onClick, onChange gibi eventler ile
          yönetilir.
        </p>

        <button onClick={handleClick}>Butona Tıkla</button>

        <div className="result-box">{message}</div>

        <pre>
          <code>{`const handleClick = () => {
  setMessage("Butona tıklandı.");
};

<button onClick={handleClick}>Tıkla</button>`}</code>
        </pre>
      </div>
    </section>
  );
}

export default EventExample;