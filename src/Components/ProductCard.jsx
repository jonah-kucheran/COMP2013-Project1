import products from "../data/products";
import QuantityCounter from "./QuantityCounter";
const testProduct = products[0]; //import data for testing

export default function ProductCard({
  productName = testProduct.productName, //adding default values incase data is not provided so the app won't break
  brand = testProduct.brand,
  price = testProduct.price,
  image = testProduct.image,
  productQuantity,
  handleAddQuantity,
  handleRemoveQuantity,
  handleAddToCart,
  id = testProduct.id,
}) {
  return (
    <div className="ProductCard">
      <h3>{productName}</h3>
      <img src={image} alt="" height="100px" />
      <h4>{brand}</h4>
      <QuantityCounter 
        productQuantity={productQuantity}
        handleAddQuantity={handleAddQuantity}
        handleRemoveQuantity={handleRemoveQuantity}
        id={id}
        mode = "product"
      />
      <h4>${price.toFixed(2)}</h4>
      <button onClick={() => handleAddToCart(productQuantity)}>Add To Counter</button>
    </div>
  );
}