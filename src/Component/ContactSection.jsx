import React from 'react'

const ContactSection = () => {
  return (
    <>
     <section className="py-5" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <h2
          className="fw-bold text-center mb-5"
          style={{
            fontSize: "2rem",
            background: "linear-gradient(90deg, #ff005c, #0096ff)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Get In Touch With Our <span style={{ color: "#0096ff" }}>Tech</span> Experts For Your{" "}
          <span style={{ color: "#ff005c" }}>Next Project</span>
        </h2>

        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-6">
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              }}
            >
              <iframe
                title="TechMint Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3485.62841372903!2d76.9896319!3d29.6856926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390df0c59405b9d1%3A0xa0e9df4ab3d4df5b!2sKarnal%2C%20Haryana!5e0!3m2!1sen!2sin!4v1692265150000!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div
              className="p-4"
              style={{
                background: "linear-gradient(135deg, #ffe4e4, #e6f0ff)",
                borderRadius: "15px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control border-0 border-bottom" placeholder="Your Name" />
                </div>
                <div className="mb-3">
                  <input type="text" className="form-control border-0 border-bottom" placeholder="Company Name" />
                </div>
                <div className="mb-4">
                  <input type="email" className="form-control border-0 border-bottom" placeholder="Your Email" />
                </div>
                <button type="submit" className="btn text-white w-100 py-2" style={{ backgroundColor: "#ff6b6b" }}>
                  Send Project Requirements
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="row text-center mt-5 g-4">
          <div className="col-md-4">
            <p className="mb-1 text-danger fw-bold">
              📞 +91-7027944324 <br /> +91-8579194258 (Sales)
            </p>
          </div>
          <div className="col-md-4">
            <p className="mb-1 text-danger fw-bold">📧 support@techmintlab.com</p>
          </div>
          <div className="col-md-4">
            <p className="mb-1 text-danger fw-bold">📧 sales@techmintlab.com</p>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default ContactSection