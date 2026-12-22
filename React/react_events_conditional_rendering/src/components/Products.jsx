const Products = (props) => {
  function Addtocard() {
    props.selectproduct(props.pdtName);
  }
  return (
    <>
      <div className="colorred text-lg font-semibold text-gray-800 border rounded-2xl m-2 p-3 w-lg">
        <div className="bg-indigo-100 p-4 rounded-md shadow-md">
          {props.pdtName}
        </div>
        <button
          className="mt-2 px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600"
          onClick={Addtocard}
        >
          Add to Cart
        </button>
      </div>
    </>
  );
};

export default Products;
