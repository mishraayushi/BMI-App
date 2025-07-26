import { useState } from 'react'
import './App.css';


function App() {
  const [weight, setweight] = useState(0);
    const [height, setheight] = useState(0);
    const [bmi, setbmi] = useState(' ');
    const [message, setmessage] = useState(' ');
    const [bmiColor, setBmiColor] = useState("black");
     const [messagecolor, setmessagecolor] = useState("black")






    let calcBmi = (e) => {
      e.preventDefault();
      if(weight===0 || height ===0){
       setmessage("Enter valid weight and height.");
       setmessagecolor("red");
      }
      else {
        let bmi = (weight/(height*height)*10000);
        setbmi(bmi.toFixed(1));

        if(bmi<25){
          setmessage("You are Underweight. Take proper nutrition.");
          setBmiColor("#e67e22");
          setmessagecolor("#e67e22");
        }
        else if(bmi>=25 && bmi<30){
          setmessage("You are healthy weight.");
            setBmiColor("green");
            setmessagecolor("green");
        }
        else {
          setmessage("You are overweight.");
            setBmiColor("red");
            setmessagecolor("red");
        }
      }
    }
    let reload = () =>{
      window.location.reload();
    }

  return (
   <div className="App">
    <div className="container">
      <h2>BMI Calculator</h2>
      <form onSubmit={calcBmi}>
        <div>
<label> Weight (in kg)</label>
<input type="text" placeholder="Enter your Weight"
value={weight}
onChange={(e) => setweight(e.target.value)}

/>
 </div>
 <div>
<label> Height (in cm)</label>
<input type="text" placeholder="Enter your Height"
value={height}
onChange={(e) => setheight(e.target.value)}/>
 </div>
 <div>
  <button className="btn" type="submit">Submit</button>
 </div>
  <div>
  <button className="btn btn-outline" onClick={reload} type="submit">Reload</button>
 </div>
 <div className="center">
  <h3 className ="bmi-score"style={{ color: bmiColor }}>Your BMI is : {bmi}</h3>
  <p style={{ color: messagecolor }}>{message}</p>
 </div>
 </form>
    </div>
   </div>
  )
}

export default App