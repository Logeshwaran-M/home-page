import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Services from "./Service";
import ContactForm from "./Contact";
import Footer from "./Footer";
import AboutSection from "./About";
import image from './../public/laptop.jpg'

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          {/* Logo */}
          <a className="navbar-brand fw-bold text-primary" href="#">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/9/91/Recruitment.png"
              alt="logo"
              width="40"
              className="me-2"
            />
            RECRUIT WORLD
          </a>

          {/* Toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Menu */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fw-semibold">
              <li className="nav-item mx-2">
                <a className="nav-link active text-danger" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  About
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Our Services
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Free job post
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Our Clients
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Internship
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Jobs
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Industries
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Blogs
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container py-5">
        <div className="row align-items-center">
          {/* Left Text */}
          <div className="col-md-6">
            <h5 className="text-primary fw-bold">
              Recruit World Consultancy Services
            </h5>
            <h1 className="fw-bold text-dark display-5">
              We are <span className="text-danger">Carear Cunsultend</span>
            </h1>
            <p className="text-muted mt-3">
              Recruit World Consultancy Services is a trusted recruitment and
              staffing partner helping businesses find top talent and
              individuals find meaningful careers. With a focus on quality,
              speed, and transparency, we connect the right people with the
              right opportunities across industries.
            </p>
            <button className="btn btn-danger rounded-pill px-4 py-2 mt-3">
              MORE ABOUT
            </button>
          </div>

          {/* Right Image */}
          <div className="col-md-6 text-center">
            <img
              src={image}
              alt="business meeting"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
      <Services/>
      <AboutSection/>
      <ContactForm/>
      <Footer/>
    </div>
  );
}

export default App;
