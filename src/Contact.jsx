import React from "react";

function ContactForm() {
  return (
    <div className="container-fluid py-5" style={{ backgroundColor: "#0a2472" }}>
      <div className="container">
        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-white">
            Let's <span className="text-danger">Reach</span> with Us
          </h2>
        </div>

        {/* Form */}
        <form className="row g-3 justify-content-center">
          {/* Name */}
          <div className="col-md-5">
            <input
              type="text"
              className="form-control border-0 border-bottom border-danger rounded-0"
              placeholder="Your Name"
              required
            />
          </div>

          {/* Mobile */}
          <div className="col-md-5">
            <input
              type="tel"
              className="form-control border-0 border-bottom border-danger rounded-0"
              placeholder="Mobile No"
              required
            />
          </div>

          {/* Email */}
          <div className="col-md-5">
            <input
              type="email"
              className="form-control border-0 border-bottom border-danger rounded-0"
              placeholder="Your Email Address"
              required
            />
          </div>

          {/* Company */}
          <div className="col-md-5">
            <input
              type="text"
              className="form-control border-0 border-bottom border-danger rounded-0"
              placeholder="Your Company"
            />
          </div>

          {/* Message */}
          <div className="col-md-10">
            <textarea
              className="form-control border-0 border-bottom border-danger rounded-0"
              rows="3"
              placeholder="How can we help you?"
              required
            ></textarea>
          </div>

          {/* Button */}
          <div className="col-12 text-center mt-3">
            <button
              type="submit"
              className="btn btn-danger px-4 py-2 rounded-pill"
            >
              SEND MESSAGE
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
