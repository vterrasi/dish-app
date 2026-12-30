import { useState } from "react";
import DishMenuItem from "../DishMenuItem/DishMenuItem";

const DishMenu = ({ dishes, addDish, removeDish, editDish }) => {
  const [dishName, setDishName] = useState("");
  const [dishPrice, setDishPrice] = useState("");

  // 🧠 EDIT MODE
  const [editingDish, setEditingDish] = useState(null);

  const isInvalid = !dishName || !dishPrice;

  // ➕ CREATE
  const create = () => {
    if (isInvalid) return;

    addDish({
      id: Date.now().toString(),
      name: dishName,
      price: Number(dishPrice),
    });

    setDishName("");
    setDishPrice("");
  };

  // ✏️ START EDIT
  const startEdit = (dish) => {
    setEditingDish(dish.id);
    setDishName(dish.name);
    setDishPrice(dish.price);
  };

  // 💾 SAVE EDIT
  const saveEdit = () => {
    if (!editingDish) return;

    editDish(editingDish, {
      id: editingDish,
      name: dishName,
      price: Number(dishPrice),
    });

    setEditingDish(null);
    setDishName("");
    setDishPrice("");
  };

  return (
    <section>
      <h3>Menu</h3>

      {/* FORM */}
      <input
        value={dishName}
        onChange={(e) => setDishName(e.target.value)}
        placeholder="Nombre"
      />

      <input
        value={dishPrice}
        onChange={(e) => setDishPrice(e.target.value)}
        placeholder="Precio"
      />

      {/* BOTÓN DINÁMICO */}
      {editingDish ? (
        <button onClick={saveEdit}>Guardar cambios</button>
      ) : (
        <button onClick={create} disabled={isInvalid}>
          Crear
        </button>
      )}

      {/* LISTA */}
      {dishes.map((dish) => (
        <div key={dish.id}>
          <DishMenuItem {...dish} />

          <button onClick={() => startEdit(dish)}>
            Editar
          </button>

          <button onClick={() => removeDish(dish.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </section>
  );
};

export default DishMenu;