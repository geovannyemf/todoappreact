import { Outlet } from "react-router-dom";
import { SideMenu } from "./components/SideMenu";
import { menuItems } from "./data/menuItems";
import './App.css'

function App() {
  return (
    <div style={{display: "flex"}}>    
      <SideMenu items={menuItems} />
      <div className="app-container">
        <Outlet />
      </div>
    </div>
  );
}
export default App;
