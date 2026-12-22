import Product from "../components/Product";
import loq from "../assets/loq.png";

const Home = () => {
  function selectproduct(productName) {
    console.log(productName);
  }

  return (
    <>
      <div className="text-4xl text-white text-center text-shadow-blue-200 font-extrabold bg-blue-950 p-5">
        Home
      </div>
      <div className="border-0">
        <div className="text-lg font-bold text-indigo-100 bg-indigo-700 text-center border-t-4">
          Available Product
        </div>
        <div className="grid grid-cols-3">
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
          <Product
            selectproduct={selectproduct}
            pdtImg={loq}
            pdtName="LOQ"
            pdtPrice="1,20,000 rs"
            pdtOri="1,50,000 rs"
          />
        </div>
      </div>
    </>
  );
};

export default Home;
