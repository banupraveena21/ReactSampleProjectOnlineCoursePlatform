import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const LessonView = () => {
  const { courseId, lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const res = await fetch('/courses.json'); // ✅ fetch from public folder
        if (!res.ok) throw new Error('Failed to load course data');
        
        const data = await res.json(); // ✅ this returns an object with "courses" key
        const course = data.courses.find(c => c.id === courseId); // ✅ fix here

        if (!course) throw new Error('Course not found');

        const foundLesson = course.lessons.find(l => l.id === lessonId); // ✅ fix here
        if (!foundLesson) throw new Error('Lesson not found');

        setLesson(foundLesson);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [courseId, lessonId]);

  if (loading) return <p className="p-8">Loading lesson...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{lesson.title}</h2>
      <p>Lesson content would go here.</p>
    </div>
  );
};

export default LessonView;
