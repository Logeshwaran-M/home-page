import React from "react";
import image from './../public/laptop.jpg'

function Services() {
  return (
    <div className="container py-5">
      {/* Section Title */}
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">Our Services</h2>
        <p className="text-muted">
          Explore our range of professional services crafted to empower your
          workforce and drive business success.
        </p>
      </div>

      {/* Service Cards */}
      <div className="row g-4">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img
              src={image}
              className="card-img-top"
              alt="Staffing Services"
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold text-primary">
                Staffing Services
              </h5>
              <p className="card-text text-muted">
                Premium quality staffing solutions, carefully handpicked to meet
                your exact requirements. Known for its efficiency and
                reliability in workforce management.
              </p>
              <button className="btn btn-primary rounded-pill">
                SEND ENQUIRY
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img
              src={image}
              className="card-img-top"
              alt="Recruitment Services"
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold text-primary">
                Recruitment Services
              </h5>
              <p className="card-text text-muted">
                High-grade recruitment services sourced from the best talent
                pools. Features a robust track and quality monitoring system to
                ensure optimal placement success.
              </p>
              <button className="btn btn-primary rounded-pill">
                SEND ENQUIRY
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img
              src={image}
              className="card-img-top"
              alt="Leadership Hiring"
            />
            <div className="card-body text-center">
              <h5 className="card-title fw-bold text-primary">
                Leadership Hiring
              </h5>
              <p className="card-text text-muted">
                Premium leadership talent from top-tier companies. Known for
                exceptional quality and high success rate. A powerful solution
                for executive positions.
              </p>
              <button className="btn btn-primary rounded-pill">
                SEND ENQUIRY
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Centered View All Button */}
      <div className="text-center mt-4">
        <button className="btn btn-danger px-4">View All</button>
      </div>
    </div>
  );
}

export default Services;
