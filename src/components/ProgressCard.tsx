function ProgressCard() {
  return (
    <section className="progress-section">
      <h2>Bu Sayfada Neler Öğrenilir?</h2>

      <div className="progress-card">
        <div>
          <h3>1</h3>
          <p>React bileşen mantığı</p>
        </div>

        <div>
          <h3>2</h3>
          <p>TSX kullanımı</p>
        </div>

        <div>
          <h3>3</h3>
          <p>Props ve interface yapısı</p>
        </div>

        <div>
          <h3>4</h3>
          <p>State ile etkileşim</p>
        </div>
      </div>
    </section>
  );
}

export default ProgressCard;