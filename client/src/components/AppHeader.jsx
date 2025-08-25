import { useContext } from "react";
import { productContext } from "../App";

function AppHeader() {
  let contextData = useContext(productContext);
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {contextData?.username}</h2>
    </div>
  );
}

export default AppHeader;
