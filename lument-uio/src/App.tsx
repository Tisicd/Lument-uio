import { Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { News } from "./pages/News";
import { PortfolioPage } from "./pages/PortfolioPage";
import { Servicios } from "./pages/Servicios";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/news" element={<News />} />
      <Route path="/servicios" element={<Servicios />} />
    </Routes>
  );
}

export default App;