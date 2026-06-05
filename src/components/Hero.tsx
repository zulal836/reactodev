function Hero() {
  const goToContent = () => {
    const contentSection = document.getElementById("konu");

    if (contentSection) {
      contentSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="hero">
      <h2>React ve TypeScript Öğreniyorum</h2>

      <p>
        Bu sayfa React TSX yapısını temel düzeyde anlatmak amacıyla
        hazırlanmıştır. İçerisinde konu anlatımı, örnek kodlar ve etkileşimli
        alan bulunmaktadır.
      </p>

      <button onClick={goToContent}>İncelemeye Başla</button>
    </section>
  );
}

export default Hero;