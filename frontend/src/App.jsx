import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

import { Home } from "./pages/Home"
import Login from "./pages/Login"
import { Register } from "./pages/Register"
import { Forgot } from "./pages/Forgot"
import { Confirm } from "./pages/Confirm"
import Reset from "./pages/Reset"
import { NotFound } from "./pages/NotFound"
import Dashboard from "./layout/Dashboard"
import Panel from "./pages/Panel"
import Profile from "./pages/Profile"
import PrivateRoute from "./routes/PrivateRoute"
import RegisterUser from "./pages/RegisterUser"

function App() {
  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot" element={<Forgot />} />
        <Route path="confirm/:token" element={<Confirm />} />
        <Route path="reset/:token" element={<Reset />} />

        <Route path="dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>}>
          <Route index element={<Panel />} />
          <Route path="profile" element={<Profile />} />
          <Route path="usuarios/registro" element={<RegisterUser />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
