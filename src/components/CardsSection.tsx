const CardsSection = () => {
  const cards = [
    { title: 'Bolsos', description: 'Elige un bolso que hable por ti.' },
    { title: 'Cinturones', description: 'Últimas unidades. Hoy vuelan.' },
    { title: 'Collares', description: 'Porque ella merece algo más que flores.' },
  ];

  return (
    <div className="container py-5">
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {cards.map((card, index) => (
          <div className="col" key={index}>
            <div className="card bg-purple-light text-white h-100 text-center">
              <div className="card-body">
                <img
                  src="https://img.freepik.com/vector-premium/imagen-plana-varios-accesorios-moda-incluido-sombrero-bolso-gafas-sol-joyas-papeleria-dispuestos-sobre-fondo-beige_1057087-30080.jpg"
                  alt={card.title}
                  className="mb-3 rounded-circle mx-auto d-block"
                  style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                />
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text">{card.description}</p>
                <a href="#" className="btn btn-light">Read More</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardsSection;
