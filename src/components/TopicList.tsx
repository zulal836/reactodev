function TopicList() {
  const topics = [
    "React Nedir?",
    "TSX Kullanımı",
    "Component Mantığı",
    "Props",
    "State",
    "Event Handling",
    "Conditional Rendering",
    "List Rendering",
    "Form Kullanımı",
  ];

  return (
    <section className="demo-section">
      <h2>List Rendering Örneği</h2>

      <div className="demo-box">
        <p>
          React içinde diziler map metodu ile ekrana liste olarak yazdırılabilir.
        </p>

        <ul className="topic-list">
          {topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>

        <pre>
          <code>{`{topics.map((topic, index) => (
  <li key={index}>{topic}</li>
))}`}</code>
        </pre>
      </div>
    </section>
  );
}

export default TopicList;