//  implement the home page UI here.
import React from "react";

// compoents imports
import Header from "../components/Header";
import Body from "../components/Body";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="w-screen h-screen flex flex-col bg-white">
      {/* Header */}
      <Header></Header>
      <Body></Body>
      <Footer></Footer>
    </div>
  );
};

export default Home;
