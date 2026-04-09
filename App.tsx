import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ReportPet from "./pages/ReportPet";
import PetDetails from "./pages/PetDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/report" element={<ReportPet />} />
        <Route path="/pets/:id" element={<PetDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
