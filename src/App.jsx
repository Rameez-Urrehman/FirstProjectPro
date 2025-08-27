import React, { useState } from 'react';
import "./App.css";

import Navbar from "./components/Navbar";
import Carousal from './components/Carousel';
import Card from "./components/card";
import Buttons from "./components/Buttons"

function App() {
  return (
    <div>
      <Navbar />
      <Carousal />
      <Card />
      <Card />
      <Carousal />
      <Card />
      <Card />
      <Buttons />
      <Counter />
      <ObjectArrayStateDemo />
      <NameChanger />
      <StockManager />
      <NumberList />
      <Footer />
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h2 className="counter-title">Simple Counter</h2>
      <div className="counter-display">
        <span className="counter-value">{count}</span>
      </div>
      <div className="counter-buttons">
        <button className="btn btn-decrement" onClick={decrement}>
          -1
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={increment}>
          +1
        </button>
      </div>
    </div>
  );
}

// Product Management Component
function ObjectArrayStateDemo() {
  const [products, setProducts] = useState([]); // Empty array instead of default products

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    address: ''
  });

  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddProduct = () => {
    if (!formData.name || !formData.price || !formData.stock || !formData.address) return;

    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(product => product.id)) + 1 : 1,
      name: formData.name,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      address: formData.address
    };

    setProducts([...products, newProduct]);
    setFormData({ name: '', price: '', stock: '', address: '' });
  };

  const handleEditProduct = (id) => {
    const productToEdit = products.find(product => product.id === id);
    if (productToEdit) {
      setFormData({
        name: productToEdit.name,
        price: productToEdit.price,
        stock: productToEdit.stock,
        address: productToEdit.address
      });
      setEditingId(id);
    }
  };

  const handleUpdateProduct = () => {
    if (!formData.name || !formData.price || !formData.stock || !formData.address) return;

    setProducts(products.map(product =>
      product.id === editingId
        ? {
          ...product,
          name: formData.name,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock),
          address: formData.address
        }
        : product
    ));

    setFormData({ name: '', price: '', stock: '', address: '' });
    setEditingId(null);
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(product => product.id !== id));
    if (editingId === id) {
      setFormData({ name: '', price: '', stock: '', address: '' });
      setEditingId(null);
    }
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', price: '', stock: '', address: '' });
    setEditingId(null);
  };

  return (
    <div className="object-array-container">
      <h2 className="object-array-title">Product Inventory Management</h2>

      <div className="object-array-content">
        <div className="form-section">
          <h3>
            {editingId ? 'Edit Product' : 'Add New Product'}
            <span className="counter">{products.length}</span>
          </h3>

          <div className="form-group">
            <label htmlFor="name">Product Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price ($):</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              placeholder="Enter price"
              step="0.01"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Total Stock:</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="Enter stock quantity"
              min="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Warehouse Address:</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter warehouse address"
            />
          </div>

          <div>
            {editingId ? (
              <>
                <button className="btn btn-success" onClick={handleUpdateProduct}>
                  Update Product
                </button>
                <button className="btn btn-cancel" onClick={handleCancelEdit}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="btn btn-primary" onClick={handleAddProduct}>
                Add Product
              </button>
            )}
          </div>
        </div>

        <div className="items-section">
          <h3>Products List</h3>

          {products.length === 0 ? (
            <div className="empty-state">
              <p>No products to display. Add some products using the form.</p>
            </div>
          ) : (
            <ul className="item-list">
              {products.map(product => (
                <li key={product.id} className="item">
                  <div className="item-info">
                    <div className="item-name">{product.name}</div>
                    <div className="item-detail">Price: ${product.price.toFixed(2)}</div>
                    <div className="item-detail">Stock: {product.stock}</div>
                    <div className="item-detail">Location: {product.address}</div>
                  </div>
                  <div className="item-actions">
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEditProduct(product.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// Name and Color Changer Component
function NameChanger() {
  const [names, setNames] = useState([
    { id: 1, name: "Person 1", color: "blue" },
    { id: 2, name: "Person 2", color: "green" }
  ]);

  const changeNameAndColor = (id) => {
    setNames(names.map(item => {
      if (item.id === id) {
        const newColors = ["red", "blue", "green", "purple", "orange", "teal"];
        const newNames = ["Charlie", "Diana", "Eve", "Frank", "Grace", "Henry"];

        return {
          ...item,
          name: newNames[Math.floor(Math.random() * newNames.length)],
          color: newColors[Math.floor(Math.random() * newColors.length)]
        };
      }
      return item;
    }));
  };

  return (
    <div className="name-changer-container">
      <h2>Name and Color Changer</h2>
      <div className="name-changer-content">
        {names.map(person => (
          <div key={person.id} className="name-changer-item">
            <span
              className="name-display"
              style={{ color: person.color }}
            >
              {person.name}
            </span>
            <button
              className="btn btn-primary"
              onClick={() => changeNameAndColor(person.id)}
            >
              Change
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Stock Manager Component
function StockManager() {
  const [product, setProduct] = useState({
    name: "",
    price: 0,
    stock: 0
  });

  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");

  const setupProduct = () => {
    if (!productName || !productPrice) return;

    setProduct({
      name: productName,
      price: parseFloat(productPrice),
      stock: 0
    });

    setProductName("");
    setProductPrice("");
  };

  const increaseStock = () => {
    setProduct({
      ...product,
      stock: product.stock + 1
    });
  };

  const decreaseStock = () => {
    if (product.stock > 0) {
      setProduct({
        ...product,
        stock: product.stock - 1
      });
    }
  };

  return (
    <div className="stock-manager-container">
      <h2>Stock Management</h2>
      <div className="stock-manager-content">
        {!product.name ? (
          <div className="product-setup">
            <h3>Set Up Product</h3>
            <div className="form-group">
              <label>Product Name:</label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter product name"
              />
            </div>
            <div className="form-group">
              <label>Price ($):</label>
              <input
                type="number"
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
                placeholder="Enter price"
                step="0.01"
                min="0"
              />
            </div>
            <button className="btn btn-primary" onClick={setupProduct}>
              Create Product
            </button>
          </div>
        ) : (
          <div className="product-card">
            <h3>{product.name}</h3>
            <p>Price: ${product.price.toFixed(2)}</p>
            <p>Stock: {product.stock}</p>
            <p className={product.stock === 0 ? "out-of-stock" : "in-stock"}>
              {product.stock === 0 ? "Out of Stock" : "In Stock"}
            </p>
            <div className="stock-buttons">
              <button className="btn btn-success" onClick={increaseStock}>
                Add Stock
              </button>
              <button
                className="btn btn-primary"
                onClick={decreaseStock}
                disabled={product.stock === 0}
              >
                Sell Item
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Number List Component
function NumberList() {
  const [numbers, setNumbers] = useState([]); // Empty array instead of default numbers
  const [newNumber, setNewNumber] = useState("");

  const addNumber = () => {
    if (newNumber && !isNaN(newNumber)) {
      setNumbers([...numbers, parseInt(newNumber)]);
      setNewNumber("");
    }
  };

  const removeNumber = (index) => {
    const newNumbers = [...numbers];
    newNumbers.splice(index, 1);
    setNumbers(newNumbers);
  };

  return (
    <div className="number-list-container">
      <h2>Number List Manager</h2>
      <div className="number-list-content">
        <div className="number-input">
          <input
            type="number"
            value={newNumber}
            onChange={(e) => setNewNumber(e.target.value)}
            placeholder="Enter a number"
          />
          <button className="btn btn-primary" onClick={addNumber}>
            Add Number
          </button>
        </div>

        <div className="numbers-display">
          <h3>Numbers List:</h3>
          {numbers.length === 0 ? (
            <p>No numbers added yet. Add some numbers using the form above.</p>
          ) : (
            <ul>
              {numbers.map((number, index) => (
                <li key={index}>
                  {number}
                  <button
                    className="btn btn-delete"
                    onClick={() => removeNumber(index)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3><i className="fas fa-building"></i> Company</h3>
          <ul>
            <li><a href="#about"><i className="fas fa-user"></i> About Us</a></li>
            <li><a href="#careers"><i className="fas fa-briefcase"></i> Careers</a></li>
            <li><a href="#press"><i className="fas fa-newspaper"></i> Press</a></li>
            <li><a href="#blog"><i className="fas fa-blog"></i> Blog</a></li>
            <li><a href="#contact"><i className="fas fa-envelope"></i> Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3><i className="fas fa-box"></i> Products</h3>
          <ul>
            <li><a href="#web-app"><i className="fas fa-globe"></i> Web App</a></li>
            <li><a href="#mobile-app"><i className="fas fa-mobile-alt"></i> Mobile App</a></li>
            <li><a href="#api"><i className="fas fa-code"></i> API</a></li>
            <li><a href="#pricing"><i className="fas fa-tag"></i> Pricing</a></li>
            <li><a href="#docs"><i className="fas fa-book"></i> Documentation</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3><i className="fas fa-headset"></i> Support</h3>
          <ul>
            <li><a href="#help"><i className="fas fa-question-circle"></i> Help Center</a></li>
            <li><a href="#community"><i className="fas fa-users"></i> Community</a></li>
            <li><a href="#status"><i className="fas fa-signal"></i> Status</a></li>
            <li><a href="#faqs"><i className="fas fa-comments"></i> FAQs</a></li>
            <li><a href="#tutorials"><i className="fas fa-graduation-cap"></i> Tutorials</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3><i className="fas fa-gavel"></i> Legal</h3>
          <ul>
            <li><a href="#terms"><i className="fas fa-file-contract"></i> Terms of Service</a></li>
            <li><a href="#privacy"><i className="fas fa-shield-alt"></i> Privacy Policy</a></li>
            <li><a href="#cookies"><i className="fas fa-cookie"></i> Cookie Policy</a></li>
            <li><a href="#gdpr"><i className="fas fa-lock"></i> GDPR</a></li>
            <li><a href="#security"><i className="fas fa-user-shield"></i> Security</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Your Company. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;