function Services() {
  const cardsData = [
    {
      id: 1,
      title: "Fast websites and apps",
      image: "./Web.png",
    },
    {
      id: 3,
      title: "Fun web games",
      location: "California",
      image: "./Knuckles.png",
    },
    {
      id: 4,
      title: "Fiery Roblox games",
      image: "./RedPot.png",
    },
    {
      id: 5,
      title: "Great Godot games",
      image: "",
    },
  ];

  return (
    <div>
      <div className="container px-4 py-5">
        <h1 className="pb-2 border-bottom JustWhite">Services</h1>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 align-items-stretch g-4 py-5">
          {cardsData.map((card) => (
            <div className="col" key={card.id}>
              <div
                className="card card-cover h-100 overflow-hidden text-bg-dark rounded-4 shadow-lg"
                style={{ backgroundImage: `url(${card.image})` }}
              >
                <div className="d-flex flex-column h-100 p-5 pb-3 text-white text-shadow-1">
                  <h5 className="pt-5 mt-5 mb-4 lh-1 fw-bold Shadow">
                    {card.title}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
