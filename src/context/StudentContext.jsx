import { createContext, useContext, useState } from "react";

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (student) => {
    setFavourites((currentFavourites) =>
      currentFavourites.some((item) => item.id === student.id)
        ? currentFavourites
        : [...currentFavourites, student],
    );
  };

  const removeFromFavourite = (id) => {
    setFavourites((currentFavourites) =>
      currentFavourites.filter((student) => student.id !== id),
    );
  };

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentContext() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudentContext must be used within a StudentProvider");
  }

  return context;
}
