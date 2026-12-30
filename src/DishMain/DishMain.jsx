import DishMenu from "../DishMenu/DishMenu";

const DishMain = ({ dishes, addDish, removeDish, editDish }) => {
  return (
    <main>
      <h2>Main</h2>

      <DishMenu
        dishes={dishes}
        addDish={addDish}
        removeDish={removeDish}
        editDish={editDish}
      />
    </main>
  );
};

export default DishMain;