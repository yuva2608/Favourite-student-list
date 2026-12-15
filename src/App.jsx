import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { studentsData } from "./data/studentData";
import Navbar from "./components/navBar";
import StudentList from "./pages/StudentList";
import FavouriteList from "./pages/favouriteList";

function App() {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    let alreadyExists = false;

    favourites.forEach((item) => {
      if (item.id === student.id) {
        alreadyExists = true;
      }
    });

    if (alreadyExists) {
      return;
    } else {
      setFavourites([...favourites, student]);
    }
  };

  const removeFromFavourite = (id) => {
    const updatedList = [];
    let favouriteWasFound = false;

    favourites.forEach((item) => {
      if (item.id === id) {
        favouriteWasFound = true;
      } else {
        updatedList.push(item);
      }
    });

    if (favouriteWasFound) {
      setFavourites(updatedList);
    } else {
      setFavourites(favourites);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 text-slate-800">
      <div className="max-w-2xl mx-auto">
        <Navbar favCount={favourites.length} />

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <StudentList
                  students={studentsData}
                  favourites={favourites}
                  onAddFavourite={addToFavourite}
                />
              }
            />
            <Route
              path="/favourites"
              element={
                <FavouriteList
                  favourites={favourites}
                  onRemoveFavourite={removeFromFavourite}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;