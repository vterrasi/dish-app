import { useEffect, useState } from "react";
import DishMain from "../DishMain/DishMain";
import DishDm from "../DishDm/DishDm";
import { getDishes } from "../services/dishService";

const DishApp = () => {
  const [dishes, setDishes] = useState([]);

  console.log("🟡 DishApp renderizado. Dishes actuales:", dishes);

  useEffect(() => {
    console.log("🚀 DishApp montado. Cargando platos desde backend...");
    loadDishes();
  }, []);

  const loadDishes = async () => {
    try {
      console.log("📡 Llamando al backend: GET /dishes");

      const data = await getDishes();

      console.log("📦 Respuesta del backend recibida:", data);

      if (!Array.isArray(data)) {
        console.warn("⚠️ El backend no devolvió un array:", data);
      }

      console.log("🖼️ Verificando si los platos incluyen imagen...");

      const normalized = data.map((dish) => ({
        ...dish,
        image: dish.image || "/default.jpg",
      }));

      console.log("🔄 Actualizando estado de dishes...");
      setDishes(normalized);

      console.log("✅ Estado actualizado correctamente");
    } catch (error) {
      console.error("❌ Error cargando dishes desde backend:", error);
    }
  };

  return (
    <>
      <DishMain dishes={dishes} setDishes={setDishes} />
      <DishDm dishes={dishes} />
    </>
  );
};

export default DishApp;