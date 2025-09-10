// src/pages/Login.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Login = () => {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    login({
      isAuthenticated: true,
      name: 'banu',
      email: 'banu@gmail.com',
      enrolledCourses: [],
    });

    navigate('/'); // Redirect to Home
  };

  return (
    <div className="p-8 max-w-md mx-auto bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <p className="mb-4">Click the button below to log in.</p>
      <button
        onClick={handleLogin}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Login
      </button>
    </div>
  );
};

export default Login;
