import React from 'react'

const ServiceSection1 = () => {
    const portfolioItems = [
  {
    icon: "🛒",
    title: "ShopNest",
    description: "Vibrant e-commerce platform with AR product preview",
    bg: "bg-light",
    style: { background: "linear-gradient(135deg, #ffe2e2, #fff)" }
  },
  {
    icon: "💖",
    title: "MediCare+",
    description: "Health tracking with AI diagnostics and telemedicine",
    style: { background: "linear-gradient(135deg, #e2fff5, #fff)" }
  },
  {
    icon: "🎓",
    title: "EduVerse",
    description: "Interactive learning platform with VR classrooms",
    style: { background: "linear-gradient(135deg, #fff5d1, #fff)" }
  },
  {
    icon: "🏠",
    title: "SmartNest",
    description: "IoT home automation with voice control",
    style: { background: "linear-gradient(135deg, #f3e2ff, #fff)" }
  },
  {
    icon: "📈",
    title: "FinTrack Pro",
    description: "AI-powered personal finance dashboard",
    style: { background: "linear-gradient(135deg, #e2f1ff, #fff)" }
  },
  {
    icon: "✈️",
    title: "TravelEase",
    description: "Augmented reality travel planning app",
    style: { background: "linear-gradient(135deg, #ffe2f0, #fff)" }
  }
];

  return (
    <>
     <section className="py-5" style={{ backgroundColor: "#f7f9fc" }}>
      <div className="container text-center">
        <h2 className="fw-bold">
          <span className="text-danger">Our</span>{" "}
          <span className="text-warning">Creative</span> Portfolio
        </h2>
        <p className="text-muted mb-5">
          Explore our colorful collection of digital masterpieces
        </p>

        <div className="row g-4">
          {portfolioItems.map((item, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div
                className="p-4 h-100 rounded-4 shadow-sm text-start"
                style={{ ...item.style, border: "none" }}
              >
                <div className="fs-1 mb-3">{item.icon}</div>
                <h5 className="fw-bold">{item.title}</h5>
                <p className="text-muted mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default ServiceSection1