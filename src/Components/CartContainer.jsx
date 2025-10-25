import CartCard from "./CartCard";

export default function CartContainer({
  cart,
  handleAddQuantity,
  handleRemoveQuantity,
}) {
  return (
    <div className="CartContainer">
      {cart.map((item) => (
        <CartCard
        key={item.id}
        {...item}
        handleAddQuantity={handleAddQuantity}
        handleRemoveQuantity={handleRemoveQuantity}
        />
        ))}
    </div>
  );
}