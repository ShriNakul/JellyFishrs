import React from "react";

export default function Contact() {
  return (
    <div className=" text-secondary px-4 py-5 text-center">
      <div>
        <h1 className="display-2 fw-bold text-white pb-3">Contact</h1>
        <div className="col-lg-6 mx-auto">
          <p className="JustWhite display-5 fw-bold text-white pb-3">
            Wheter it is making a website,
            <br />
            an app, or even making a game,
            <br />
            we can provide great services to you.
          </p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <a
              href="https://mail.google.com/mail/u/0/?fs=1&to=shrinram2013@gmail.com&su=Inquiry+about+services&body=Hi,+I%27m+interested+in+talking+about+a+website+I+need+...&tf=cm"
              target="_blank"
              rel="noopener noreferrer"
              className="btn WhiteBtn White btn-lg px-4 me-sm-3"
            >
              Contact our web + app dev
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shrinram2013@gmail.com&su=Inquiry%20about%20services&body=Hi%2C%20I%27m%20interested%20in%20talking%20about%20your%20game%20services..."
              target="_blank"
              rel="noopener noreferrer"
              className="btn WhiteBtn White btn-lg px-4"
            >
              Contact game dev
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
