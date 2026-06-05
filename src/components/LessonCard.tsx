import type { Lesson } from "../types/lesson";

interface LessonCardProps {
  lesson: Lesson;
}

function LessonCard({ lesson }: LessonCardProps) {
  return (
    <div className="lesson-card">
      <h3>{lesson.title}</h3>

      <p>{lesson.text}</p>

      <pre>
        <code>{lesson.code}</code>
      </pre>
    </div>
  );
}

export default LessonCard;