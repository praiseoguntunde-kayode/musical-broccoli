import { useState } from "react";

function Nutrition() {
  const [water, setWater] = useState(0);

  return (
    <div className="nutrition">
      <h1>Water Tracker</h1>

      <p>
        Water Intake:
        {water} Glasses
      </p>

      <button onClick={() => setWater(water + 1)}>Add Water</button>
    </div>
  );
}

export default Nutrition;
