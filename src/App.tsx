import "./App.css";
import DealrHome from "./DealrHome";
import { Routes, Route } from "react-router";
import SettingPage from "./Setting";
function App() {
  return (
    <>
        <Routes>
          <Route path="/" element={DealrHome()} />
          <Route path="/Setting" element={SettingPage()} />
        </Routes>
    </>
  );
}

export default App;
