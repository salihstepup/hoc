import { useContext } from "react";

import { CDN_URL } from "../utils/Constant";
import UserContext from "../utils/UserContext";

const RestroCard = ({ resData }: any) => {
  // const { resData } = props;
  if (!resData || !resData.info) {
    return null; // or a loader
  }

  const {
    name,
    avgRating,
    cuisines,
    costForTwo,
    locality,
    cloudinaryImageId,
    sla,
  } = resData?.info;

  const { loggedInUser } = useContext(UserContext); //destructuring example of usercontext, for example only
  //<UserContext.Consumer> {({ loggedInUser }) => <h1>{loggedInUser}</h1>}</UserContext.Consumer> this is another way using consumer to access context in both functional and class component
  return (
    <div className="flex flex-col m-4 p-4 w-60  shadow-lg hover:bg-gray-300 rounded-lg bg-gray-100">
      <div className="food">
        <img
          className="rounded-md"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />
      </div>
      <div className="food-desc">
        <h2 className="font-bold py-2">{name}</h2>
        <p>{cuisines?.join(", ")}</p>
        <h5>{locality}</h5>

        <h5>{avgRating} ⭐</h5>
        <h4>{costForTwo}</h4>
        <h3>{sla?.deliveryTime} minutes</h3>
        <h3 className="font-bold">User : {loggedInUser}</h3>
      </div>
    </div>
  );
};

///Higher order component to add a promoted label

//input RestaurantCard component => RestaurantCardPromoted

export const withpromotedLabel = (RestaurantCard: any) => {
  return (props: any) => {
    return (
      <div>
        <label className="absolute bg-green-100 rounded-2xl p-2">
          Promoted
        </label>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestroCard;
