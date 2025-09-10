import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useContext(UserContext);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user || !user.enrolledCourses || user.enrolledCourses.length === 0) {
      setEnrolledCourses([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch('/courses.json')
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch courses');
        }
        return res.json();
      })
      .then(data => {
        const matchedCourses = data.courses.filter(course =>
          user.enrolledCourses.includes(course.id)
        );
        setEnrolledCourses(matchedCourses);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Unknown error');
        setLoading(false);
      });
  }, [user]);

  if (!user) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Please login to view your profile.</h2>
      </div>
    );
  }

  if (loading) return <p className="p-8">Loading your enrolled courses...</p>;

  if (error) return <p className="p-8 text-red-500">Error: {error}</p>;

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Welcome, {user.name}!</h2>

      <h3 className="text-xl font-semibold mb-2">Your Enrolled Courses</h3>
      {enrolledCourses.length === 0 ? (
        <p className="text-gray-600">You haven’t enrolled in any courses yet.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrolledCourses.map(course => (
            <li
              key={course.id}
              className="border p-4 rounded shadow bg-white hover:shadow-lg"
            >
              <h4 className="text-lg font-semibold">{course.title}</h4>
              <p className="text-gray-600">Instructor: {course.instructor}</p>
              <Link
                to={`/courses/${course.id}`}
                className="inline-block mt-2 text-blue-600 underline"
              >
                View Course
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Profile;
