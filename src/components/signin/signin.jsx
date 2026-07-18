import { Component } from "react";
import { LuUtensilsCrossed } from "react-icons/lu";
import "./signin.css";

class Signin extends Component {
  state = {
    email: "",
    password: "",
    isLoading: false,
    displayMsg: "",
  };

  onChangeEmail = (event) => {
    this.setState({
      email: event.target.value,
      displayMsg: "",
    });
  };

  onChangePassword = (event) => {
    this.setState({
      password: event.target.value,
      displayMsg: "",
    });
  };

 componentDidMount() {
  const token = localStorage.getItem("party_menu_token");
  if (token) {
    const { history } = this.props;
    history.replace("/");
  }
}

getMenuData = (token, user) => {
  localStorage.setItem("party_menu_token", token);
  localStorage.setItem("party_menu_user", JSON.stringify(user));

  const { history } = this.props;
  history.replace("/");
};

  getData = async (event) => {
    event.preventDefault();

    const { email, password } = this.state;

    if (email.trim() === "" || password.trim() === "") {
      this.setState({
        displayMsg: "Email and password are required",
      });
      return;
    }

    this.setState({
      isLoading: true,
      displayMsg: "",
    });

    const url = "https://serverless-api-teal.vercel.app/api/auth/signin";

    const details = {
      email,
      password,
    };

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(details),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();

      if (response.ok && data.success) {
        this.getMenuData(data.data.token, data.data.user);
      } else {
        this.setState({
          displayMsg: data.message,
        });
      }
    } catch (error) {
      this.setState({
        displayMsg: "Something went wrong. Please try again.",
      });
    }

    this.setState({
      isLoading: false,
    });
  };

  render() {
    const { email, password, isLoading, displayMsg } = this.state;

    return (
      <div className="signin-bg">
        <div className="signin-card">
          <div className="logo-container">
            <LuUtensilsCrossed className="logo-icon" />
          </div>

          <h1 className="title">Party Menu</h1>

          <p className="subtitle">Sign in to explore our delicious menu</p>

          {displayMsg && <div className="error-box">{displayMsg}</div>}

          <form onSubmit={this.getData}>
            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={this.onChangeEmail}
                placeholder="admin@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={this.onChangePassword}
                placeholder="Enter your password"
              />
            </div>

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default Signin;
