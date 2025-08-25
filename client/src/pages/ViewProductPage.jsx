import { useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { productContext } from "../App";
import products from "../data/products.js";

function ViewProductPage() {
  const navigate = useNavigate();
  let contextData = useContext(productContext);
  const { id } = useParams();

  const product = products.find((p) => p.id.toString() === id);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title : {product.name}</h2>
        <p>Content : {product.description}</p>
      </div>

      <div className="product-promotion-box">
        <h2>คุณคือสมาชิกในระดับ {contextData.level} ดังนั้นคุณได้สิทธิพิเศษลด 50%</h2>
        <button onClick={() => alert("🥳🥳🥳🥳")}>กดรับสิทธิ</button>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
