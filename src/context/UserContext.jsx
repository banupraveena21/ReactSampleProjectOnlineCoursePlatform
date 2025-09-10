import React, { createContext, useState } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    isAuthenticated: true,
    name: 'banu',
    email: 'banu@gmail.com',
    enrolledCourses: [], // array of course IDs
  });

  const login = (userData) => setUser({ ...userData, isAuthenticated: true });
  const logout = () => setUser({ isAuthenticated: false });

  const enrollCourse = (courseId) => {
    if (!user.enrolledCourses.includes(courseId)) {
      setUser(prev => ({
        ...prev,
        enrolledCourses: [...prev.enrolledCourses, courseId],
      }));
    }
  };

  return (
    <UserContext.Provider value={{ user, setUser, login, logout, enrollCourse }}>
      {children}
    </UserContext.Provider>
  );
};
