import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import { clearCart } from "../utils/CartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const handleClearCart = () => {
    //want to dispatch an action to clear the cart while clickng clearcart, using redux
    //logic to clear the cart
    // CALL the action creator so use ( )  to get the action object
    dispatch(clearCart());
  };
  //selector use chythe data read cheyyam or data edkan pattum,using redux
  const cartItems = useSelector((store: any) => store.cart.items);

  //or write like below but it is not efficient coding, becoz it is subscribing the entire store
  //also it will re render the component when any slice of the store changes it is bad for performance

  //   const store = useSelector((store: any) => store); //entire store edkkan vendy
  //   const cartItems2 = store.cart.items; //then cart items edkkan
  return (
    <div className="text-center m-5 p-5">
      <h1 className="text-2xl font-bold">Cart Items</h1>
      <div className="w-6/12 m-auto">
        <button
          className="p-2 m-2 bg-black text-white rounded-lg cursor-pointer "
          onClick={handleClearCart}
        >
          Clear Cart
        </button>
        {/* {cartItems.length === 0 && <h2 className="text-xl">Your cart is empty !</h2>}  Or write below*/}

        {cartItems.length === 0 ? (
          <h2>No items in the cart</h2>
        ) : (
          <ItemList
            items={cartItems}
            dummyData={"dummy data from Cart component"}
          />
        )}
      </div>
    </div>
  );
};
export default Cart;
