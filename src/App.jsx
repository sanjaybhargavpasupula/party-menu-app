import { BrowserRouter, Route, Switch } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import Signin from "./components/signin/signin";
import Home from "./components/home/home";
import MenuDetailedView from "./components/menu/menu";
import SavedRecipes from "./components/saved-recipes/saved-recipes";
import NotFound from "./components/notfound/notfound";
import ProtectedRoute from "./components/protectedroute/protectedroute";

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Switch>
          <Route exact path="/signin" component={Signin} />
          <ProtectedRoute exact path="/" component={Home} />
          <Route path="/menu/:id" component={MenuDetailedView} />
          <Route path="/saved-recipes" component={SavedRecipes} />
          <Route component={NotFound} />
        </Switch>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;