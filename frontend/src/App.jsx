import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import EditModal from "./components/EditModal";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/update/:id" element={<EditModal />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
