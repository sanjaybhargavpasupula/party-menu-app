import { Component } from "react";
import { Link } from "react-router-dom";
import menuData from "../../data/menuData";
import MenuItem from "../menuitem/menuitem";
import "./saved-recipes.css";

class SavedRecipes extends Component {
  state = {
    savedItems: this.getSavedItems(),
  };

  getSavedItems() {
    const savedIds = JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];
    return menuData.filter((each) => savedIds.includes(each.id));
  }

  getDetailedView = (id) => {
    const { history } = this.props;
    history.push(`/menu/${id}`);
  };

  removeItem = (id, event) => {
    event.stopPropagation();
    let savedList = JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];
    savedList = savedList.filter((each) => each !== id);
    localStorage.setItem("party_menu_saved_recipes", JSON.stringify(savedList));
    this.setState({ savedItems: this.getSavedItems() });
  };

  render() {
    const { history } = this.props;
    const { savedItems } = this.state;

    return (
      <div className="saved-container">
        <div className="saved-top-bar">
          <button className="back-button" onClick={() => history.replace("/")}>
            ← Back to Menu
          </button>
        </div>

        <h1>Saved Recipes</h1>
        <p className="saved-count-subtitle">{savedItems.length} saved recipe</p>

        {savedItems.length === 0 ? (
          <p className="no-saved">
            No saved recipes yet. <Link to="/">Browse the menu</Link>
          </p>
        ) : (
          <ul className="menu-list">
            {savedItems.map((each) => (
              <li key={each.id} className="saved-item-wrapper">
                <MenuItem data={each} onClick={() => this.getDetailedView(each.id)} />
                <button className="remove-button" onClick={(event) => this.removeItem(each.id, event)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default SavedRecipes;