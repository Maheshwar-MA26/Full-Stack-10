import StudentDetail from "../components/StudentDetail";

const Home = () => {
  return (
    <>
      <div>
        <StudentDetail
          name="Maheshwar Mishra 🙂"
          age={20}
          major="White hat hacking"
        />
        <StudentDetail
          name="Sumit Sahu 😊"
          age={23}
          major="Aids"
        />
        <StudentDetail
          name="Sunny 😎"
          age={21}
          major="cyber security"
        />
        <StudentDetail
          name="Aditi 😒"
          age={20}
          major="Hacking in black hat"
        />
      </div>
    </>
  );
};

export default Home;
