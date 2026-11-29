import { useRef, useState } from "react";
import AddProduct from "./AddProduct";
import ProductItem from "./ProductItem";

function ProductList() {
  const [products, setProducts] = useState([]);
  const nextId = useRef(1);

  const addProduct = function (productName) {
    const newItem = {
      id: nextId.current++,
      name: productName,
    };
    setProducts((prev) => [...prev, newItem]);
  };
  const onEdit = function (epid, epname) {
    console.log(epid + " " + epname);
    setProducts((prev) =>
      prev.map((product) =>
        product.id === epid
          ? {
              ...product,
              name: epname.trim(),
            }
          : product,
      ),
    );
  };
  const onDelete = function (id) {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };
  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="mb-1">Manage Products</h3>
          <p className="text-muted mb-0">View and manage your products</p>
        </div>
        <AddProduct handleAddProduct={addProduct} />
      </div>
      {/* Product Table */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center py-5">
                      <i className="bi bi-inbox fs-1 text-secondary"></i>
                      <h5 className="mt-3">No products found!</h5>
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <ProductItem
                      key={product.id}
                      product={product}
                      onEdit={onEdit}
                      onDelete={onDelete}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductList;
