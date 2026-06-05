import Header from "./components/Header";
import Hero from "./components/Hero";
import ProgressCard from "./components/ProgressCard";
import ReactTopics from "./components/ReactTopics";
import PropsStateTable from "./components/PropsStateTable";
import LessonCard from "./components/LessonCard";
import InteractiveArea from "./components/InteractiveArea";
import ExampleSolution from "./components/ExampleSolution";
import ConditionalDemo from "./components/ConditionalDemo";
import EventExample from "./components/EventExample";
import TopicList from "./components/TopicList";
import FormExample from "./components/FormExample";
import QuizBox from "./components/QuizBox";
import FaqItem from "./components/FaqItem";
import Footer from "./components/Footer";
import { lessons } from "./data/lessons";
import "./App.css";

function App() {
  return (
    <div>
      <Header />

      <main>
        <Hero />

        <ProgressCard />

        <section id="konu" className="content-section">
          <h2>Konu Anlatımı</h2>

          <p>
            React, kullanıcı arayüzleri geliştirmek için kullanılan bileşen
            tabanlı bir JavaScript kütüphanesidir. React projelerinde sayfalar
            küçük parçalara ayrılarak daha düzenli bir yapı oluşturulur.
          </p>

          <p>
            TypeScript, JavaScript koduna tip güvenliği ekler. React ile
            birlikte kullanıldığında props, state ve fonksiyon yapılarının daha
            kontrollü yazılmasını sağlar.
          </p>

          <p>
            TSX ise React içerisinde TypeScript ile HTML benzeri kod yazmamızı
            sağlar. Bu sayede hem görsel arayüz oluşturabiliriz hem de tip
            kontrolünden faydalanabiliriz.
          </p>
        </section>

        <ReactTopics />

        <PropsStateTable />

        <section id="ornekler" className="lesson-section">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </section>

        <InteractiveArea />

        <ExampleSolution />

        <ConditionalDemo />

        <EventExample />

        <TopicList />

        <FormExample />

        <QuizBox />

        <section className="faq-section">
          <h2>Sık Sorulan Sorular</h2>

          <FaqItem
            question="React neden bileşenlere ayrılır?"
            answer="React projelerinde bileşen kullanımı kodun daha düzenli, okunabilir ve tekrar kullanılabilir olmasını sağlar."
          />

          <FaqItem
            question="TypeScript kullanmak zorunlu mudur?"
            answer="Zorunlu değildir. Ancak özellikle büyük projelerde hata yapmayı azaltmak ve daha güvenli kod yazmak için tercih edilir."
          />

          <FaqItem
            question="Props ve State aynı şey midir?"
            answer="Hayır. Props dışarıdan gelen veriyi taşır. State ise bileşenin kendi içinde değişebilen veriyi saklar."
          />

          <FaqItem
            question="TSX nedir?"
            answer="TSX, TypeScript ile JSX yapısının birleşmiş halidir. React içerisinde HTML benzeri yapıların yazılmasını sağlar."
          />

          <FaqItem
            question="React içinde map ne için kullanılır?"
            answer="map metodu, bir dizideki elemanları ekrana liste halinde yazdırmak için kullanılır."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;