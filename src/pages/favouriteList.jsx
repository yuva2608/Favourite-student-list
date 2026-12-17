import StudentCard from "../components/studentCard";
import { useStudentContext } from "../context/StudentContext";

function FavouriteList() {
  const { favourites, removeFromFavourite } = useStudentContext();

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-800 mb-4">
        Favourite Students
      </h3>

      {favourites.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-500">
          No favourite students added yet.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {favourites.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              buttonText="Delete"
              buttonStyle="bg-red-600 hover:bg-red-700 cursor-pointer"
              isDisabled={false}
              onAction={() => removeFromFavourite(student.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavouriteList;