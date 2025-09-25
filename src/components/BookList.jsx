import React from "react";

const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

const BookList = () => {
  return (
    <ol>
      {books.map((book, index) => (
        <li key={index}>{book}</li>
      ))}
    </ol>
  );
};

export default BookList;
