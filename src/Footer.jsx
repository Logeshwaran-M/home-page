export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5">
      <div className="container">
        <div className="row">
          {/* Logo + About */}
          <div className="col-md-3 mb-4">
            <h4 className="fw-bold">RECRUIT WORLD</h4>
            <p className="small">
              We are the leading human resources consulting firm dedicated to
              providing comprehensive Recruit World solutions for businesses in India.
            </p>
            <div className="d-flex gap-3">
              {/* <FaFacebookF className="cursor-pointer" />
              <FaTwitter className="cursor-pointer" />
              <FaLinkedinIn className="cursor-pointer" />
              <FaInstagram className="cursor-pointer" />
              <FaYoutube className="cursor-pointer" /> */}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-semibold">Quick Links</h5>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-light text-decoration-none">About us</a></li>
              <li><a href="#" className="text-light text-decoration-none">Our services</a></li>
              <li><a href="#" className="text-light text-decoration-none">Our Clients</a></li>
              <li><a href="#" className="text-light text-decoration-none">Internship</a></li>
              <li><a href="#" className="text-light text-decoration-none">Job</a></li>
              <li><a href="#" className="text-light text-decoration-none">Industries</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-semibold">Company</h5>
            <ul className="list-unstyled small">
              <li><a href="#" className="text-light text-decoration-none">Our Team</a></li>
              <li><a href="#" className="text-light text-decoration-none">Why Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">Testimonial</a></li>
              <li><a href="#" className="text-light text-decoration-none">Franchise</a></li>
              <li><a href="#" className="text-light text-decoration-none">Company Profile</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-md-2 mb-4">
            <h5 className="fw-semibold">Services</h5>
            <ul className="list-unstyled small">
              <li>Staffing Services</li>
              <li>Recruitment Services</li>
              <li>Leadership Hiring</li>
              <li>Manpower Services</li>
              <li>IT Recruitment Services</li>
            </ul>
            <button className="btn btn-sm btn-danger mt-2">View More</button>
          </div>

          {/* Industries */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-semibold">Industries</h5>
            <ul className="list-unstyled small">
              <li>Retail</li>
              <li>Real Estate</li>
              <li>Pharmaceuticals</li>
              <li>FMCG</li>
              <li>Electric Vehicles (EV)</li>
            </ul>
            <button className="btn btn-sm btn-danger mt-2">View More</button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-top border-secondary text-center py-3 mt-4 small d-flex flex-column flex-md-row justify-content-between">
          <p className="mb-2 mb-md-0">
            © Copyright 2023 Recruit World, All Rights Reserved.
          </p>
          <div>
            <a href="#" className="text-light text-decoration-none me-3">Privacy policy</a>
            <a href="#" className="text-light text-decoration-none">Terms of service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
