import { useState } from "react";

function ProductItem({ product, onEdit, onDelete }) {
  const [editProductId, setEditProductId] = useState(null);
  const [editProductName, setEditProductName] = useState("");
  const handleClick = function () {
    if (!editProductName) return;
    onEdit(editProductId, editProductName);
    setEditProductId(null);
    setEditProductName("");
  };
  return (
    <tr>
      <td>{product.id}</td>
      <td className="fw-semibold">
        {editProductId ? (
          <>
            <input
              name="editproduct"
              defaultValue={product.name}
              onChange={(e) => setEditProductName(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-primary btn-sm me-2"
              onClick={handleClick}
            >
              Save
            </button>
          </>
        ) : (
          product.name
        )}
      </td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-outline-primary btn-sm me-2"
          onClick={() => setEditProductId(product.id)}
        >
          <i className="bi bi-pencil-square me-1"></i>
          Edit
        </button>

        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() => onDelete(product.id)}
        >
          <i className="bi bi-trash me-1"></i>
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ProductItem;
