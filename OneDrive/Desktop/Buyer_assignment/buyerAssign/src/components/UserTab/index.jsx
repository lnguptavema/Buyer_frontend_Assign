import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronRight } from "lucide-react";
import "./index.css";

class SortIcon extends Component {
  render() {
    const { active, dir } = this.props;
    if (!active) return <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />;
    return dir === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-primary" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-primary" />
    );
  }
}

class UserTable extends Component {
  handleRowClick = (id) => {
    this.props.history.push(`/user/${id}`);
  };

  render() {
    const { users, sortKey, sortDir, onSort } = this.props;

    if (!users || users.length === 0) {
      return <div className="text-center py-16 text-muted-foreground">No users found matching your search.</div>;
    }

    const columns = [
      { key: "name", label: "Name" },
      { key: null, label: "Email" },
      { key: null, label: "Phone" },
      { key: "company", label: "Company" },
      { key: null, label: "" },
    ];

    return (
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {columns.map((col, i) => (
                <th
                  key={i}
                  className={`text-left py-3 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground ${
                    col.key ? "cursor-pointer select-none hover:text-foreground transition-colors" : ""
                  } ${i === 2 || i === 4 ? "hidden md:table-cell" : ""}`}
                  onClick={col.key ? () => onSort(col.key) : undefined}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.label}
                    {col.key && <SortIcon active={sortKey === col.key} dir={sortDir} />}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tableBody">
            {users.map((user) => (
              <tr
                key={user.id}
                onClick={() => this.handleRowClick(user.id)}
                className="border-b border-border/50 last:border-0 cursor-pointer hover:bg-secondary/50 transition-colors group"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="iconUserName h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">@{user.username}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-muted-foreground">{user.email.toLowerCase()}</td>
                <td className="py-4 px-4 text-sm text-muted-foreground hidden md:table-cell">{user.phone}</td>
                <td className="py-4 px-4 text-sm text-foreground">{user.company.name}</td>
                <td className="py-4 px-4 hidden md:table-cell">
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}

export default withRouter(UserTable);