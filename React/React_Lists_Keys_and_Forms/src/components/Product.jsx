const Product = (props) => {
  function Addtocard() {
    props.selectproduct(props.pdtName);
  }
  return (
    <>
        <div className=" m-1 p-3 ">
            <div className="font-extralight">
                {props.pdtImg}
                <br />
                <p className="text-2xl">{props.pdtName}</p>
                <p className="font-mono text-green-700 text-4xl">{props.pdtPrice}</p>
                <p className="font-mono text-red-500 font- text-4xl line-through">{props.pdtOri}</p>
                <p className="font-sans text-2 text-gray-500 m-2 mt-4">Lorem ipsum dolor sit amet, consectetur adipisicing...............</p>
            </div>
            <div className="text-center m-3 mt-6">
                <button className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400">Add To Card</button>
            </div>
        </div>
       
    </>
  )
}

export default Product