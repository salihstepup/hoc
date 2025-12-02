import { useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { MENU_API } from "../utils/Constant";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";

const RestaurantMenu = () => {
  // const [resInfo, setResInfo] = useState<any>(null);
  const { resId } = useParams();
  console.log(resId);
  const dummyData = "dummy data"; //for testing purpose of prop drilling concept

  const resInfo = useRestaurantMenu(resId);

  const [showIndex, setShowIndex] = useState<number | null>(0);

  if (resInfo === null) return <Shimmer />;

  const { name, cuisines, costForTwoMessage } =
    resInfo?.cards[0]?.card?.card?.info;

  //resInfo?.cards[2]?.card?.card?.info

  const menuCard =
    resInfo?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card; //this data depending on API values
  const { itemCards } = menuCard;

  const categories =
    resInfo?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter(
      (c: any) =>
        c.card?.["card"]?.["@type"] === //bracket us chynne unknown charcter vanna edkan vendy aan, card simple for example ayi chythenn ullu
        "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
    ); //ithil category illath matram filter chynnu

  console.log(itemCards); //api nn data matram edkan vendy
  console.log(categories); //accordion ulla data matram edkan vendy

  return (
    <div className="menu">
      <h1>{name}</h1>
      <p>
        {cuisines.join(", ")} - {costForTwoMessage}
      </p>
      {/* <h2>Menu</h2>
      <ul>
        {itemCards.map((item: any) => (
          <li key={item.card.info.id}>
            {item.card.info.name} -{"Rs."}
            {item.card.info.price / 100 || item.card.info.defaultPrice / 100}
          </li>
        ))}
      </ul> */}
      {/* Categories for accordions , we can give title as key not only id*/}
      {categories.map((item: any, index: number) => {
        // const cat = item.card?.card;
        // const isOpen = showIndex === index;
        return (
          //this is a controlled compo means parent is controlling this comp
          <RestaurantCategory //here using lifting state up concept it is imp
            key={item.card?.card?.title}
            data={item?.card?.card}
            showItems={index === showIndex ? true : false} //first category open aakan vendy aanengil ingne index kodth cheyym, index default ayt set chytht indavum mapl like 0,1,2 etc
            // showItems={false},//mukalile showindex nte basel ayrkum data kanikune
            setShowIndex={setShowIndex(index)} //index means here ethan click chynne aa sanam kittan vendy
            //showItemsle showindex aan main sanam athnte basel ayrkum data kannikune
            dummyData={dummyData} //for testing prop drilling concept, data sharing from restmenu to itemlist via restcategry
            // onToggle={() =>
            //   setShowIndex((prev) => (prev === index ? null : index)) //this concept for toggling, like if click any acordion and will again click it on it will close
            // }
          />
        );
      })}
    </div>
  );
};

export default RestaurantMenu;
