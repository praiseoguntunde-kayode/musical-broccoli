function WorkoutCard(props) {

  return (

    <div className="card">

      <h2>{props.title}</h2>

      <p>{props.duration}</p>

    </div>

  );
}

export default WorkoutCard;