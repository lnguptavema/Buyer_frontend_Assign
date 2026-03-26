import  { Component } from "react";
import { withRouter } from "react-router-dom";
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  Building2,
  Briefcase,
  Quote,
  ArrowLeft,
} from "lucide-react";
import "../Userpages/DetailsUser.css";

class InfoCard extends Component {
  render() {
    const { icon: Icon, label, value } = this.props;
    return (
      <div className="info-card">
        <div className="info-icon-wrap">
          <Icon className="icon" />
        </div>
        <div className="info-text">
          <p className="info-label">{label}</p>
          <p className="info-value">{value}</p>
        </div>
      </div>
    );
  }
}

class DetailsUser extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      isLoading: true,
      error: null,
    };
  }

  componentDidMount() {
    const { id } = this.props.match.params;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => this.setState({ user: data, isLoading: false }))
      .catch((err) => this.setState({ error: err.message, isLoading: false }));
  }

  handleGoBack = () => {
    this.props.history.push("/");
  };

  render() {
    const { user, isLoading, error } = this.state;

    if (isLoading) {
      return (
        <div className="detail-loading">
          <div className="spinner" />
        </div>
      );
    }

    if (error || !user) {
      return (
        <div className="detail-error-page">
          <p className="detail-error-text">User not found</p>
          <button
            variant="outline"
            onClick={this.handleGoBack}
            className="back-btn"
          >
            Go Back
          </button>
        </div>
      );
    }

    return (
      <div className="detail-page">
        <header className="detail-hero">
          <div className="detail-orb" />
          <div className="detail-hero-content">
            <button
              variant="ghost"
              onClick={this.handleGoBack}
              className="back-link"
            >
              <ArrowLeft className="back-icon" /> Back to Directory
            </button>

            <div className="detail-hero-profile">
              <div className="detail-avatar">{user.name.charAt(0)}</div>
              <div>
                <h1 className="detail-name">{user.name}</h1>
                <p className="detail-username">@{user.username}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="detail-main">
          <div className="detail-card">
            <h2 className="section-title">Contact Information</h2>
            <div className="info-grid">
              <InfoCard
                icon={Mail}
                label="Email"
                value={user.email.toLowerCase()}
              />
              <InfoCard icon={Phone} label="Phone" value={user.phone} />
              <InfoCard icon={Globe} label="Website" value={user.website} />
              <InfoCard
                icon={MapPin}
                label="Address"
                value={`${user.address.suite}, ${user.address.street}, ${user.address.city} ${user.address.zipcode}`}
              />
            </div>

            <h2 className="section-title">Company</h2>
            <div className="info-grid">
              <InfoCard
                icon={Building2}
                label="Company Name"
                value={user.company.name}
              />
              <InfoCard
                icon={Briefcase}
                label="Business"
                value={user.company.bs}
              />
            </div>

            <div className="catchphrase-card">
              <Quote className="quote-icon" />
              <div>
                <p className="info-label">Catchphrase</p>
                <p className="catchphrase-text">"{user.company.catchPhrase}"</p>
              </div>
            </div>

            <div className="coordinates">
              📍 Coordinates: {user.address.geo.lat}, {user.address.geo.lng}
            </div>
          </div>
        </main>
      </div>
    );
  }
}

export default withRouter(DetailsUser);
