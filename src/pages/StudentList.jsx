import StudentCard from "../components/studentCard";
import { studentsData } from "../data/studentData";
import { useStudentContext } from "../context/StudentContext";

function StudentList() {
  const { favourites, addToFavourite } = useStudentContext();

  return (
    <div>
      <h3 className="text-lg font-bold text-slate-800 mb-4">All Students</h3>

      <div className="flex flex-col gap-3">
        {studentsData.map((student) => {
          const isFavourited = favourites.some((fav) => fav.id === student.id);
          return (
            <StudentCard
              key={student.id}
              student={student}
              buttonText={isFavourited ? "Favourited" : "Add to Favourite"}
              buttonStyle={
                isFavourited
                  ? "bg-blue-600 brightness-50 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
              }
              isDisabled={isFavourited}
              onAction={() => addToFavourite(student)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;