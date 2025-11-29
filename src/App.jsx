import { useRef, useState, useEffect } from "react";
import "./App.css";
import videoPrincipal from "./assets/video-principal.mp4";
import videoFondo from "./assets/video-fondo.mp4";
import musica from "./assets/musica.mp3";

function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // --------------------
  //   PÁRRAFOS
  // --------------------
  const parrafos = [
  "",
  "Geraldin, hoy tu cumpleaños ilumina cada rincón, como si el día mismo quisiera recordarte lo especial que eres. Tienes una forma única de llenar de vida cualquier momento.",
  "Siempre he admirado tu fuerza silenciosa, esa que no presume pero que aparece cuando más la necesitas. Tu luz nunca pasa desapercibida, porque nace desde adentro.",
  "Tus sueños están más cerca de lo que imaginas, y cada paso que das demuestra que tienes todo para alcanzarlos. Tu corazón y tu talento son una combinación poderosa.",
  "Si un día te invade la duda, recuerda esto: yo creo en ti. Creo en tu capacidad de transformar lo cotidiano en algo hermoso, en tu forma de avanzar incluso cuando el camino no es fácil.",
  "Deseo que este nuevo año te acerque a todo eso que anhelas, que tus metas florezcan una a una ante tus ojos, y que nunca olvides que estás hecha para brillar.",
  "Tu forma de ver la vida inspira, Geraldin. Tienes esa mezcla de ternura y valentía que convierte incluso los días simples en algo especial.",
  "Cada meta que logras habla de quién eres: disciplinada, constante, y con un corazón que no se rinde. Tu esencia te impulsa siempre hacia algo más grande.",
  "El mundo se ilumina un poco más cuando crees en ti, porque cuando lo haces, todo a tu alrededor cobra color. Eres de esas personas que contagian esperanza sin darse cuenta.",
  "Ojalá nunca dejes de soñar en grande, Geraldin. Naciste con la esencia de alguien destinada a cosas hermosas, y el universo siempre abre caminos para quienes se atreven.",
  "Que este nuevo año te regale paz, amor y nuevas oportunidades. Te mereces cada alegría que llegue y cada logro que conquistes. Hoy y siempre, Geraldin, mereces todo lo bueno de la vida.",
  "!FELIZ DIA, CUIDATE¡",
  ""
];


  const [index, setIndex] = useState(0);
  const [typedText, setTypedText] = useState("");

  const isFirst = index === 0;
  const isLast = index === parrafos.length - 1;
  const mostrarTexto = index > 0 && index < parrafos.length - 1;

  // ---- EFECTO MÁQUINA DE ESCRIBIR ----
  useEffect(() => {
    if (!mostrarTexto) {
      setTypedText("");
      return;
    }

    const textoCompleto = parrafos[index];
    setTypedText("");
    let i = 0;

    const interval = setInterval(() => {
      setTypedText(textoCompleto.slice(0, i + 1));
      i++;

      // detener exactamente al final
      if (i >= textoCompleto.length) {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [index]);


  const next = () => !isLast && setIndex(index + 1);
  const prev = () => !isFirst && setIndex(index - 1);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="contenedor">

      {/* Música */}
      <audio ref={audioRef} src={musica} loop />

      {/* Video de fondo */}
      <video className="video-fondo" src={videoFondo} autoPlay loop muted playsInline />

      {/* Card */}
      <div className="card-video">
        <video
          className="video-principal"
          src={videoPrincipal}
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Texto con efecto máquina */}
        <div className={`texto-parrafo ${mostrarTexto ? "visible" : "oculto"}`}>
          {typedText}
        </div>
      </div>

      {/* Flechas */}
      <button
        className={`flecha flecha-izq ${isFirst ? "desactivada" : ""}`}
        onClick={prev}
        disabled={isFirst}
      >
        ←
      </button>

      <button
        className={`flecha flecha-der ${isLast ? "desactivada" : ""}`}
        onClick={next}
        disabled={isLast}
      >
        →
      </button>

      {/* Botón música */}
      <button className="btn-musica" onClick={toggleMusic}>
        {isPlaying ? "🔊" : "🔇"}
      </button>

    </div>
  );
}

export default App;
