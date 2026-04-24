import React from "react";
import API from "./api";

function ItemList({ items, fetchItems }) {
  const deleteItem = async (id) => {
    await API.delete(`/${id}`);
    fetchItems();
  };

  return (
    <ul>
      {items.map((item) => (
        <li key={item._id}>
          <b>{item.name}</b> - {item.description}
          <button onClick={() => deleteItem(item._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;