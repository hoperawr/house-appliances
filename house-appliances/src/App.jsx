import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Unlock from "./pages/Unlock";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Unlock />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </HashRouter>
  );
}
