import React from "react";

const ServiceSection = () => {
  const services = [
    {
      title: "Digital Transformation",
      description:
        "End-to-end modernization of your business processes and systems",
      icon: "🚀",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "Comprehensive testing services to ensure bug-free, high-performance software",
      icon: "📊",
    },
    {
      title: "Maintenance & Support",
      description:
        "24/7 technical support and regular updates for your digital products",
      icon: "🌐",
    },
    {
      title: "Mobile App Development",
      description:
        "Native and cross-platform apps built with Flutter, React Native, Swift",
      icon: "📦",
    },
    {
      title: "Cloud Solutions",
      description: "Secure and scalable cloud infrastructure services",
      icon: "☁️",
    },
    {
      title: "UI/UX Design",
      description: "Modern, user-friendly design for web and mobile apps",
      icon: "🎨",
    },
    {
      title: "Digital Transformation",
      description:
        "End-to-end modernization of your business processes and systems",
      icon: "🚀",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "Comprehensive testing services to ensure bug-free, high-performance software",
      icon: "📊",
    },
    {
      title: "Maintenance & Support",
      description:
        "24/7 technical support and regular updates for your digital products",
      icon: "🌐",
    },
    {
      title: "Digital Transformation",
      description:
        "End-to-end modernization of your business processes and systems",
      icon: "🚀",
    },
    {
      title: "Quality Assurance & Testing",
      description:
        "Comprehensive testing services to ensure bug-free, high-performance software",
      icon: "📊",
    },
    {
      title: "Maintenance & Support",
      description:
        "24/7 technical support and regular updates for your digital products",
      icon: "🌐",
    },
  ];

  const chunkedServices = [];
  for (let i = 0; i < services.length; i += 4) {
    chunkedServices.push(services.slice(i, i + 4));
  }

  return (
    <section className="py-5 bg-white">
      <div className="container text-center">
        <h1 className="fw-bold mb-3">
          <span className="text-danger">We</span>{" "}
          <span className="text-primary">Deliver</span>
          <span className="text-success"> Premium IT </span>
          <span className="text-info">Solutions With</span>
        </h1>
        <h2 className="text-danger fw-bold mb-4">Cutting-Edge Technology</h2>
        <h2 className="text-danger fw-bold mb-4">Our Expertise</h2>

        <div
          id="serviceCarousel"
          className="carousel slide position-relative"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {chunkedServices.map((slide, index) => (
              <div
                className={`carousel-item ${index === 0 ? "active" : ""}`}
                key={index}
              >
                <div className="row g-4">
                  {slide.map((service, idx) => (
                    <div className="col-12 col-md-6 col-lg-3" key={idx}>
                      <div className="card shadow border h-100 text-center p-4">
                        <div className="fs-1 mb-4">{service.icon}</div><br/>
                        <h5 className="fw-bold mb-3 lh-lg">{service.title}</h5><br/>
                        <p className="text-muted lh-lg">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Left Control */}
          <button
            className="carousel-control-prev position-absolute top-50 translate-middle-y start-0"
            type="button"
            data-bs-target="#serviceCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon bg-dark rounded-circle p-3"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>

          {/* Right Control */}
          <button
            className="carousel-control-next position-absolute top-50 translate-middle-y end-0"
            type="button"
            data-bs-target="#serviceCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon bg-dark rounded-circle p-3"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
