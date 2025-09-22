// src/components/AboutSection.jsx
import React from "react";

export default function AboutSection() {
  return (
    <section className="py-5 bg-light container">
      
        <div className="align-items-center text-center row text-md-start">
          {/* Left Side - Years of Service */}
          <div md={3} className="mb-4 col mb-md-0">
            <div className="border-start border-end border-3 border-danger px-3">
              <h2 className="text-primary fw-bold">6+</h2>
              <p className="mb-0">Years of<br />Trusted Services</p>
            </div>
          </div>

          {/* Middle - Since 2018 */}
          <div md={4} className="mb-4 col mb-md-0">
            <h6 className="text-danger fw-bold">SINCE 2018</h6>
            <p>
              Empowering businesses with expert manpower and Recruit World
              solutions
            </p>
          </div>

          {/* Right - Company Info */}
          <div md={5} className="col">
            <p>
              Recruit World Consultancy Services, established in 2018, is a
              trusted name in human resources and staffing solutions. We connect
              businesses with skilled professionals across industries. With a
              focus on quality and long-term partnerships, we strive to deliver
              the right talent that drives business success and organizational
              growth.
            </p>
            <a href="#" className="text-danger fw-semibold text-decoration-underline">
              ABOUT COMPANY
            </a>
          </div>
        </div>
    </section>
  );
}
