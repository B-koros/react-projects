import Student from "./Student/Student";

function App() {
  return (
    <>
      <Student name="Brian Kirui" age={21} isStudent={true} />
      <Student name="Abiigarl Nodstone" age={20} isStudent={true} />
      <Student name="Nedstone Timberland" age={25} isStudent={false} />
      <Student name="Kevin Freeman" />{" "}
      {/* age & isStudent will use default props */}
      <Student /> {/* all props will use default props */}
    </>
  );
}

export default App;
