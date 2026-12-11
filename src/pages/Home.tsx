import React, { useState, useRef, useEffect, lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import Header from '../components/Header';
import PanesFlotantes from '../components/PanesFlotantes';
import './Home.css';

const MasaMadre3D = lazy(() => import('../components/MasaMadre3D'));

// Importar videos
const videoMasa = '/videos/comohacerMasa.mp4';

const Home: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState<Set<number>>(new Set());
  const [paso10SoundEnabled, setPaso10SoundEnabled] = useState(false);
  const [masa3dVisible, setMasa3dVisible] = useState(false);
  const masa3dRef = useRef<HTMLDivElement>(null);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const videoWrapper1Ref = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<number | null>(null);
  const progressIntervalRef = useRef<number | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  const togglePlay = () => {
    const video = video1Ref.current;

    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
      setShowPlayButton(false);

      // Iniciar el seguimiento del progreso
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }

      progressIntervalRef.current = window.setInterval(() => {
        setCurrentTime(video.currentTime);
      }, 1000);

    } else {
      video.pause();
      setIsPlaying(false);
      setShowPlayButton(true);

      // Limpiar el intervalo cuando se pausa
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }
  };

  const handleVideoClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    togglePlay();
  };

  const handleVideoEnd = () => {
    setIsPlaying(false);
    setShowPlayButton(true);
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
  };

  const toggleFullscreen = () => {
    const videoWrapper = videoWrapper1Ref.current;
    if (!videoWrapper) return;

    if (!document.fullscreenElement) {
      videoWrapper.requestFullscreen().catch(err => {
        console.error(`Error al intentar entrar en pantalla completa: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    setCurrentTime(video.currentTime);
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.target as HTMLVideoElement;
    setDuration(video.duration);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = video1Ref.current;
    const progressBar = e.currentTarget;
    if (!video || !progressBar) return;

    const rect = progressBar.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  };

  // Limpiar intervalos al desmontar el componente
  useEffect(() => {
    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // IntersectionObserver para animar pasos al bajar
  useEffect(() => {
    // Fallback: si el navegador no soporta IntersectionObserver, mostrar todo
    if (!('IntersectionObserver' in window)) {
      setVisibleSteps(new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const stepIndex = parseInt(entry.target.getAttribute('data-step') || '0');
          setVisibleSteps(prev => {
            const next = new Set(prev);
            if (entry.isIntersecting) {
              next.add(stepIndex);
            } else {
              next.delete(stepIndex); // Se resetea al salir → se re-anima al volver
            }
            return next;
          });
        });
      },
      { threshold: 0.2 }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Cargar el frasco 3D solo cuando la sección se acerca al viewport
  useEffect(() => {
    const el = masa3dRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setMasa3dVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMasa3dVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleVideoWrapperHover = () => {
    if (isPlaying) {
      setShowPlayButton(true);

      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }

      hoverTimeoutRef.current = setTimeout(() => {
        if (isPlaying) {
          setShowPlayButton(false);
        }
      }, 2000);
    }
  };
  // Función para formatear el tiempo en minutos:segundos
  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className="home">
      <Navbar />
      <Header />
      <PanesFlotantes cantidad={14} top="0" variante="figuras" />

      {/* Aquí se pueden agregar más secciones de la página home */}
      <section className="home-content">
        <div className="container">
          <div className="masa-madre-section">
            <div className="masa-madre-content">
              <div className="title-with-icon">
                <div className="section-title-container">
                  <h2 className="section-title-line1">¿Qué es la</h2>
                  <h2 className="section-title-line2">masa madre?</h2>
                </div>
              </div>

              <p className="masa-madre-description">
                La masa madre es un fermento compuesto por harina y agua que no contiene ningún tipo de 
                levadura añadida sino que es la propia harina, en la que hay contenidas un sinfín de levaduras 
                y bacterias, la que provoca la fermentación de la masa de manera espontánea.
              </p>
            </div>

            <div className="masa-madre-imagen">
              <img src="/image/masaMadre.jpeg" alt="Masa Madre" className="masa-madre-img-home" />
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Cómo hacer masa madre */}
      <section className="como-hacer-section">
        <div className="como-hacer-content">
          {/* Título y descripción a la izquierda */}
          <div className="description-wrapper">
            <div className="title-container">
              <h2 className="como-hacer-title-line1">¿Cómo hacer</h2>
              <h2 className="como-hacer-title-line2">masa madre?</h2>
            </div>
            
            <div className="description-container">
              <p className="como-hacer-detalle">
                La masa madre es un fermento natural compuesto por harina y agua que no contiene ningún tipo de levadura añadida. 
                Es un ser vivo que necesita cuidados y atención, pero que te recompensará con un pan con un sabor y textura inigualables.
              </p>
            </div>
          </div>

          {/* Video a la derecha */}
          <div className="video-container">
            <div 
              ref={videoWrapper1Ref}
              className={`video-wrapper ${isPlaying ? 'playing' : ''} ${isFullscreen ? 'fullscreen' : ''}`}
              onClick={togglePlay}
              onMouseEnter={handleVideoWrapperHover}
              onMouseLeave={() => isPlaying && setShowPlayButton(false)}
            >
              <video
                ref={video1Ref}
                className="video-player"
                preload="metadata"
                onClick={handleVideoClick}
                onEnded={handleVideoEnd}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
              >
                <source src={videoMasa} type="video/mp4" />
                Tu navegador no soporta el elemento de video.
              </video>
              <div className="video-controls">
                <div className="progress-bar" onClick={handleProgressBarClick}>
                  <div
                    className="progress"
                    style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                  ></div>
                </div>
                <div className="time-display">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
                <div className="control-buttons">
                  <div
                    className={`play-pause-btn ${isPlaying && showPlayButton ? 'visible' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                  >
                    <div className="play-icon">
                      {isPlaying ? '❚❚' : '▶'}
                    </div>
                  </div>
                  <button
                    className="fullscreen-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFullscreen();
                    }}
                    aria-label="Pantalla completa"
                  >
                    ⛶
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección: Pan con masa madre */}
      <section className="pan-masa-madre-section">
        <div className="container">
          <div className="pan-masa-madre-content">
            {/* Frasco 3D interactivo: fermentación en vivo */}
            <section className="masa-3d-section">
              <div className="masa-3d-canvas" ref={masa3dRef}>
                {masa3dVisible && (
                  <Suspense fallback={<div className="masa-3d-loading">Cargando...</div>}>
                    <MasaMadre3D />
                  </Suspense>
                )}
              </div>
              <div className="masa-3d-content">
                <div className="pan-masa-madre-title-container">
                  <h2 className="pan-masa-madre-title-line1">Pan con</h2>
                  <h2 className="pan-masa-madre-title-line2">masa madre</h2>
                </div>
                <p className="masa-3d-subtitle">Observa la fermentación en vivo.</p>
                <p className="masa-madre-description">
                  La masa madre es una mezcla viva de harina y agua que fermenta de forma natural, sin levaduras comerciales. 
                  Aunque toma unos días activarla, solo requiere un poco de paciencia y cuidado diario para transformar 
                  tus recetas en panes artesanales con sabor y textura únicos.
                </p>
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Sección: Pasos paso a paso */}
      <section className="pasos-section">
        <div className="container">
          {[
            { step: 1, text: "Verifica que tu masa madre esté activa. Debe haber duplicado su tamaño y tener burbujas en la superficie.", video: "/videos/paso1.mp4" },
            { step: 2, text: "Mezcla la harina con el agua y la masa madre activa hasta formar una masa homogénea.", video: "/videos/paso2.mp4" },
            { step: 3, text: "Deja reposar la masa 30 minutos para que la harina se hidrate y el gluten se desarrolle naturalmente.", video: "/videos/paso3.mp4" },
            { step: 4, text: "Añade la sal y trabaja la masa hasta que quede más fuerte, elástica y suave al tacto.", video: "/videos/paso4.mp4" },
            { step: 5, text: "Deja fermentar la masa hasta que aumente de volumen, esté aireada y presente burbujas.", video: "/videos/paso5.mp4" },
            { step: 6, text: "Dale forma a la masa según el tipo de pan que desees preparar (hogaza, baguette, etc.).", video: "/videos/paso6.mp4" },
            { step: 7, text: "Realiza un segundo descanso para que la masa recupere tensión y se estabilice.", video: "/videos/paso7.mp4" },
            { step: 8, text: "Haz cortes o incisiones en la superficie para permitir que el pan se expanda al hornear.", video: "/videos/paso8.mp4" },
            { step: 9, text: "Hornea a temperatura alta para obtener una corteza crujiente y dorada.", video: "/videos/paso9.mp4" },
            { step: 10, title: "RESULTADO", text: "Así se ve el impacto de la masa madre en 600 panaderías populares fortalecidas en toda Colombia, integrando el saber tradicional con una cadena de valor sostenible.", video: "/videos/SENA-SOACHA.mp4" },
          ].map((item, index) => (
            <div
              key={item.step}
              ref={(el) => { stepRefs.current[index] = el }}
              data-step={item.step}
              className={`paso-fila ${visibleSteps.has(item.step) ? 'visible' : ''}`}
            >
              <div className="paso-texto">
                <h3 className="paso-numero">{item.title || `PASO ${item.step}`}</h3>
                <p className="paso-descripcion">{item.text}</p>
              </div>
              <div className="paso-flecha">
                <img src="/image/flecha-pasos.png" alt="Flecha" className="flecha-img" />
              </div>
              <div className="paso-video">
                <video
                  className="paso-video-player"
                  autoPlay
                  muted={item.step !== 10 || !paso10SoundEnabled}
                  loop
                  playsInline
                  onClick={(e) => {
                    if (item.step === 10) {
                      setPaso10SoundEnabled(true);
                      const video = e.currentTarget;
                      video.muted = false;
                      video.play();
                    }
                  }}
                >
                  <source src={item.video} type="video/mp4" />
                </video>
              </div>
            </div>
          ))}
        </div>
      </section>

      <a
        className="blog-aviso"
        href="https://senasoachacide.blogspot.com/p/blog-page_98.html"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="blog-aviso-icono">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z" />
            <path d="M15 9a4 4 0 0 1 0 6" />
            <path d="M18 6a8 8 0 0 1 0 12" />
          </svg>
        </span>
        <span className="blog-aviso-texto">Conoce más sobre CDIEC</span>
        <span className="blog-aviso-boton">Visitar blog ↗</span>
      </a>
    </div>
  );
};

export default Home;
