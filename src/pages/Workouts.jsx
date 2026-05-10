import { useState } from "react";

import WorkoutCard from "../components/WorkoutCard";

import { workouts } from "../data/workouts";

function Workouts() {

  const [completed, setCompleted] =
    useState(false);

  return (

    <div className="workouts">

      <h1>Workouts</h1>

      <div className="workout-container">

        {workouts.map((workout) => (

          <WorkoutCard
            key={workout.id}
            title={workout.title}
            duration={workout.duration}
          />

        ))}

      </div>

      <button
        onClick={() => setCompleted(true)}
        className="btn"
      >

        {completed
          ? "Completed ✔"
          : "Start Workout"}

      </button>

    </div>

  );
}

export default Workouts;