
import cafe from "../assets/cafe.png";
import carioca from "../assets/carioca.png";
import guarana from "../assets/guarana.png";
import aguaDeCoco from "../assets/aguadecoco.png";

function Galeria() {
  return (
    <section id="galeria">
      <h2>Galeria</h2>

      <div className="galeria-produtos">
        <div className="galeria-card">
          <img src={cafe} alt="Regata Café" />
          <h3>Café</h3>
          <p>
            Regata leve e versátil, inspirada nos tons
            quentes e acolhedores do café brasileiro.
          </p>
        </div>

        <div className="galeria-card">
          <img src={carioca} alt="Blusa Carioca" />
          <h3>Carioca</h3>
          <p>
            Blusa descontraída, inspirada no estilo
            leve e vibrante do litoral carioca.
          </p>
        </div>

        <div className="galeria-card">
          <img src={guarana} alt="Saia Guaraná" />
          <h3>Guaraná</h3>
          <p>
            Saia confortável, inspirada nas cores e
            na energia da natureza brasileira.
          </p>
        </div>

        <div className="galeria-card">
          <img src={aguaDeCoco} alt="Blusa Água de Coco" />
          <h3>Água de Coco</h3>
          <p>
            Blusa delicada e leve, inspirada na brisa
            e na tranquilidade do litoral brasileiro.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Galeria;
