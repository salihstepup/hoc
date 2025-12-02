import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: ["burger", "pizza", "saal"] as any[], // or make it [] empty string and make it dynamic now i have added static data
  },
  reducers: {
    addItem: (state, action: PayloadAction<any>) => {
      //PayloadAction<any this is using becoz of typescript we are using here otherwise we can directly use payload not gett any error
      //TypeScript checks:

      // What payload type does addItem expect?

      // Since you didn’t specify, TS thinks:

      // payload: never

      // So passing anything produces:

      // Argument of type 'any' is not assignable to never

      //mutating the state here

      //IN OLDER REDUX WE CANNOT MUTATE THE STATE DIRECTLY WE HAVE TO RETURN A NEW STATE OBJECT it is mandotry
      //EXAMPLE BELOW

      // const newState =[...state]; //copying the state

      //  or this newState.items = [...state.items, action.payload]; //adding new item to the copied state

      // newState.items.push(action.payload);
      // return newState;

      //BUT IN REDUX TOOLKIT WE CAN MUTATE THE STATE DIRECTLY BECOZ IT USES IMMER LIBRARY UNDER THE HOOD, IT HANDLES THE IMMUTABILITY FOR US ITS AN IMPURE FN//and returning state is not mandtry
      state.items.push(action.payload);
    },
    removeItem: (state) => {
      state.items.pop();
    },
    clearCart: (state) => {
      state.items.length = 0; //makes array empty, mutating the original state by doing this or use return [];
      //RTK SAYS WE CAN RETURN NEW STATE ALSO INSTEAD OF MUTATING THE ORIGINAL STATE BOTH WILL WORKS
      // return [] or { items: []}; //this will work becoz we are returning a new state, this will replace the original state with new empty array : { items: []}
      //state = []; //this will not work becoz we are re assigning the state variable it will not mutate the original state
      //state = ["saal"];//this will also not work becoz we are re assigning the state variable it will not mutate the original state, ur not mutating the original state you are adding refernce to it
      //state is a local variable pointing to the original state in redux store, when u re assign it to new array it will point to new array not original state
    },
  },
});

export default cartSlice.reducer;
export const { addItem, removeItem, clearCart } = cartSlice.actions;
