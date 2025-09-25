import React from "react";

const menu = [
  { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { category: "Vegetables", items: ["Carrot", "Spinach"] },
];

const MenuCategories = () => {
  return (
    <div>
      {menu.map((group, index) => (
        <div key={index}>
          <h3>{group.category}</h3>
          <ul>
            {group.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MenuCategories;
