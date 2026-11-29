import { useState } from "react";
import Button from "../ui/Button/Button";

function AddProduct({ handleAddProduct }) {
  const [product, setProduct] = useState("");
  const handleClick = function () {
    if (!product) return;
    handleAddProduct(product.trim());
    setProduct("");
  };
  return (
    <div className="d-flex gap-2">
      <div className="input-group" style={{ width: "250px" }}>
        <span className="input-group-text">
          <i className="bi bi-box-seam me-2"></i>
        </span>

        <input
          type="text"
          className="form-control"
          placeholder="Enter Product name"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        />
      </div>

      <Button className="btn btn-primary text-nowrap" onClick={handleClick}>
        <i className="bi bi-plus-lg me-2"></i>
        Add Product
      </Button>
    </div>
  );
}
export default AddProduct;
