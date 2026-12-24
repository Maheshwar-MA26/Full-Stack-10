import { useEffect, useState } from "react";

const App = () => {

  const [setup, setsetup] = useState("");
  const [delivery, setdelivery] = useState("");

  const [isloading, setloading] = useState(false);

  const fetchJokes = async () => {

    setloading(true);

    try {
      const response = await fetch(
        "https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart"
      );

      const data = await response.json();

      setsetup(data.setup);
      setdelivery(data.delivery);

    }
    catch (error) {
      console.log("Error in fetching jokes");
      console.log(error.message);
    }
    finally {
      setloading(false);
    }
  };
  useEffect(() => {
    fetchJokes();
  }, []);

  return (
    <>
      {
        isloading ? (
          <h1>Loading...</h1>
        ) : (
          <div>
            <h1 className="bg-blue-700 py-5 text-4xl text-white">
              Jokes App
            </h1>

            <div>{setup}</div>
            <div>{delivery}</div>

            <button
              onClick={fetchJokes}
              className="bg-blue-600 text-white p-3 mt-4"
            >
              Get New Joke
            </button>
          </div>
        )
      }
    </>
  );
};

export default App;