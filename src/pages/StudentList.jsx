import StudentCard from "../components/studentCard";

function StudentList({ students, favourites, onAddFavourite }) {
  return (
    <div>
      <h3 className="text-lg font-bold text-slate-800 mb-4">All Students</h3>

      <div className="flex flex-col gap-3">
        {students.map((student) => {
          let isFavourited = false;

          favourites.forEach((fav) => {
            if (fav.id === student.id) {
              isFavourited = true;
            }
          });

          return (
            <StudentCard
              key={student.id}
              student={student}
              buttonText={isFavourited ? "Favourited" : "Favourite"}
              buttonStyle={
                isFavourited
                  ? "bg-blue-600 brightness-50 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
              }
              isDisabled={isFavourited}
              onAction={() => onAddFavourite(student)}
            />
          );
        })}
      </div>
    </div>
  );
}

export default StudentList;