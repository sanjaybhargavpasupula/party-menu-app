import { Component } from "react";
import { filterMenuItems } from "../../data/menuData";
import MenuItem from "../menuitem/menuitem";
import "./home.css";

const categoryList = [
  { categoryName: "All", categoryId: "all" },
  { categoryName: "Starter", categoryId: "starter" },
  { categoryName: "Main", categoryId: "main" },
  { categoryName: "Sides", categoryId: "sides" },
  { categoryName: "Desert", categoryId: "desert" },
];

const dietList = [
  { dietId: "all", dietName: "All", value: null },
  { dietId: "veg", dietName: "Veg", value: true },
  { dietId: "nonveg", dietName: "Non-Veg", value: false },
];

class Menu extends Component {
  state = {
    activeCategoryId: "all",
    activeDietId: "all",
    searchInput: "",    
    appliedSearch: "",   
  };

  getLogout = () => {
    localStorage.removeItem("party_menu_token");
    localStorage.removeItem("party_menu_user");
    const { history } = this.props;
    history.replace("/signin");
  };

  getSavedRecipes = () => {
    const { history } = this.props;
    history.replace("/saved-recipes");
  };

  getActiveCategory = (id) => {
    this.setState({ activeCategoryId: id });
  };

  getActiveDietId = (id) => {
    this.setState({ activeDietId: id });
  };

  onChangeSearch = (event) => {
    this.setState({ searchInput: event.target.value });
  };

  onClickSearch = () => {
    this.setState((prevState) => ({ appliedSearch: prevState.searchInput }));
  };

  getDetailedView = (id) => {
    const { history } = this.props;
    history.push(`/menu/${id}`);
  };

  getSavedCount = () => {
    const saved = JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];
    return saved.length;
  };

  render() {
    const user = JSON.parse(localStorage.getItem("party_menu_user"));
    const { activeCategoryId, activeDietId, searchInput } = this.state;
    const savedCount = this.getSavedCount();

    const displayedMenuList = filterMenuItems({
      category: activeCategoryId,
      diet: activeDietId,
      name: this.state.appliedSearch,
    });

    return (
      <div className="menu-container">
        <div className="header">
          <div>
            <h1>Party Menu</h1>
            <p>Welcome, {user?.name}</p>
          </div>
          <div className="header-buttons">
            <button className="saved-recipes-button" onClick={this.getSavedRecipes}>
              Saved Recipes <span className="count-badge">{savedCount}</span>
            </button>
            <button onClick={this.getLogout}>Logout</button>
          </div>
        </div>

        <div className="filter-panel">
          <div className="filter-section">
            <h2>CATEGORY</h2>
            <ul className="filter-list">
              {categoryList.map((each) => (
                <li
                  key={each.categoryId}
                  className={activeCategoryId === each.categoryId ? "active-category" : "category-item"}
                  onClick={() => this.getActiveCategory(each.categoryId)}
                >
                  {each.categoryName}
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-section">
            <h2>DIET</h2>
            <ul className="filter-list">
              {dietList.map((each) => (
                <li
                  key={each.dietId}
                  className={activeDietId === each.dietId ? "active-diet" : "diet-item"}
                  onClick={() => this.getActiveDietId(each.dietId)}
                >
                  {each.dietName}
                </li>
              ))}
            </ul>
          </div>

          <div className="search-box">
            <input
              type="search"
              placeholder="Search by name (e.g. chicken)"
              value={searchInput}
              onChange={this.onChangeSearch}
            />
            <button type="button" onClick={this.onClickSearch}>
              Search
            </button>
          </div>
        </div>

        <p className="items-found">{displayedMenuList.length} items found</p>

        <div>
          {displayedMenuList.length === 0 ? (
            <p className="no-results">No dishes found. Try different filters.</p>
          ) : (
            <ul className="menu-list">
              {displayedMenuList.map((each) => (
                <MenuItem
                  key={each.id}
                  data={each}
                  onClick={() => this.getDetailedView(each.id)}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }
}

export default Menu;