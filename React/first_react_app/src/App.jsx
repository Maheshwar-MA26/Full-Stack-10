import Home from "./pages/Home";
import logo from "./assets/hero.png";


const App = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center text-indigo-700 ">
        My App
      </h1>
      <Home />
      <img src={logo} alt="Description of the image" />
      <p className="text-center text-gray-500 mt-4 ">
        &copy; {new Date().getFullYear()} My App. All rights reserved.
      </p>
    </div>
  );
};

export default App;
