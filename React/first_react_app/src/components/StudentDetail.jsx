const StudentDetail = ({ name, age, major }) => {
  return (
    <>
      <div className="border p-4 rounded shadow-md border-violet-500 m-3 p-2">
        <h1 className="font-bold text-lg text-center text-pink-500">
          Student Detail
        </h1>
        <div className="flex flex-col gap-2 mt-2">
          <span className="font-medium text-violet-400">Name: {name}</span>
          <span className="font-medium text-violet-400">Age: {age}</span>
          <span className="font-medium text-violet-400">Major: {major}</span>
        </div>
      </div>
    </>
  );
};

export default StudentDetail;
