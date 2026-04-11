import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

// Auth Pages
const Login = lazy(() => import("./pages/auth/Login.jsx"));
const Signup = lazy(() => import("./pages/auth/Signup.jsx"));

const Landing = lazy(() => import("./pages/Landing.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/Profile" element={<Profile />} />
      <Route path="/" element={<Landing />} />
    </Routes>
  );
};

export default App;
