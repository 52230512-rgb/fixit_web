import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home";
import Assistant from "./pages/Assistant/Assistant";
import Library from "./pages/Library/Library";
import Settings from "./pages/Settings/Settings";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

function App() {
  const { pathname } = useLocation();
  const hideFooter = pathname.startsWith("/assistant");
  return (
    <div className="app">
      <Navbar />
      <div className="app__content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/library" element={<Library />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}

export default App;
