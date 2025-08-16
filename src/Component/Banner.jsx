import React from "react";

const Banner = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div
              id="headerCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div class="text-center">
                <h6>Web Development</h6>
                <h2>
                  Build <em>high-converting</em> websites with
                  <span class="text-primary">SEO optimization</span>
                </h2>
                <p>
                  We design and develop responsive, user-friendly websites that
                  rank higher on search engines and convert visitors into
                  customers.
                </p>

                <div class="d-flex justify-content-center gap-3 mt-4">
                  <a
                    href="#contact"
                    class="btn btn-primary rounded-pill px-4 py-2"
                  >
                    Request a Quote
                  </a>
                  <a
                    href="tel:+919876543213"
                    class="btn btn-outline-primary rounded-pill px-4 py-2"
                  >
                    <i class="fa fa-phone"></i> +91-9876543213
                  </a>
                </div>
              </div>

              <button
                class="carousel-control-prev"
                type="button"
                data-bs-target="#headerCarousel"
                data-bs-slide="prev"
              >
                <span
                  class="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span class="visually-hidden">Previous</span>
              </button>
              <button
                class="carousel-control-next"
                type="button"
                data-bs-target="#headerCarousel"
                data-bs-slide="next"
              >
                <span
                  class="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span class="visually-hidden">Next</span>
              </button>

              <div class="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#headerCarousel"
                  data-bs-slide-to="0"
                  class="active"
                ></button>
                <button
                  type="button"
                  data-bs-target="#headerCarousel"
                  data-bs-slide-to="1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#headerCarousel"
                  data-bs-slide-to="2"
                ></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;
