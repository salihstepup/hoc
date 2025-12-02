import RestroCard, { withpromotedLabel } from "./RestaurantCard";
import { useEffect, useState, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import UserContext from "../utils/UserContext";
const Body = () => {
  const [listOfRestaurants, setListOfRestaurant] = useState([]);
  const [filteredRestaurants, setfilteredRestaurants] = useState([]);
  const [selectText, setSelectText] = useState("");

  const RestroCardPromoted = withpromotedLabel(RestroCard);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch("https://pastebin.com/raw/0QcdEDBL");
    const json = await data.json();
    const list =
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    setListOfRestaurant(list);
    setfilteredRestaurants(list);
  };

  const Restrofilter = () => {
    const filter = listOfRestaurants.filter(
      (item: any) => item.info?.avgRating > 4.5
    );
    setfilteredRestaurants(filter);
  };

  const SearchList = () => {
    let filteredsearch = listOfRestaurants.filter((e: any) =>
      e.info?.name?.toLowerCase().includes(selectText.toLowerCase())
    );

    setfilteredRestaurants(filteredsearch);
  };

  // ✅ Reset automatically when user clears search
  useEffect(() => {
    if (selectText.trim() === "") {
      setfilteredRestaurants(listOfRestaurants);
    }
  }, [selectText, listOfRestaurants]);

  //   User clears text → useEffect detects empty input and resets to full list automatically.

  // User types new text (without pressing Search yet) → full list is visible again, then they can search again with the button.

  // ✅ Show shimmer if API not loaded OR search has no results
  // if (listOfRestaurants.length === 0) {
  //   return <Shimmer />;
  // }
  const onlineStatus = useOnlineStatus(); //custom hooks
  console.log("Online status:", onlineStatus);
  if (onlineStatus === false) {
    return <h1>🔴 You are offline!! Please check your internet connection</h1>;
  }
  const { setLoggedInUser, loggedInUser } = useContext(UserContext);
  return listOfRestaurants.length == 0 ? (
    <Shimmer />
  ) : (
    (console.log("Rendered Body", listOfRestaurants),
    (
      <div className="body">
        <div className="flex justify-center items-center">
          <div className="m-4 p-4 ">
            <input
              type="text"
              value={selectText}
              className="border border-solid  px-20 py-4 rounded-md"
              onChange={(e) => setSelectText(e.target.value)}
            />
          </div>
          <div className="p-4 m-4 bg-blue-100 rounded-3xl">
            <button onClick={SearchList}>Search</button>
          </div>
          <div className="p-4 m-4 bg-green-100 rounded-2xl">
            <button onClick={Restrofilter}> Top Rated Restro</button>
          </div>
          <div className="p-4 m-4 bg-yellow-100 rounded-2xl">
            <label>Search by Name :</label>
            <input
              type="text"
              placeholder="Enter User name"
              value={loggedInUser ?? ""} // avoid controlled/uncontrolled warning
              onChange={(e) => setLoggedInUser?.(e.target.value)} //setLoggedInUser optional aan so ? ith ittu allel error verum matte placel required akende verum
            />
          </div>
        </div>
        <div className="flex flex-wrap">
          {filteredRestaurants.length === 0 ? (
            <Shimmer /> // ✅ shimmer when no matching results
          ) : (
            filteredRestaurants.map((item: any) => (
              <Link key={item.info.id} to={`/restaurants/${item.info.id}`}>
                {/* if the restaurant is prompted then add a promted label to it , it is an HOC concept, promoted coming from api*/}
                {item.info.promoted ? (
                  <RestroCardPromoted resData={item} />
                ) : (
                  <RestroCard resData={item} />
                )}
              </Link>
            ))
          )}
        </div>
      </div>
    ))
  );
};

export default Body;
