import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import MainPage from "./components/MainPage";
import PhotoInfo from "./components/PhotoInfo";
import { ImageProvider } from "./contexts/ImageContext";

function App() {
  return (
    <ImageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/photoInfo" element={<PhotoInfo />} />
        </Routes>
      </BrowserRouter>
    </ImageProvider>
  );
}

export default App;
