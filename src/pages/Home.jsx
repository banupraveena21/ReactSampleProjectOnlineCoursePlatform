import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 px-4 py-12">
    <h1 className="text-5xl font-bold text-blue-700 mb-6">Welcome to LearnIt</h1>
    <p className="text-lg text-gray-700 mb-8 max-w-xl text-center">
      Learn new skills, grow your knowledge, and level up your career with our expert-led online courses.
    </p>
    <div className="space-x-4">
      <Link
        to="/courses"
        className="bg-blue-600 text-white px-6 py-3 rounded shadow hover:bg-blue-700 transition"
      >
        Browse Courses
      </Link>
      <Link
        to="/profile"
        className="bg-gray-200 text-gray-800 px-6 py-3 rounded shadow hover:bg-gray-300 transition"
      >
        Your Profile
      </Link>
    </div>
  </div>
);

export default Home;
