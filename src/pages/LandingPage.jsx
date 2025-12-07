import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Scale,
  FileText,
  MessageSquare,
  Shield,
  Clock,
  Users,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const LandingPage = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const features = [
    {
      icon: <Scale className="w-12 h-12 text-primary" />,
      title: "Case Management",
      description:
        "Efficiently manage all your legal cases in one centralized platform with real-time updates and tracking.",
    },
    {
      icon: <FileText className="w-12 h-12 text-primary" />,
      title: "Document Management",
      description:
        "Store, organize, and access legal documents securely with AI-powered search and summarization.",
    },
    {
      icon: <MessageSquare className="w-12 h-12 text-primary" />,
      title: "Real-time Communication",
      description:
        "Connect with lawyers and clients instantly through our integrated chat system with AI assistance.",
    },
    {
      icon: <Shield className="w-12 h-12 text-primary" />,
      title: "Secure & Confidential",
      description:
        "Bank-level encryption ensures your sensitive legal data remains protected at all times.",
    },
    {
      icon: <Clock className="w-12 h-12 text-primary" />,
      title: "AI-Powered Insights",
      description:
        "Leverage artificial intelligence for case predictions, document analysis, and legal research.",
    },
    {
      icon: <Users className="w-12 h-12 text-primary" />,
      title: "Collaboration Tools",
      description:
        "Work seamlessly with your legal team through shared workspaces and collaborative features.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Corporate Lawyer",
      image:
        "https://ui-avatars.com/api/?name=Sarah+Johnson&background=6366f1&color=fff&size=100",
      text: "This platform has revolutionized how I manage my cases. The AI features save me hours every week!",
    },
    {
      name: "Michael Chen",
      role: "Small Business Owner",
      image:
        "https://ui-avatars.com/api/?name=Michael+Chen&background=6366f1&color=fff&size=100",
      text: "Finding the right lawyer and managing my case has never been easier. Highly recommended!",
    },
    {
      name: "Emily Rodriguez",
      role: "Legal Consultant",
      image:
        "https://ui-avatars.com/api/?name=Emily+Rodriguez&background=6366f1&color=fff&size=100",
      text: "The document management and AI summarization features are game-changers for legal professionals.",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold text-primary" to="/">
            <Scale className="d-inline me-2" size={24} />
            LegalHub
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#features">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#how-it-works">
                  How It Works
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#testimonials">
                  Testimonials
                </a>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          minHeight: "600px",
          position: "relative",
          overflow: "hidden",
        }}
        className="d-flex align-items-center text-white"
      >
        <div className="container-fluid position-relative z-1">
          <div className="row">
            <div className="col-lg-6 d-flex flex-column justify-content-center" style={{ minHeight: "500px" }}>
              <h1 className="display-4 fw-bold mb-3">Legal Case Management Made Simple</h1>
              <p className="lead mb-4">
                Connect with top legal professionals, manage your cases efficiently, and streamline
                your legal workflow with our AI-powered platform.
              </p>
              <div className="d-flex gap-3">
                <Link to="/signup" className="btn btn-light btn-lg fw-bold">
                  Get Started
                </Link>
                <button className="btn btn-outline-light btn-lg fw-bold">
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="col-lg-6">
              <svg className="w-100" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="80" fill="rgba(255,255,255,0.1)" />
                <circle cx="100" cy="100" r="60" fill="rgba(255,255,255,0.2)" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="h1 fw-bold mb-3">Powerful Features for Everyone</h2>
            <p className="lead text-muted">Everything you need to manage legal matters efficiently</p>
          </div>

          <div className="row g-4">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card border-0 h-100 shadow-sm hover-shadow" style={{ transition: "all 0.3s ease" }}>
                  <div className="card-body text-center">
                    <div className="mb-3 d-flex justify-content-center">
                      {feature.icon}
                    </div>
                    <h5 className="card-title fw-bold mb-3">{feature.title}</h5>
                    <p className="card-text text-muted">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="h1 fw-bold mb-3">How It Works</h2>
            <p className="lead text-muted">Get started in three simple steps</p>
          </div>

          <div className="row g-4">
            {[
              { num: "1", title: "Create Account", desc: "Sign up and verify your email in minutes" },
              { num: "2", title: "Complete Profile", desc: "Add your details and preferences" },
              { num: "3", title: "Start Collaborating", desc: "Connect with lawyers or clients and manage cases" },
            ].map((step, index) => (
              <div key={index} className="col-md-4">
                <div className="text-center">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "80px",
                      height: "80px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      color: "white",
                      fontSize: "32px",
                      fontWeight: "bold",
                    }}
                  >
                    {step.num}
                  </div>
                  <h5 className="fw-bold mb-2">{step.title}</h5>
                  <p className="text-muted">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="h1 fw-bold mb-3">What Our Users Say</h2>
            <p className="lead text-muted">Trusted by legal professionals worldwide</p>
          </div>

          <div className="row g-4">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="rounded-circle me-3"
                        width="50"
                        height="50"
                      />
                      <div>
                        <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                        <small className="text-muted">{testimonial.role}</small>
                      </div>
                    </div>
                    <p className="card-text text-muted">"{testimonial.text}"</p>
                    <div className="text-warning">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="bi bi-star-fill"></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        }}
        className="py-5 text-white text-center"
      >
        <div className="container">
          <h2 className="h1 fw-bold mb-4">Ready to Transform Your Legal Practice?</h2>
          <p className="lead mb-4">Join thousands of legal professionals using LegalHub</p>
          <Link to="/signup" className="btn btn-light btn-lg fw-bold">
            Start Your Free Trial <ArrowRight className="ms-2" size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row g-4 mb-4">
            <div className="col-md-3">
              <h5 className="fw-bold mb-3">LegalHub</h5>
              <p className="text-muted small">Transforming legal case management with AI-powered solutions.</p>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">Product</h6>
              <ul className="list-unstyled small">
                <li><a href="#" className="text-muted text-decoration-none">Features</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Pricing</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Security</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">Company</h6>
              <ul className="list-unstyled small">
                <li><a href="#" className="text-muted text-decoration-none">About</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Blog</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h6 className="fw-bold mb-3">Follow Us</h6>
              <div className="d-flex gap-3">
                <a href="#" className="text-muted"><Facebook size={20} /></a>
                <a href="#" className="text-muted"><Twitter size={20} /></a>
                <a href="#" className="text-muted"><Linkedin size={20} /></a>
                <a href="#" className="text-muted"><Instagram size={20} /></a>
              </div>
            </div>
          </div>
          <hr className="border-secondary" />
          <div className="text-center small text-muted">
            <p>&copy; 2024 LegalHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
