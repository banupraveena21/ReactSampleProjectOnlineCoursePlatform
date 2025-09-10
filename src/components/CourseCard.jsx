import React from 'react';
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course, showEnrollButton = false, onEnroll, isEnrolled }) => {
  const { id, title, price, instructor } = course;
  const navigate = useNavigate();

  const handleClick = () => {
    if (!showEnrollButton) {
      navigate(`/courses/${id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer bg-white"
      style={{ maxWidth: '320px' }}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-600">Instructor: {instructor}</p>
      <p className="text-green-600 font-bold">${price}</p>

      {showEnrollButton && (
        !isEnrolled ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEnroll(id);
            }}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Enroll Now
          </button>
        ) : (
          <p className="mt-4 text-green-600 font-semibold">Enrolled</p>
        )
      )}
    </div>
  );
};

export default CourseCard;
