import "./App.css";
import { Routes, Route } from "react-router";
import Layout from "./Componenets/Layout";
import DealrHome from "./Pages/DealrHome";
import SettingPage from "./Pages/Setting";
import BuyCreditsPage from "./Pages/CreditPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DealrHome />} />
        <Route path="/Setting" element={<SettingPage />} />
        <Route path="/CreditPage" element={<BuyCreditsPage />} />
      </Route>
    </Routes>
  );
}

export default App;