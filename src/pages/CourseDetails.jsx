import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const CourseDetail = () => {
  const { courseId } = useParams();
  const { user, enrollCourse } = useContext(UserContext);
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetch('/courses.json')
      .then(res => res.json())
      .then(data => {
        const found = data.courses.find(c => c.id === courseId);
        setCourse(found);
      });
  }, [courseId]);

  if (!course) return <p className="p-8">Loading course...</p>;

  const isEnrolled = user.enrolledCourses.includes(course.id);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold">{course.title}</h2>
      <p className="text-gray-600">Instructor: {course.instructor}</p>
      <p className="text-green-600 font-bold">${course.price}</p>

      {!isEnrolled ? (
        <button
          onClick={() => enrollCourse(course.id)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Enroll Now
        </button>
      ) : (
        <p className="mt-4 text-green-600 font-semibold">Enrolled</p>
      )}

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Lessons</h3>
        <ul className="list-disc ml-6">
          {course.lessons.map(lesson => (
            <li key={lesson.id}>
              {lesson.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CourseDetail;
