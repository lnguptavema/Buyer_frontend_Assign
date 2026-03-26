import React, { Component } from "react";
import { Search, X } from "lucide-react";
import "./index.css";

class SearchBar extends Component {
  handleChange = (e) => {
    this.props.onChange(e.target.value);
  };

  handleClear = () => {
    this.props.onChange("");
  };

  render() {
    const { value } = this.props;

    return (
      <div className="searchbar-container">
        <Search className="searchbar-icon" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={value}
          onChange={this.handleChange}
          className="searchbar-input"
        />
        {value && (
          <button className="searchbar-clear-btn" onClick={this.handleClear}>
            <X className="searchbar-clear-icon" />
          </button>
        )}
      </div>
    );
  }
}

export default SearchBar;