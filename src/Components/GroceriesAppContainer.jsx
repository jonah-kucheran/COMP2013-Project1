import { useState } from "react";
import ProductsContainer from "./ProductsContainer";
import CartContainer from "./CartContainer";
import NavBar from "./NavBar";

export default function GroceriesAppContainer({ products }) {
  const [productQuantity, setProductQuantity] = useState(
    products.map((product) => {
      //console.log(product);
      return {
        id: product.id,
        quantity: product.quantity,
        price: product.price,
      };
    })
  );

  const [cart, setCart] = useState([]);

  //This function will handle the add to quantity
  const handleAddQuantity = (productID) => {
    const newProductQuantity = productQuantity.map((prod) => {
      if (prod.id === productID) {
        return { ...prod, quantity: prod.quantity + 1 };
      }
      return prod;
    });
    setProductQuantity(newProductQuantity);
    return;
  };

  //This function will handle the remove of quantity
  //Similar to previous function but adds onto it more
  const handleRemoveQuantity = (productID, mode) => {
    let minimum = 0;
    if (mode === "cart") {
        minimum = 1;
    }
    const newProductQuantity = productQuantity.map((prod) => {
      if (prod.id === productID && prod.quantity > minimum) {
        return { ...prod, quantity: prod.quantity - 1 };
      }
      return prod;
    });
    setProductQuantity(newProductQuantity);
    return;
  };

  const handleAddToCart = (productToAdd) => {
    const currentProduct = products.find((prod) => prod.id === productToAdd.id);
    //check if product is in cart already
    const productInCart = cart.find((item) => item.id === productToAdd.id)
    //check if user is trying to add with quantity of 0
    if (productToAdd.quantity === 0){
        alert("Please add quantity before adding to cart!");
        return;
    }

    if (!productInCart){
        setCart((prevCart) => {
            return [...prevCart, {...currentProduct, quantity: productToAdd.quantity}];
        })
    }
    else{
        alert("This product is already in your cart!");
    }
  }

  return (
    <div className="GroceriesApp-Container">
        <NavBar isEmpty={false} />
        <div>
            <ProductsContainer
                products={products}
                productQuantity={productQuantity}
                handleAddQuantity={handleAddQuantity}
                handleRemoveQuantity={handleRemoveQuantity}
                handleAddToCart={handleAddToCart}
        />
        </div>
        <div>
            <CartContainer
                cart={cart}
                handleAddQuantity={handleAddQuantity}
                handleRemoveQuantity={handleRemoveQuantity}
            />
        </div>
    </div>
  );
}