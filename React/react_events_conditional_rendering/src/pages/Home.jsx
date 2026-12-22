import Product from "../components/Products";

const Home = () => {
  function selectproduct(productName) {
    console.log(productName);
  }

  return (
    <>
      <div className="text-2xl font-bold text-center text-indigo-700">home</div>
      <Product selectproduct={selectproduct} pdtName="LOQ" />
      <Product selectproduct={selectproduct} pdtName="ASUS" />
    </>
  );
};

export default Home;
