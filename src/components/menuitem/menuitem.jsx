import { Component } from "react";
import "./menuitem.css";

class MenuItem extends Component {
  render() {
    const { data, onClick } = this.props;
    const { name, image, category, isVeg, description, servings } = data;

    return (
      <li className="menu-item-card" onClick={onClick}>
        <div className="image-container">
          <img src={image} alt={name} className="menu-item-image" />
          <span className={isVeg ? "veg-badge" : "nonveg-badge"}>
            {isVeg ? "VEG" : "NON-VEG"}
          </span>
        </div>
        <div className="menu-item-content">
          <p className="category-text">{category.toUpperCase()}</p>
          <h2 className="menu-item-name">{name}</h2>
          <p className="menu-item-description">{description}</p>
          <p className="menu-item-servings">{servings}</p>
        </div>
      </li>
    );
  }
}

export default MenuItem;