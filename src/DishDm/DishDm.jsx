const DishDm = ({ dishes }) => {
  const total = dishes.length;
  const avg = dishes.reduce((a, d) => a + d.price, 0) / (total || 1);

  const max = dishes.reduce(
    (m, d) => (d.price > m.price ? d : m),
    dishes[0] || { price: 0 }
  );

  return (
    <div>
      <h4>Stats</h4>
      <p>Total: {total}</p>
      <p>Media: {avg.toFixed(2)}</p>
      <p>Más caro: {max.name}</p>
    </div>
  );
};

export default DishDm;