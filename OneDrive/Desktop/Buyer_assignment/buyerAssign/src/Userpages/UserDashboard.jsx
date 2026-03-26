import React, { Component } from "react";
import SearchBar from "../components/SearchTab";
import UserTable from "../components/UserTab";
import "../Userpages/UserDashboard.css";

class UserDashboard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [],
      isLoading: true,
      error: null,
      search: "",
      sortKey: "name",
      sortDir: "asc",
    };
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => this.setState({ users: data, isLoading: false }))
      .catch((err) => this.setState({ error: err.message, isLoading: false }));
  }

  handleSearchChange = (value) => {
    this.setState({ search: value });
  };

  handleSort = (key) => {
    const { sortKey, sortDir } = this.state;
    if (sortKey === key) {
      this.setState({ sortDir: sortDir === "asc" ? "desc" : "asc" });
    } else {
      this.setState({ sortKey: key, sortDir: "asc" });
    }
  };

  getFilteredUsers = () => {
    const { users, search, sortKey, sortDir } = this.state;
    if (!users) return [];
    const q = search.toLowerCase();
    const filtered = users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q),
    );
    return filtered.sort((a, b) => {
      const valA = sortKey === "name" ? a.name : a.company.name;
      const valB = sortKey === "name" ? b.name : b.company.name;
      return sortDir === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });
  };

  render() {
    const { search, isLoading, error } = this.state;
    const filteredUsers = this.getFilteredUsers();

    return (
      <div className="users-dashboard-page">
        <header className="dashboard-hero">
          <div className="hero-orbs" />
          <div className="dashboard-hero-content">
            <h1 className="dashboard-title">User Directory</h1>
            <p className="dashboard-subtitle">
              Browse, and explore your team's contact information in one place.
            </p>
          </div>
        </header>

        <main className="dashboard-main">
          <div className="dashboard-card">
            <SearchBar value={search} onChange={this.handleSearchChange} />

            {isLoading && (
              <div className="loading-container">
                <div className="spinner" />
              </div>
            )}

            {error && (
              <div className="error-container">
                Failed to load users. Please try again.
              </div>
            )}

            {!isLoading && !error && (
              <UserTable
                users={filteredUsers}
                sortKey={this.state.sortKey}
                sortDir={this.state.sortDir}
                onSort={this.handleSort}
              />
            )}
          </div>
        </main>
      </div>
    );
  }
}

export default UserDashboard;
