import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import ProtectedRoutes from "./protectedRoutes";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import TasksPage from "./pages/tasksPage";
import StartPage from "./pages/startPage";
import Header from "./components/SiteHeader";
import ProfilePage from "./pages/profilePage";
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/tasks" element={< TasksPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

    </BrowserRouter>
  );
};

export default App;
