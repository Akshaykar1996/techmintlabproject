import React from 'react'

const Pritflior = () => {
  return (
    <>
    
      
      <section className="text-center py-5">
        <div className="container">
          <h1 className="fw-bold gradient-text">
            Choose The Perfect <span className="text-primary">Solution</span> For Your{" "}
            <span className="text-danger">Digital</span> Transformation
          </h1>
          <p className="text-muted fw-semibold mt-3">OUR PACKAGES</p>
        </div>
      </section>

      
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
    
            <div className="col-lg-4 col-md-6">
              <div className="card shadow-sm h-100 text-center p-4">
                <h5 className="fw-bold">Basic Development</h5>
                <p className="text-danger text-decoration-line-through">₹5,000</p>
                <h2 className="fw-bold text-danger">Landing Page</h2>
                <ul className="list-unstyled mt-3">
                  <li>Responsive Website Design</li>
                  <li>Up to 20 Custom Pages</li>
                  <li>Basic SEO Optimization</li>
                </ul>
              </div>
            </div>

        
            <div className="col-lg-4 col-md-6">
              <div className="card shadow-sm h-100 text-center p-4">
                <h5 className="fw-bold">Mobile App Package</h5>
                <p className="text-danger text-decoration-line-through">₹25,000</p>
                <h2 className="fw-bold text-danger">Android/iOS App</h2>
                <ul className="list-unstyled mt-3">
                  <li>Cross-Platform Development</li>
                  <li>UI/UX Design</li>
                  <li>Backend API Integration</li>
                </ul>
              </div>
            </div>

            
            <div className="col-lg-4 col-md-6">
              <div className="card shadow-sm h-100 text-center p-4">
                <h5 className="fw-bold">Enterprise Solution</h5>
                <p className="text-danger text-decoration-line-through">₹50,000</p>
                <h2 className="fw-bold text-danger">Custom CRM/ERP</h2>
                <ul className="list-unstyled mt-3">
                  <li>Custom Business Software</li>
                  <li>Multi-user Dashboard</li>
                  <li>Database Integration</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Pritflior