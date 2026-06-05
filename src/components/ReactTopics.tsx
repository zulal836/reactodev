function ReactTopics() {
  return (
    <section className="react-topics-section">
      <h2>React Konu Başlıkları</h2>

      <div className="topic-grid">
        <div className="topic-card">
          <h3>JSX ve TSX</h3>
          <p>
            JSX, JavaScript içinde HTML benzeri yapı yazmamızı sağlar. TSX ise
            bu yapının TypeScript ile kullanılan halidir.
          </p>
        </div>

        <div className="topic-card">
          <h3>Component</h3>
          <p>
            Component, sayfanın tekrar kullanılabilir küçük parçalarıdır.
            Header, Footer veya Card yapıları component olabilir.
          </p>
        </div>

        <div className="topic-card">
          <h3>Props</h3>
          <p>
            Props, bir component içerisine dışarıdan veri göndermek için
            kullanılır.
          </p>
        </div>

        <div className="topic-card">
          <h3>State</h3>
          <p>
            State, component içinde değişebilen bilgileri saklamak için
            kullanılır.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ReactTopics;