import React from 'react';
import CourseCard from '../components/CourseCard';
import { useFetchCourses } from '../hooks/useFetchCourses';

const Courses = () => {
  const { courses, loading, error } = useFetchCourses();

  if (loading) return <p className="p-8">Loading courses...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} showEnrollButton={false} />
      ))}
    </div>
  );
};

export default Courses;
