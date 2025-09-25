import React from "react";

const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" },
];

const StudentGroups = () => {
  const grouped = students.reduce((acc, student) => {
    if (!acc[student.grade]) {
      acc[student.grade] = [];
    }
    acc[student.grade].push(student.name);
    return acc;
  }, {});

  return (
    <div>
      {Object.keys(grouped).map((grade) => (
        <div key={grade}>
          <h3>Grade {grade}</h3>
          <ul>
            {grouped[grade].map((name, i) => (
              <li key={i}>{name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default StudentGroups;
