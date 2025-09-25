import React from "react";
import ShoppingList from "./components/ShoppingList";
import ProductList from "./components/ProductList";
import MenuCategories from "./components/MenuCategories";
import BookList from "./components/BookList";
import AnimalFilter from "./components/AnimalFilter";
import StudentGroups from "./components/StudentGroups";
import MessageList from "./components/MessageList";

const App = () => {
  const sectionStyle = {
    marginBottom: "2rem",
    padding: "1rem",
    border: "1px solid #ddd",
    borderRadius: "8px",
    background: "#fafafa",
  };

  const headingStyle = {
    fontSize: "1.2rem",
    color: "#1f6feb",
    marginBottom: "0.8rem",
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "2rem auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "2rem" }}>
        React Exercises — eHA Academy
      </h1>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Shopping List</h2>
        <ShoppingList />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Product List</h2>
        <ProductList />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Menu Categories</h2>
        <MenuCategories />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Book List</h2>
        <BookList />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Animal Filter</h2>
        <AnimalFilter />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Student Groups</h2>
        <StudentGroups />
      </div>

      <div style={sectionStyle}>
        <h2 style={headingStyle}>Message List</h2>
        <MessageList />
      </div>
    </div>
  );
};

export default App;
