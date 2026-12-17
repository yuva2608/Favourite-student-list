import { NavLink } from "react-router-dom";
import { useStudentContext } from "../context/StudentContext";

function Navbar() {
  const { favourites } = useStudentContext();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-md mb-6">
      <h2 className="text-xl font-bold tracking-tight">Student Portal</h2>

      <div className="flex gap-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg text-sm font-semibold transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-200 hover:bg-slate-600"
            }`
          }
        >
          Student List
        </NavLink>

        <NavLink
          to="/favourites"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg text-sm font-semibold transition ${
              isActive
                ? "bg-blue-600 text-white"
                : "bg-slate-700 text-slate-200 hover:bg-slate-600"
            }`
          }
        >
          Favourite List ({favourites.length})
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;