import { useDispatch } from "react-redux";
import { CDN_URL } from "../utils/Constant";
import { addItem } from "../utils/CartSlice";

const ItemList = ({ items, dummyData }: any) => {
  //dummyData for testing prop drilling concept
  console.log("ItemList received dummyData:", dummyData); //for testing prop drilling concept

  const dispatch = useDispatch(); //to while clicking on add butoon it dispatch an action we are using dispatch hook for that
  const handleClick = (item: any) => {
    // dispatch(addItem("banana")); //here we are dispatching an action to add 'banana' to the cart
    //when we are doing action.payload in cartslice , we are getting banana here
    //what ever send in place of banana it goes as payload in cartslice, we can give any name payload aanm enn lla name
    //by clicking on add button banana will be added to the cart and cart count will increase in header by the help of selector or by subscribing the store
    //using selector we are getting the cart items in header and while dispatching we are adding item to the cart
    dispatch(addItem(item)); //here we are dispatching an action to add 'item' to the cart , becoz item is a big object
    //which contains all the info of the item like name, price , id etc
  };

  return (
    <div>
      {items.map((item: any) => (
        <div
          key={item?.card?.info?.id}
          className="p-2 m-2 border-b-2 border-gray-300 text-left flex justify-between"
        >
          <div className="w-9/12">
            <div className="py-2">
              <h3>{item?.card?.info?.name}</h3>
              <span>
                {item?.card?.info?.price / 100 ||
                  item?.card?.info?.defaultPrice / 100}
              </span>
            </div>
            <p className="text-xs">{item?.card?.info?.description}</p>
          </div>
          <div className="w-3/12 p-4">
            <div className="absolute">
              <button
                className="p-2 mx-16 rounded lg bg-black text-white shadow-lg"
                // onClick={handleClick}😎

                //                 ✔ What it means

                // You are passing the function reference.
                // React will execute handleClick only when clicked.

                // ✔ When to use

                // When the function doesn't need any argument.

                // onClick={handleClick(item)}🤩

                //                 ⚠ What it means

                // You are calling the function immediately during render, NOT when the button is clicked.

                // So this will execute instantly, even before clicking.

                // After execution, the return value of handleClick(item) (usually undefined) is assigned to onClick:

                //                 ⚠ Problem

                // Function runs immediately

                // Button loses the click handler

                // Causes bugs

                // If using API call inside handleClick → it runs on page load
                onClick={() => handleClick(item)}

                //                 ✔ What it means

                // You are giving React a function wrapper that calls handleClick(item) only when clicked.

                // ✔ When to use

                //                 This creates a new function:

                // () => handleClick(item)

                // React stores this function and executes it when clicked.
                // When your function needs arguments.

                //                 ✔ If your function needs NO arguments

                // → Use onClick={handleClick}

                // ✔ If your function needs arguments

                // → Use onClick={() => handleClick(item)}

                // ✔ Never use

                // → onClick={handleClick(item)}
                // because it runs immediately during rendering.
              >
                Add +
              </button>
            </div>
            <img src={CDN_URL + item?.card?.info?.imageId} className="w-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
