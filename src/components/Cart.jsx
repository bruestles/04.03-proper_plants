export default function Cart({ selections, removePlants, addPlants }) {
  return (
    <>
      <h2>Selections</h2>

      {selections.length === 0 ? (
        <p>Your cart is empty. Select some plants to add to your cart.</p>
      ) : (
        <>
          {selections.map((plant) => {
            return (
              <div className="cart-items" key={plant.id}>
                <button
                  onClick={() => removePlants(plant)}
                  style={{ color: "red" }}
                >
                  -
                </button>{" "}
                <span>
                  <span className="cartemoji">{plant.image}</span> {plant.name}:{" "}
                  {plant.quantity} selections{" "}
                </span>
                <button
                  onClick={() => addPlants(plant)}
                  style={{ color: "green" }}
                >
                  +
                </button>
              </div>
            );
          })}
        </>
      )}
    </>
  );
}
