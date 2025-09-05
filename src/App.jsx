import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CompleteProfile from "./pages/Complete";
import VideoConsulation from "./pages/VideoConsulation";
import './App.css';
import Dashboard from "./pages/Dashboard";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route
          path="/dashboard"
          element={
           
              <Dashboard />
            
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
