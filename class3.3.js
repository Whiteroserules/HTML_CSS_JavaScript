import React, { useState } from "react";

function Student() {

  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");

  return (
    <div>
      <h2>Student Details</h2>

      <input
        placeholder="Student Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter Marks"
        onChange={(e) => setMarks(e.target.value)}
      />

      <h3>Name: {name}</h3>
      <h3>Marks: {marks}</h3>
    </div>
  );
}

export default Student;