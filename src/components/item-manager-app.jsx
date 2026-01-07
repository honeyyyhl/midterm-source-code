import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // Additional states for form inputs
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  // Category icon mapping
  const getCategoryIcon = (categoryName) => {
    switch(categoryName) {
      case 'Stationary':
        return stationaryLogo;
      case 'Kitchenware':
        return kitchenwareLogo;
      case 'Appliance':
        return applianceLogo;
      default:
        return null;
    }
  };

  // Validate and add item
  const handleAddItem = () => {
    const name = itemName.current.value.trim();
    
    // Validation: Name must not be empty
    if (!name) {
      setErrorMsg("Item name must not be empty");
      return;
    }

    // Validation: Item name must not be duplicated (case insensitive)
    const isDuplicate = items.some(
      item => item.name.toLowerCase() === name.toLowerCase()
    );
    if (isDuplicate) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    // Validation: Category must be selected
    if (!category) {
      setErrorMsg("Please select a category");
      return;
    }

    // Validation: Price must not be less than 0
    const priceValue = parseFloat(price);
    if (isNaN(priceValue) || priceValue < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    // All validations passed - add the item
    const newItem = {
      id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1,
      name: name,
      category: category,
      price: priceValue
    };

    setItems([...items, newItem]);
    
    // Clear form
    itemName.current.value = "";
    setCategory("");
    setPrice("");
    setErrorMsg("");
  };

  // Delete item
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Display all existing items */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td style={{ textAlign: 'center' }}>
                  <img 
                    src={getCategoryIcon(item.category)} 
                    alt={item.category}
                    style={{ width: '24px', height: '24px' }}
                  />
                </td>
                <td>{item.price.toFixed(2)}</td>
                <td>
                  <img 
                    src={deleteLogo} 
                    alt="Delete"
                    onClick={() => handleDelete(item.id)}
                    style={{ cursor: 'pointer', width: '20px', height: '20px' }}
                  />
                </td>
              </tr>
            ))}
            
            {/* Form row as the LAST row */}
            <tr>
              <td></td>
              <td>
                <input 
                  type="text"
                  ref={itemName}
                  placeholder="Item name"
                />
              </td>
              <td>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input 
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0"
                  step="0.01"
                  min="0"
                />
              </td>
              <td>
                <button onClick={handleAddItem}>
                  Add Item
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message">
         {errorMsg && <span style={{ color: 'red' }}>{errorMsg}</span>}
      </div>
    </>
  );
}

export default ItemManager