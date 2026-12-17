import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navBar";
import StudentList from "./pages/StudentList";
import FavouriteList from "./pages/favouriteList";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 text-slate-800">
      <div className="max-w-2xl mx-auto">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/favourites" element={<FavouriteList />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;