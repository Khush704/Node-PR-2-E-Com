import React, { useState } from "react";

const AddProduct = () => {
  const [form, setForm] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // placeholder: admin product create will call API
    alert("Product created (demo)");
  };

  return (
    <div className="container mt-4">
      <div className="card card-modern p-3">
        <div className="card-body">
          <h4>Add Product</h4>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input className="form-control" name="title" onChange={handleChange} />
            </div>
            <div className="mb-3">
              <label className="form-label">Price</label>
              <input className="form-control" name="price" onChange={handleChange} />
            </div>
            <button className="btn btn-primary btn-rounded" type="submit">Create</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
