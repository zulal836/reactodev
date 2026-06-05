import type { Lesson } from "../types/lesson";

export const lessons: Lesson[] = [
  {
    id: 1,
    title: "React Nedir?",
    text:
      "React, kullanıcı arayüzleri geliştirmek için kullanılan bileşen tabanlı bir JavaScript kütüphanesidir.",

    code: `function Merhaba() {
  return <h1>Merhaba React</h1>;
}`
  },

  {
    id: 2,
    title: "TSX Nedir?",
    text:
      "TSX, React içerisinde TypeScript kullanmamızı sağlar ve daha güvenli kod yazmayı kolaylaştırır.",

    code: `const baslik: string = "React TSX";

return <h2>{baslik}</h2>;`
  },

  {
    id: 3,
    title: "Props Kullanımı",
    text:
      "Props, bir bileşene dışarıdan veri göndermeyi sağlar ve bileşenlerin tekrar kullanılmasını kolaylaştırır.",

    code: `interface CardProps {
  title: string;
}

function Card({ title }: CardProps) {
  return <h3>{title}</h3>;
}`
  }
];