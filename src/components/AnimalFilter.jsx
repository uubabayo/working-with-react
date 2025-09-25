import React from "react";

const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

const AnimalFilter = () => {
  const filtered = animals.filter((animal) => animal.startsWith("E"));
  return (
    <ul>
      {filtered.map((animal, index) => (
        <li key={index}>{animal}</li>
      ))}
    </ul>
  );
};

export default AnimalFilter;
