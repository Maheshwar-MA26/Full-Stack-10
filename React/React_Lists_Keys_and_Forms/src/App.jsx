import Home from "./pages/Home"
import { useState } from "react"

const App = () => {
  const [text, setText] = useState("");

  function takeText(e) 
  {
    setText(e.target.value);
    console.log(e.target.value)
  }

  return (
    <>
      <div><Home/></div>
      <div>
        <input type="text" name="sometext" id="someText" className="border" onChange={takeText} value={text}/>

      </div>
      <div style={{ marginBottom: "100px" }}></div>
    </>
  )
}

export default App