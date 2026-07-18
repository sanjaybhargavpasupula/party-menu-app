import { Component, createContext } from "react";

const AuthContext = createContext();

export class AuthProvider extends Component {
  isAuthenticated = () => {
    return localStorage.getItem("party_menu_token") !== null;
  };

  login = (token, user) => {
    localStorage.setItem("party_menu_token", token);
    localStorage.setItem("party_menu_user", JSON.stringify(user));
  };

  logout = () => {
    localStorage.removeItem("party_menu_token");
    localStorage.removeItem("party_menu_user");
  };

  render() {
    return (
      <AuthContext.Provider
        value={{
          isAuthenticated: this.isAuthenticated(),
          login: this.login,
          logout: this.logout,
        }}
      >
        {this.props.children}
      </AuthContext.Provider>
    );
  }
}

export default AuthContext;