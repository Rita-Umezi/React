export default function Practice() {
  const student = [
    { id: 1, name: "Ayo" },
    { id: 2, name: "Bisi" },
    { id: 3, name: "John" },
  ];

  const myStyle={
    backgroundColor: "red",
    color: "white"
  }
  return ( 
    <div>
      {/*Inline styling*/}
      <h1 style={{color: "red", backgroundColor: "black" }}>Inline css</h1>
      <h2 style={myStyle}>Internal CSS</h2>
      <p style={myStyle}>Name: Umezinwa Rita Chisom</p>
      <p style={myStyle}>Matric Number: 24/0474</p>
      <p style={myStyle}>Department:Software Engineering</p>
      <p style={myStyle}>Gender: Female</p>
      <h1>Names of Students</h1>
      <ul>
        {student.map((s) => (
          <li key={s.id}>{s.name}</li>
        ))}
      </ul>
       
    </div>
  );
}
