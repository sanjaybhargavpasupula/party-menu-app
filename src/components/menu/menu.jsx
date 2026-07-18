import { Component } from "react";
import { getMenuItemById } from "../../data/menuData";
import "./menu.css";

class MenuDetailedView extends Component {
  state = { isSaved: false };

  componentDidMount() {
    this.checkIfSaved();
  }

  checkIfSaved = () => {
    const { match } = this.props;
    const savedList = JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];
    this.setState({ isSaved: savedList.includes(Number(match.params.id)) });
  };

  toggleSaveRecipe = () => {
    const { match } = this.props;
    const itemId = Number(match.params.id);
    let savedList = JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

    if (savedList.includes(itemId)) {
      savedList = savedList.filter((each) => each !== itemId);
    } else {
      savedList.push(itemId);
    }

    localStorage.setItem("party_menu_saved_recipes", JSON.stringify(savedList));
    this.setState((prev) => ({ isSaved: !prev.isSaved }));
  };

  render() {
    const { match, history } = this.props;
    const item = getMenuItemById(match.params.id);
    const { isSaved } = this.state;

    if (!item) {
      return <div>Item not found</div>;
    }

    const { name, image, category, isVeg, fullDescription, ingredients, servings } = item;

    return (
      <div className="detail-container">
        <div className="detail-top-bar">
          <button className="back-button" onClick={() => history.goBack()}>
            ← Back to Menu
          </button>
          <div className="detail-top-bar-right">
            <button className="saved-recipes-button" onClick={() => history.replace("/saved-recipes")}>
              Saved Recipes
            </button>
            <button
              className={isSaved ? "save-button-saved" : "save-button-unsaved"}
              onClick={this.toggleSaveRecipe}
            >
              {isSaved ? "✓ Saved" : "Save Recipe"}
            </button>
          </div>
        </div>

        <div className="detail-top-section">
          <div className="detail-image-container">
            <img src={image} alt={name} className="detail-image" />
          </div>
          <div className="detail-info">
            <div className="badge-row">
              <span className="detail-category-badge">{category}</span>
              <span className={isVeg ? "detail-veg-badge" : "detail-nonveg-badge"}>
                {isVeg ? "Veg" : "Non-Veg"}
              </span>
            </div>
            <h1>{name}</h1>
            <p className="detail-servings">{servings}</p>
            <p className="full-description">{fullDescription}</p>
          </div>
        </div>

        <div className="ingredients-card">
          <h2>Ingredients</h2>
          <ul className="ingredients-list">
            {ingredients.map((each, index) => (
              <li key={index} className="ingredient-row">
                <span className="ingredient-name">{each.name}</span>
                <span className="ingredient-quantity">{each.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default MenuDetailedView;