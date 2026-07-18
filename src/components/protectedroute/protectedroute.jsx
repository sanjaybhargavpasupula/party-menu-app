import { Route, Redirect } from "react-router-dom";
import { Component } from "react";
import AuthContext from "../../context/AuthContext";

class ProtectedRoute extends Component {
  static contextType = AuthContext;

  render() {
    const { isAuthenticated } = this.context;

    if (!isAuthenticated) {
      return <Redirect to="/signin" />;
    }

    return <Route {...this.props} />;
  }
}

export default ProtectedRoute;