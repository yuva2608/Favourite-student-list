function StudentCard({ student, buttonText, buttonStyle, isDisabled, onAction }) {
  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <div>
        <h4 className="text-base font-bold text-slate-900">{student.name}</h4>
        <p className="text-sm text-slate-500 mt-0.5">Roll No: {student.rollNo}</p>
      </div>

      <button
        className={`px-4 py-2 rounded-lg text-sm font-semibold text-white transition ${buttonStyle}`}
        onClick={onAction}
        disabled={isDisabled}
      >
        {buttonText}
      </button>
    </div>
  );
}

export default StudentCard;