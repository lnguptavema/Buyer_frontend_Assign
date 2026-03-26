import  { Component } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import UserDashboard from "./Userpages/UserDashboard.jsx";
import DetailsUser from "./Userpages/DetailsUser.jsx";
import "./App.css";

class App extends Component {
  render() {
    return (
      <Router>
        <Switch>
          <Route exact path="/" component={UserDashboard} />
          <Route path="/user/:id" component={DetailsUser} />
          <Route render={() => <div className="not-found"><h1>404</h1><p>Page not found</p></div>} />
        </Switch>
      </Router>
    );
  }
}

export default App;
