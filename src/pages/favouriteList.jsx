import StudentCard from "../components/studentCard";

function FavouriteList({ favourites, onRemoveFavourite }) {
  const favouriteCards = [];

  favourites.forEach((student) => {
    favouriteCards.push(
      <StudentCard
        key={student.id}
        student={student}
        buttonText="Delete"
        buttonStyle="bg-red-600 hover:bg-red-700 cursor-pointer"
        isDisabled={false}
        onAction={() => onRemoveFavourite(student.id)}
      />,
    );
  });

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
        <div className="flex flex-col gap-3">{favouriteCards}</div>
      )}
    </div>
  );
}

export default FavouriteList;