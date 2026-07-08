import React from "react";
import ListElement from "./ListElement";

export default function Navbar({ setPage }) {
  const ListElements = ["Home", "Projects", "Services", "About"];

  return (
    <div className="container">
      <header className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3 my-4 my-md-5 px-4 gap-3 NavbarContainer">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setPage("Home");
          }}
          className="d-flex align-items-center link-body-emphasis text-decoration-none"
        >
          <span className="fs-4">
            <h3 className="White mb-0 text-center text-md-start">
              <span className="WhiteBtn me-2">🪼</span> JellyFishrs Software
            </h3>
          </span>
        </a>

        <ul className="nav nav-pills d-flex flex-wrap justify-content-center align-items-center mb-0 gap-2 gap-md-0">
          {ListElements.map((el) => (
            <ListElement
              key={el}
              name={el}
              class="nav-item"
              setPage={setPage}
            />
          ))}

          <ListElement
            key="Contact"
            name="Contact"
            class="nav-item WhiteBtnms-md-2 WhiteBtn"
            setPage={setPage}
          />
        </ul>
      </header>
    </div>
  );
}
