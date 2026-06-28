function Student(props) {
  return (
    <>
      <h1>Name: {props.name}</h1>
      <h2>Age: {props.age}</h2>
      <h3>Job: {props.job}</h3>
      <h3>Interest: {props.interest}</h3>

      <button onClick={props.showMessage}>
        Show Message
      </button>
    </>
  );
}

export default Student;