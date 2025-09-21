import { Route, Routes } from "react-router-dom"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  )
}

export default App
