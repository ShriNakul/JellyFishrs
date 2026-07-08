import React from "react";
function AboutUs() {
  return (
    <div className="container col-xxl-8 px-4 Home">
      <div className="row flex-lg-row-reverse align-items-center justify-content-center g-5 py-5 text-center text-lg-start">
        <div className="col-10 col-sm-8 col-lg-6 d-flex flex-column align-items-center">
          <img
            src="./About.jpg"
            alt="Two men standing confidently"
            className="img-fluid d-block mx-auto"
            style={{
              maxWidth: "100%",
              width: "25rem",
              height: "auto",
              boxShadow: "0 2px 8px 0 rgba(63,69,81,0.16)",
              marginTop: "1.6em",
              marginBottom: "0.9em",
              borderRadius: "8px",
            }}
          />
        </div>
        <div className="col-lg-6 d-flex flex-column align-items-center align-items-lg-start">
          <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
            About Us
          </h1>
          <h3 className="lead my-4 my-lg-5">
            A small team of coders located in Ontario Canada.
          </h3>
        </div>
      </div>
    </div>
  );
}
export default AboutUs;
