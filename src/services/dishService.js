const BASE_URL = "http://localhost:8080/apicurso/dishes";

// GET ALL
export const getDishes = async () => {
  const res = await fetch(BASE_URL);
  return res.json();
};

// POST
export const createDish = async (dish) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dish),
  });

  return res.json();
};

// DELETE
export const deleteDish = async (id) => {
  await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
};

// PUT (update completo)
export const updateDish = async (id, dish) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dish),
  });

  return res.json();
};