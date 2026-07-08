import React from "react";
import Card from "../components/Card/Card";
import CardList from "../components/Card/CardList.json";

export default function Projects() {
  return (
    <div>
      <div className="px-4 py-5 my-5 text-center">
        <h1 className="display-5 fw-bold text-body-emphasis JustWhite">
          We are all about fast <br />
          functional software
        </h1>
        <div className="col-12 col-xl-10 mx-auto">
          <p className="lead mb-4 JustWhite">
            Check out our portfolios to see our projects
          </p>
          <div className="row row-cols-1 row-cols-md-2 g-4 justify-content-center">
            {CardList.map((project) => (
              <Card key={project.name} {...project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
