import React, { useEffect, useState } from "react";
import API from "./api";
import ItemForm from "./ItemForm";
import ItemList from "./ItemList";

function App() {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await API.get("/");
    setItems(res.data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div>
      <h2>CRUD App</h2>
      <ItemForm fetchItems={fetchItems} />
      <ItemList items={items} fetchItems={fetchItems} />
    </div>
  );
}

export default App;