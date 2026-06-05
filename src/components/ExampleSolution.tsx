import { useState } from "react";

function ExampleSolution() {
  const [count, setCount] = useState(0);

  return (
    <section className="example-section">
      <h2>Konu Anlatımı ve Örnek Çözüm</h2>

      <div className="example-box">
        <h3>Örnek 1: Props ile Kart Oluşturma</h3>

        <p>
          Bir React bileşenine dışarıdan veri göndermek için props kullanılır.
          Aşağıdaki örnekte Card bileşenine title adında bir veri gönderilir.
        </p>

        <pre>
          <code>{`interface CardProps {
  title: string;
}

function Card({ title }: CardProps) {
  return <h3>{title}</h3>;
}

<Card title="React Öğreniyorum" />`}</code>
        </pre>

        <p>
          Bu örnekte title değeri props olarak Card bileşenine gönderilir ve
          ekranda başlık olarak gösterilir.
        </p>
      </div>

      <div className="example-box">
        <h3>Örnek 2: State ile Sayaç Yapımı</h3>

        <p>
          State, bileşen içinde değişen verileri tutmak için kullanılır.
          Aşağıdaki sayaç örneğinde butona tıklandıkça sayı artar.
        </p>

        <pre>
          <code>{`const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Sayıyı Artır
</button>`}</code>
        </pre>

        <div className="counter-demo">
          <p>Mevcut sayı: {count}</p>

          <button onClick={() => setCount(count + 1)}>Sayıyı Artır</button>

          <button onClick={() => setCount(0)}>Sıfırla</button>
        </div>
      </div>

      <div className="example-box">
        <h3>Örnek 3: React Proje Yapısı</h3>

        <p>
          React projelerinde dosyalar düzenli klasörlere ayrılır. Örneğin
          components klasörü bileşenleri, data klasörü verileri, types klasörü
          ise interface ve type tanımlarını tutabilir.
        </p>

        <pre>
          <code>{`src
├── components
├── data
├── types
├── App.tsx
└── main.tsx`}</code>
        </pre>
      </div>
    </section>
  );
}

export default ExampleSolution;