import React from 'react';
import { Link, useParams } from 'react-router-dom';

const LessonList = ({ lessons }) => {
  const { courseId } = useParams();

  return (
    <div className="mt-4">
      <h4 className="font-semibold mb-2">Lessons:</h4>
      <ul className="list-disc pl-5 space-y-1">
        {lessons.map(lesson => (
          <li key={lesson.id}>
            <Link
              to={`/courses/${courseId}/lessons/${lesson.id}`}
              className="text-blue-600 hover:underline"
            >
              {lesson.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LessonList;
