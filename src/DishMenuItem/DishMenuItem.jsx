const DishMenuItem = ({ name, price, image }) => {
  return (
    <div>
      <img src={image} width="300" />
      <h4>{name}</h4>
      <p>{price} €</p>
    </div>
  );
};

export default DishMenuItem;