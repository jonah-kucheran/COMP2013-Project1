import products from "../data/products";
import QuantityCounter from "./QuantityCounter";

export default function CartCard({
    productName,
    price,
    image,
    productQuantity,
    handleAddQuantity,
    handleRemoveQuantity,
    id,
}){
    return <div className="CartCard">
        <div className="CartCardInfo">
            <img src={image} alt="" height="100px"></img>
            <p>{productName}</p>
            <p>${price.toFixed(2)}</p>
            {/*<QuantityCounter 
                    productQuantity={productQuantity}
                    handleAddQuantity={handleAddQuantity}
                    handleRemoveQuantity={handleRemoveQuantity}
                    id={id}
                    mode = "cart"
                  />*/}
        </div>
        <div>
            {/*<b>Total: ${price*productQuantity.quantity.toFixed(2)}</b>*/}
            <button className="RemoveButton">Remove</button>
        </div>
    </div>
}