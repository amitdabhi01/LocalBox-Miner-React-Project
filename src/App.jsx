import React from "react";
import LocalBoxForm from "./Components/LocalBoxForm";
import LocalBoxList from "./Components/LocalBoxList";
import LocalBoxContext from "./Components/LocalBoxContext";

const App = () => {
  return (
    <>
      <LocalBoxContext>
          <LocalBoxForm/>
          <LocalBoxList/>
      </LocalBoxContext>
    </>
  );
};

export default App;