import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import UserContext from "./utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";

const App = () => {
  const [userName, setUserName] = useState<string>(); // or use like below also fine
  // const [userName, setUserName] = useState<string>("Default User"); // not undefined
  // useEffect(() => {
  //   setUserName("Mohammed Salih");
  // }, []);

  useEffect(() => {
    //API call to get logged in user info
    //Make an API call and send username and password
    const data = {
      name: "Mohammed Salih",
    };
    setUserName(data.name);
  }, []);

  //below loggedInUser is available to all the components inside the Usercontext.Provider thats the main use also
  //loggedinuser coming from usercontext context file
  //also we can use in header only or any other component where we want to show logged in user name
  //we can do multiple provider also like header only we can give different user name by wrapping header with usercontext provider
  return (
    <Provider store={appStore}>
      <UserContext.Provider
        value={{
          loggedInUser: userName ?? "Default User", // <- avoid string|undefined
          setLoggedInUser: setUserName,
        }}
      >
        <div className="app">
          <UserContext.Provider
            value={{
              loggedInUser: "Umbu",
              //setLoggedInUser: setUserName,
            }}
          >
            <Header />
          </UserContext.Provider>
          <Outlet />
          <Footer />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

export default App;
