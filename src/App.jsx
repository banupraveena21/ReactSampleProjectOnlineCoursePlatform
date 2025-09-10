import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, UserContext } from './context/UserContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import LessonView from './pages/LessonView';
import Profile from './pages/Profile';
import Login from './pages/Login'; // ✅ Import the real login component

const RequireAuth = ({ children }) => {
  const { user } = useContext(UserContext);
  return user.isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseId" element={<CourseDetails />} />
          <Route
            path="/courses/:courseId/lessons/:lessonId"
            element={
              <RequireAuth>
                <LessonView />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
          <Route path="/login" element={<Login />} /> 
          <Route path="*" element={<p className="p-8">404 - Page Not Found</p>} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
