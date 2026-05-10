import { useState } from "react";

function Progress() {

  const [weight, setWeight] =
    useState("");

  const [height, setHeight] =
    useState("");

  const [bmi, setBmi] =
    useState("");

  const calculateBMI = () => {

    const result =
      weight / (height * height);

    setBmi(result.toFixed(1));
  };

  return (

    <div className="progress">

      <h1>BMI Calculator</h1>

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) =>
          setWeight(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Height (m)"
        value={height}
        onChange={(e) =>
          setHeight(e.target.value)
        }
      />

      <button onClick={calculateBMI}>
        Calculate
      </button>

      <h2>BMI: {bmi}</h2>

    </div>

  );
}

export default Progress;