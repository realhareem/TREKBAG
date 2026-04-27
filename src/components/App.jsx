import { useState, useEffect } from "react";
import BackgroundHeading from "./BackgroundHeading";
import Footer from "./Footer";
import Header from "./Header";
import ItemList from "./ItemList";
import Sidebar from "./Sidebar";

function App() {
const [items, setItems] = useState(
  JSON.parse(localStorage.getItem("items")) || initialItems
);
  

  return (
    <>
      <BackgroundHeading />

      <main>
        
           <Header/>
        <ItemList/>
        <Sidebar/>
        
      </main>

      <Footer />
    </>
  );
}
export default App;
