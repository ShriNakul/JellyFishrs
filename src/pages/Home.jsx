import React from "react";

export default function Home({ setPage }) {
  return (
    <div className="container col-xxl-8 px-4 Home">
      {/* Added 'justify-content-center' to ensure stacked elements align perfectly on mobile */}
      <div className="row flex-lg-row-reverse align-items-center justify-content-center g-5 py-5 text-center text-lg-start">
        {/* Wrap video component inside flex centering wrappers for mobile layout */}
        <div className="col-10 col-sm-8 col-lg-6 d-flex flex-column align-items-center">
          <HomeVideo />
        </div>

        {/* Adjusted margins and alignment triggers for layout uniformity */}
        <div className="col-lg-6 d-flex flex-column align-items-center align-items-lg-start">
          <h1 className="display-5 fw-bold text-body-emphasis lh-1 mb-3">
            Experts at programming
          </h1>
          <h3 className="lead my-4 my-lg-5">
            Top quality Apps, Websites, and Games
          </h3>
          <div className="d-grid gap-2 d-sm-flex justify-content-center justify-content-lg-start w-100">
            <button
              type="button"
              className="btn btn-lg px-4 WhiteBtn White mx-auto mx-lg-0"
              onClick={() => setPage?.("Contact")}
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeVideo() {
  return (
    /* Changed width behavior to stretch appropriately but stay confined to layout columns */
    <div className="w-100">
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 0,
          paddingTop: "100.0000%",
          paddingBottom: 0,
          boxShadow: "0 2px 8px 0 rgba(63,69,81,0.16)",
          marginTop: "1.6em",
          marginBottom: "0.9em",
          overflow: "hidden",
          borderRadius: "8px",
          willChange: "transform",
        }}
      >
        <iframe
          loading="lazy"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
            border: "none",
            padding: 0,
            margin: 0,
          }}
          src="https://www.canva.com/design/DAHNOvfbSgk/1TlvdajTl07-BKsl_yfKoA/watch?embed&autoplay=1&loop=1"
          allowFullScreen
          allow="autoplay; fullscreen"
          title="Video Showcase"
        ></iframe>
      </div>
    </div>
  );
}
