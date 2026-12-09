import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PanesFlotantes from '../components/PanesFlotantes';
import './Recetas.css';

interface Receta {
  id: number;
  slug: string;
  nombre: string;
  tiempo: string;
  dificultad: string;
  imagenPortada: string;
  ingredientes: Array<{cantidad: string; item: string}>;
  pasos: Array<{texto: string | string[]}>;
  imagen?: string;
  imagenAttribution?: string;
}

const recetasData: Receta[] = [
  {
    id: 1,
    slug: "hogaza-rustica-semiintegral",
    nombre: "HOGAZA RÚSTICA SEMIINTEGRAL",
    tiempo: "24 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/hogaza.jpeg",
    ingredientes: [
      {cantidad: "850 gramos", item: "harina"},
      {cantidad: "150 gramos", item: "harina integral de buena calidad"},
      {cantidad: "200 gramos", item: "masa madre"},
      {cantidad: "700 ml", item: "agua"},
      {cantidad: "20 gramos", item: "sal"}
    ],
    pasos: [
      {
        texto: "Unir todos los ingredientes, menos la sal, y dejar reposar de 20 minutos a una hora para realizar la autólisis."
      },
      {
        texto: [
          "Llevar a la canasta y de ser necesario realizar la costura de la futura base.",
          "Espolvorear con harina. Tapar con una bolsa y dejar leudar.",
          "Se puede leudar a temperatura ambiente (más rápido) o en la nevera (3 a 4 veces más lento).",
          "Se puede también leudar casi completamente a temperatura ambiente y luego las últimas horas en la nevera."
        ]
      }
    ],
    imagen: "/image/hogaza.jpeg",
    imagenAttribution: "https://cookidoo.es/recipes/recipe/es-ES/r430278"
  },
  {
    id: 2,
    slug: "focaccia-tradicional",
    nombre: "FOCACCIA TRADICIONAL",
    tiempo: "4-6 horas",
    dificultad: "Principiante",
    imagenPortada: "/image/foccacia.jpeg",
    ingredientes: [
      {cantidad: "500 gramos", item: "harina"},
      {cantidad: "30/50 ml", item: "aceite de oliva"},
      {cantidad: "380 ml", item: "agua"},
      {cantidad: "15 gramos", item: "sal"}
    ],
    pasos: [
      {
        texto: "Unir el agua, la harina y la masa madre. Reposar por 30/40 minutos en verano y 1 hora y 15 minutos en invierno."
      },
      {
        texto: "Agregar la sal diluida en un poco del agua que reservamos. Comenzar con los plegados, haremos 5 en total."
      },
      {
        texto: "Plegar la masa cada 20 minutos y en los últimos dos plegados agregar el aceite en dos partes para que la masa lo tome de a poco."
      },
      {
        texto: [
          "Fermentar en el Bowl hasta que duplique su tamaño.",
          "Pasar a la mesada y dividir las focaccias intentando no desgasificar, sobre la superficie agregar más aceite y dejar fermentar hasta que vuelvan a duplicar."
        ]
      }
    ],
    imagen: "/image/foccacia.jpeg",
    imagenAttribution: ""
  },
  {
    id: 3,
    slug: "hot-cakes",
    nombre: "HOT CAKES",
    tiempo: "30 minutos",
    dificultad: "Principiante",
    imagenPortada: "/image/hotCakes.jpeg",
    ingredientes: [
      {cantidad: "100 gramos", item: "masa madre"},
      {cantidad: "1 pizca", item: "sal"},
      {cantidad: "1 pizca", item: "pimienta"},
      {cantidad: "50 gramos", item: "queso rallado"},
      {cantidad: "1 cucharadita", item: "bicarbonato"}
    ],
    pasos: [
      {
        texto: "Engrasar una sartén con una grasa termoestable de buena calidad como ghee, grasa de cerdo o vaca, aceite de oliva o de coco."
      },
      {
        texto: "En un cuenco unir la masa madre, una pizca de sal y pimienta, nuestro queso rallado y cuando ya esté todo listo para cocinar, nuestro bicarbonato."
      },
      {
        texto: [
          "Revolver e inmediatamente volcar sobre la sartén, cocinar vuelta y vuelta.",
          "Se puede cambiar el queso por variantes dulces como miel y canela, coco y arándanos, frutas frescas y congeladas, cacao amargo, etc."
        ]
      }
    ],
    imagen: "/image/hotCakes.jpeg",
    imagenAttribution: "https://nataliaquintanilla0.wixsite.com/misitio/post/hot-cakes-de-masa-madre"
  },
  {
    id: 4,
    slug: "molde-de-centeno-queso-y-miel",
    nombre: "MOLDE DE CENTENO, QUESO Y MIEL",
    tiempo: "8-10 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/centeno.jpeg",
    ingredientes: [
      {cantidad: "500 gramos", item: "harina"},
      {cantidad: "200 gramos", item: "masa madre blanca"},
      {cantidad: "310 ml", item: "agua"},
      {cantidad: "10 gramos", item: "sal"},
      {cantidad: "10 gramos", item: "queso azul"},
      {cantidad: "10 gramos", item: "miel"}
    ],
    pasos: [
      {
        texto: "Unir el agua, la harina y la masa madre, realizar una autólisis como siempre."
      },
      {
        texto: "Agregar la sal diluida en un poco del agua de la receta y luego incorporarla con plegados."
      },
      {
        texto: [
          "Hacer de 4 a 6 plegados separados por un reposo de 30 minutos.",
          "Fermentar la masa en el bowl en bloque por 6 horas en invierno y 4 horas en verano, o hasta que crezca por lo menos un 30% y se vea gasificada."
        ]
      },
      {
        texto: "Llevar a la mesada y armar los moldes sin desgasificar, enrollando dos veces en sentido de cruz como se explica en el curso para crear una buena tensión."
      },
      {
        texto: "Leudar a temperatura ambiente o en frío en la nevera hasta que crezca y llevar al horno máximo (230 a 250 grados) por 40 minutos."
      }
    ],
    imagen: "/image/centeno.jpeg",
    imagenAttribution: "Fotografía sacada de"
  },
  {
    id: 5,
    slug: "masa-brioche-dulce",
    nombre: "MASA BRIOCHE DULCE",
    tiempo: "6-8 horas",
    dificultad: "Avanzado",
    imagenPortada: "/image/briocheDulce.jpeg",
    ingredientes: [
      {cantidad: "600 gramos", item: "harina"},
      {cantidad: "40 ml", item: "leche"},
      {cantidad: "1 toque", item: "vainilla"},
      {cantidad: "10 gramos", item: "sal"},
      {cantidad: "100 gramos", item: "masa madre"},
      {cantidad: "50 gramos", item: "miel"},
      {cantidad: "2 yemas", item: "de huevo"},
      {cantidad: "60 gramos", item: "manteca"}
    ],
    pasos: [
      {
        texto: [
          "Unir todos los ingredientes con excepción de la manteca. Amasar por 2 minutos para que se incorporen completamente.",
          "Reposar la masa 20 minutos."
        ]
      },
      {
        texto: "Amasar vigorosamente con máquina (10 minutos en velocidad media) o a mano por 20 minutos. Incorporar la manteca en 3 tandas, amasando hasta integrar cada porción antes de agregar la siguiente."
      },
      {
        texto: [
          "En máquina el amasado con manteca será de 10 minutos más y a mano 20/30 minutos de amasado vigoroso.",
          "Nos damos cuenta que la masa está lista cuando logramos generar una malla de gluten con estructura como enseñamos en el curso."
        ]
      }
    ],
    imagen: "/image/briocheDulce.jpeg",
    imagenAttribution: "https://www.bonviveur.es/recetas/brioche-dulce"
  },
  {
    id: 6,
    slug: "pan-de-papa-criolla",
    nombre: "PAN DE PAPA CRIOLLA",
    tiempo: "14-18 horas",
    dificultad: "Avanzado",
    imagenPortada: "/image/pan-de-papa.jpg",
    ingredientes: [
      {cantidad:"850 gramos", item:"harina de trigo"},
      {cantidad:"500 ml", item:"agua"},
      {cantidad:"300 gramos", item:"masa madre"},
      {cantidad:"150 gramos", item:"puré de papa criolla"},
      {cantidad:"20 gramos", item:"sal"},
      {cantidad:"20 ml", item:"aceite de oliva"},
      {cantidad:"30 gramos", item:"cúrcuma"}
    ],
    pasos: [
      {
        texto:"Mezcla la harina con el puré de papa criolla, la masa madre y 220 g de agua. Déjalo reposar 30-40 minutos."
      },
      {
        texto: 
          "Agrega la sal y el agua restante si la masa lo requiere, incorpora la mantequilla y amasa hasta obtener una textura suave y elástica."
        
      },
      {
        texto: 
          "Realiza 3 tandas de plegados cada 30 minutos. Déjala leudar a temperatura ambiente hasta obtener una textura suave y elástica."
        
      },
      {
        texto:"Dar forma de hogaza. Fermentar en frío (nevera) por 12-16 horas o a temperatura ambiente por 2 horas. Hornear a 220 °C con vapor durante 20 minutos, luego bajar a 200 °C sin vapor por otros 20 minutos."
      }
    ],
    imagen: "/image/pan-de-papa.jpg"
  },  
  {
    id: 7,
    slug: "pan-de-banano-y-cacao",
    nombre: "PAN DE BANANO Y CACAO",
    tiempo: "5-6 horas",
    dificultad: "Principiante",
    imagenPortada: "/image/pan-de-banano.jpg",
    ingredientes: [
      {cantidad: "950 gramos", item: "harina de trigo"},
      {cantidad: "400 gramos", item: "masa madre"},
      {cantidad: "50 gramos", item: "cacao"},
      {cantidad: "300 gramos", item: "chocolate"},
      {cantidad: "300 gramos", item: "banano"},
      {cantidad: "300 ml", item: "agua"},
      {cantidad: "10 gramos", item: "sal"}
      
    ],
    pasos: [
      {texto: "Tamizamos la harina con el cacao, mezclamos con el agua, la masa madre, el puré de banano y el azúcar. Dejamos reposar 30 minutos."}
      ,
      {texto:"Agregamos la sal, amasamos y vamos incorporando los chips de chocolate al final del amasado o durante el primer plegado."}
      ,
      {texto:"Fermentamos en bloque durante 4-5 horas a temperatura ambiente con 3 plegados."}
      ,
      {texto:"En un molde, dejamos fermentar hasta que llene el molde y horneamos a 190 °C durante 35-40 minutos."}
  
    ],
    imagen: "/image/pan-de-banano.jpg"
  },
 {
  id: 8,
  slug: "pan-de-ahuyama",
  nombre: "PAN DE AHUYAMA",
  tiempo: "4-5 horas",
  dificultad: "Intermedio",
  imagenPortada: "/image/pan-de-ahuyama.jpg",
  ingredientes: [
    {cantidad:"1000 gramos", item: "harina de trigo"},
    {cantidad:"400 gramos", item: "ahuyama"},
    {cantidad:"400 gramos", item: "masa madre"},
    {cantidad:"400 ml", item:"agua"},
    {cantidad:"22 gramos", item:"sal"},
    {cantidad:"100 gramos", item:"aceite de oliva"},
    {cantidad:"150 gramos", item:"semillas de calabaza"},
    {cantidad:"5 gramos", item:"cúrcuma"}

  ],
  pasos: [
    {texto: "Mezcla la harina, la masa madre, el puré de ahuyama, la miel y la mayor parte del agua. Deja reposar 40 minutos."},
    {texto: "Añade la sal y amasa hasta que la masa esté homogénea."},
    {texto: "Incorpora el aceite de oliva y las semillas de calabaza."},
    {texto: "Acondiciona la masa y deja reposar 2 horas con plegados cada 30 minutos."},
    {texto: "Divide la masa y pliega cada pieza de 2 a 3 veces para generar fuerza."},
    {texto: "Fermenta en frío de 12 a 18 horas."},
    {texto: "Moldea cada pan y colócalo en una lata engrasada o enharinada."},
    {texto: "Fermentación final de 1 a 2 horas a 30 °C con 60% de humedad relativa."},
    {texto: "Decora amarrando la masa con 3 pitas cruzadas y haciendo cortes con cuchilla."},
    {texto: "Hornea a temperatura según el tamaño del pan."},
    {texto: "Nota: la masa madre debe haberse refrescado con 4 horas de anterioridad."}
  ],
  imagen: "/image/pan-de-ahuyama.jpg"
 },
  {
    id: 9,
    slug: "pan-de-naranja",
    nombre: "PAN DE NARANJA",
    tiempo: "6 horas",
    dificultad: "Principiante",
    imagenPortada: "/image/pan-de-naranja.jpg",
    ingredientes: [
      {cantidad:"1000 gramos", item: "harina de trigo"},
      {cantidad:"300 gramos", item: "zumo de naranja"},
      {cantidad:"400 gramos", item: "masa madre"},
      {cantidad:"300 ml", item:"agua"},
      {cantidad:"10 gramos", item:"sal"},
      {cantidad:"200 gramos", item:"miel"},
      {cantidad:"5 gramos", item:"ralladura de naranja"},
      {cantidad:"200 gramos", item:"naranja confitada"}

    ],
    pasos: [
      
      {texto: "Hervir las cáscaras 8 veces cambiando el agua para eliminar el amargor."},
      {texto:"Confitarlas en almíbar (70% agua, 30% azúcar) durante 3 días consecutivos. Guardar en recipiente hermético (se conservan hasta 1 año)."},
      {texto:"Mezclar la harina, agua, zumo de naranja, miel, ralladura de naranja, sal y masa madre."},
      {texto:"Incorporar la cáscara de naranja confitada suavemente."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Dividir la masa de acuerdo al peso deseado."},
      {texto:"Plegar cada pieza de 2 a 3 veces a fin de generar fuerza."},
      {texto:"Fermentación de 6 horas a temperatura ambiente o hasta duplicar su volumen."},
      {texto:"Fermentación en frío de 12 a 18 horas."},
      {texto:"Moldear o formar cada pan y colocar en lata engrasada o enharinada."},
      {texto:"Fermentación final de 1 a 2 horas, a una temperatura de 30 °C y una humedad relativa de 60%."},
      {texto:"Espolvorear harina tamizada."},
      {texto:"Hornear a temperatura de acuerdo al tamaño."}
        ],

    imagen: "/image/pan-de-naranja.jpg"
  },
  {
    id: 10,
    slug: "pan-de-santarrosano",
    nombre: "PAN SANTARROSANO",
    tiempo: "6-8 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/pan-santarosano.jpg",
    ingredientes: [
      {cantidad:"1000 gramos", item: "harina de trigo"},
      {cantidad:"200 gramos", item: "chorizo santarrosano"},
      {cantidad:"400 gramos", item: "masa madre"},
      {cantidad:"650 ml", item:"agua"},
      {cantidad:"20 gramos", item:"sal"},
      {cantidad:"150 gramos", item:"aceite de oliva"},
      {cantidad:"300 gramos", item:"queso doble crema"}

    ],
    pasos: [
      
      {texto:"Pesar y medir todos los ingredientes."},
      {texto:"Sofreír el chorizo picado, dejar enfriar."},
      {texto:"Mezclar los ingredientes base: harina, agua, aceite de oliva, sal y masa madre."},
      {texto:"Incorporar el chorizo frío y parte del queso rallado."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Estirar en bandeja (focaccia)."},
      {texto:"Fermentación de 6 horas a temperatura ambiente o hasta duplicar su volumen."},
      {texto:"Fermentación en frío de 12 a 18 horas."},
      {texto:"Decorar con el resto del queso y aceite de oliva."},
      {texto:"Temperatura de horno de acuerdo al tamaño: piezas grandes, menor temperatura y mayor tiempo (170 °C por 25 minutos aprox.); piezas pequeñas, mayor temperatura y menor tiempo (200 °C por 15 minutos aprox.)."}
      
    ],
    imagen: "/image/pan-santarosano.jpg"
  },
  {
    id: 11,
    slug: "pan-de-cafe",
    nombre: "PAN DE CAFÉ",
    tiempo: "5 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/pan-cafe.jpg",
    ingredientes: [
      {cantidad:"1000 gramos", item: "harina de trigo"},
      {cantidad:"50 gramos", item: "café"},
      {cantidad:"300 gramos", item: "masa madre"},
      {cantidad:"600 ml", item:"agua"},
      {cantidad:"10 gramos", item:"sal"},
      {cantidad:"180 gramos", item:"miel"}

    ],
    pasos: [
      {texto:"Pesar y medir todos los ingredientes."},
      {texto:"Mezclar los ingredientes base: harina, agua, miel, café liofilizado, sal y masa madre."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Dividir la masa de acuerdo al peso deseado."},
      {texto:"Fermentación en frío de 12 a 18 horas."},
      {texto:"Moldear o formar cada pan."},
      {texto:"Fermentación final de 1 a 2 horas, a una temperatura de 30 °C y una humedad relativa de 60%."},
      {texto:"Temperatura de horno de acuerdo al tamaño: piezas grandes, menor temperatura y mayor tiempo (170 °C por 25 minutos aprox.); piezas pequeñas, mayor temperatura y menor tiempo (200 °C por 15 minutos aprox.)."}
        
      
    ],
    imagen: "/image/pan-cafe.jpg"
  },
  {
    id: 12,
    slug: "pan-de-semillas",
    nombre: "PAN DE SEMILLAS",
    tiempo: "6-7 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/pan-de-semillas.jpg",
    ingredientes: [
      {cantidad:"1000 gramos", item: "harina de trigo"},
      {cantidad:"100 gramos", item: "aceite de oliva"},
      {cantidad:"400 gramos", item: "masa madre"},
      {cantidad:"600 ml", item:"agua"},
      {cantidad:"22 gramos", item:"sal"},
      {cantidad:"100 gramos", item:"linaza"},
      {cantidad:"100 gramos", item:"ajonjolí tostado"},
      {cantidad:"100 gramos", item:"chía"}

    ],
    pasos: [
      {texto:"Pesar y medir todos los ingredientes."},
      {texto:"Tostar el ajonjolí e hidratar chía y linaza en agua (en la misma cantidad) mínimo 2 horas antes."},
      {texto:"Mezclar los ingredientes base: harina, agua, aceite de oliva, sal y masa madre."},
      {texto:"Incorporar las semillas hidratadas y el ajonjolí tostado."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Plegar cada pieza de 2 a 3 veces a fin de generar fuerza."},
      {texto:"Fermentación en frío de 12 a 18 horas."},
      {texto:"Moldear o formar cada pan y colocar en lata engrasada o enharinada."},
      {texto:"Fermentación final de 1 a 2 horas, a una temperatura de 30 °C y una humedad relativa de 60%."},
      {texto:"Espolvorear con harina y hacer cortes decorativos."},
      {texto:"Temperatura de horno de acuerdo al tamaño: piezas grandes, menor temperatura y mayor tiempo (170 °C por 25 minutos aprox.); piezas pequeñas, mayor temperatura y menor tiempo (200 °C por 15 minutos aprox.)."}
       
    ],
    imagen: "/image/pan-de-semillas.jpg"
  },
  {
    id: 13,
    slug: "pan-de-chocolate",
    nombre: "PAN DE CHOCOLATE",
    tiempo: "6 horas",
    dificultad: "Intermedio",
    imagenPortada: "/image/pan-de-chocolate.jpg",
    ingredientes: [
      {cantidad:"900 gramos", item:"harina de trigo"},
      {cantidad:"100 gramos", item: "cacao"},
      {cantidad:"400 gramos", item:"masa madre"},
      {cantidad:"420 gramos", item:"agua"},
      {cantidad:"10 gramos", item:"sal"},
      {cantidad:"150 gramos", item:"mantequilla"},
      {cantidad:"200 gramos", item:"azúcar"},
      {cantidad:"100 gramos", item:"huevo"},
      {cantidad:"50 gramos", item:"leche en polvo"},
      {cantidad:"300 gramos", item:"chocolate"},
      {cantidad:"5 gramos", item:"canela"}
    ],
    pasos: [
      {texto:"Mezclar harina y cacao; agregar sal, leche en polvo, canela y agua."},
      {texto:"Adicionar azúcar, huevo, mantequilla y masa madre, acondicionar (dar punto)."},
      {texto:"Incorporar chocolate semiamargo troceado (si el clima es cálido se recomienda no agregarlo, ya que se derrite)."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Dividir la masa de acuerdo al peso deseado, y plegar cada pieza de 2 a 3 veces a fin de generar fuerza."},
      {texto:"Fermentación en frío de 12 a 18 horas y moldear o formar cada pan."},
      {texto:"Fermentación final de 1 a 3 horas aprox."},
      {texto:"Espolvorear con harina y hacer cortes decorativos."},
    ],
    imagen: "/image/pan-de-chocolate.jpg"
  },
  {
    id: 14,
    slug: "pan-de-avena",
    nombre: "PAN DE AVENA",
    tiempo: "4 horas",
    dificultad: "Principiante",
    imagenPortada: "/image/pan-de-avena.jpg",
    ingredientes: [
      {cantidad: "850 gramos", item: "harina de trigo"},
      {cantidad: "150 gramos", item: "avena en hojuelas"},
      {cantidad: "300 gramos", item: "masa madre"},
      {cantidad: "650 ml", item: "agua"},
      {cantidad: "20 gramos", item:"sal"},
      {cantidad: "50 gramos", item:"aceite de oliva"},
      {cantidad: "100 gramos", item:"miel de abejas"}
    ],
    pasos: [
      {texto:"Mezclar los ingredientes base: avena en hojuelas, agua, aceite de oliva, miel, sal y masa madre. Acondicionar (dar punto)."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Dividir la masa de acuerdo al peso deseado y plegar cada pieza de 2 a 3 veces a fin de generar fuerza."},
      {texto:"Fermentación en frío de 12 a 18 horas."},
      {texto:"Moldear o formar cada pan y colocar en lata engrasada o enharinada."},
      {texto:"Fermentación final de 1 a 2 horas, a una temperatura de 30 °C y una humedad relativa de 60%."},
      {texto:"Espolvorear con harina y hacer cortes decorativos."},
      {texto:"Temperatura de horno de acuerdo al tamaño: piezas grandes, menor temperatura y mayor tiempo (170 °C por 25 minutos aprox.); piezas pequeñas, mayor temperatura y menor tiempo (200 °C por 15 minutos aprox.)."},
      
    
    ],
    imagen: "/image/pan-de-avena.jpg"
  },
  {
    id: 15,
    slug: "pan-de-remolacha",
    nombre: "PAN DE REMOLACHA",
    tiempo: "2 horas",
    dificultad: "Principiante",
    imagenPortada: "/image/pan-de-remolacha.jpg",
    ingredientes: [
      {cantidad: "800 gramos", item: "harina de trigo"},
      {cantidad: "200 gramos", item: "remolacha"},
      {cantidad: "400 gramos", item: "masa madre"},
      {cantidad: "500 ml", item: "agua"},
      {cantidad: "20 gramos", item: "sal"},
      {cantidad: "100 gramos", item: "aceite de oliva"}
    ],
    pasos: [
      {texto:"Cocer la remolacha, cortar en cubos pequeños y reservar el agua de cocción."},
      {texto:"Mezclar los ingredientes base: harina, agua de cocción, aceite de oliva, sal y masa madre (dar punto)."},
      {texto:"Incorporar la remolacha en cubos al final del amasado."},
      {texto:"Reposo de 2 horas dando plegados cada 30 minutos."},
      {texto:"Dividir la masa de acuerdo al peso deseado y plegar cada pieza de 2 a 3 veces a fin de generar fuerza."},
      {texto:"Fermentación en frío de 12 a 18 horas. Moldear o formar cada pan."},
      {texto:"Colocar en lata engrasada o enharinada."},
      {texto:"Fermentación final de 1 a 2 horas, a una temperatura de 30 °C y una humedad relativa de 60%."},
      {texto:"Espolvorear con harina y colocar una rama de hierbabuena. Hornear a una temperatura según el tamaño."},
    
    ],
    imagen: "/image/pan-de-remolacha.jpg"
  }
];



const Recetas: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const selectedReceta = slug
    ? recetasData.find((r) => r.slug === slug) ?? null
    : null;

  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = selectedReceta
      ? `${selectedReceta.nombre} | Masa Madre`
      : 'Recetas | Masa Madre';
  }, [slug, selectedReceta]);

  const compartirReceta = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.prompt('Copia el link de la receta:', url);
    }
  };

  return (
    <div className="recetas">
      <Navbar />
      <PanesFlotantes cantidad={16} top="0" variante="figuras" />
      <div className="recetas-content">
        {!selectedReceta ? (
          <div className="container">
            <div className="recetas-tradicionales">
              <h1 className="recetas-main-title">RECETAS</h1>
              <h2 className="recetas-subtitle">TRADICIONALES</h2>
              
              {['Principiante', 'Intermedio', 'Avanzado'].map((nivel) => {
                const recetasNivel = recetasData.filter((r) => r.dificultad === nivel);
                if (recetasNivel.length === 0) return null;
                return (
                  <div key={nivel} className="dificultad-seccion">
                    <h3 className="dificultad-titulo">{nivel}</h3>
                    <div className="recetas-grid">
                      {recetasNivel.map((receta) => (
                        <div key={receta.id} className="receta-card" onClick={() => navigate(`/recetas/${receta.slug}`)}>
                          <div className="card-image-container">
                            <img src={receta.imagenPortada} alt={receta.nombre} className="card-image" />
                          </div>
                          <div className="card-content">
                            <h3 className="card-title">{receta.nombre}</h3>
                            <div className="card-meta">
                              <span className="card-tiempo">⏱️ {receta.tiempo}</span>
                              <span className="card-dificultad">👨‍🍳 {receta.dificultad}</span>
                            </div>
                            <button className="card-button">Ver Receta</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="receta-detalle-container">
            <div className="container">
              <button className="back-button" onClick={() => navigate('/recetas')}>
                ← Volver a las recetas
              </button>
              
              {!selectedReceta ? (
                <div className="receta-no-encontrada">
                  <h2>Receta no encontrada</h2>
                  <p>La receta que buscas no existe o fue movida.</p>
                </div>
              ) : (
              <div className="receta-detalle">
                <div className="receta-header">
                  <h1>{selectedReceta.nombre}</h1>
                  <div className="receta-meta">
                    <span>⏱️ {selectedReceta.tiempo}</span>
                    <span>👨‍🍳 {selectedReceta.dificultad}</span>
                    <button className="share-button" onClick={compartirReceta}>
                      {copiado ? '✓ Link copiado' : '🔗 Compartir'}
                    </button>
                  </div>
                </div>

                <div className="receta-imagen-principal">
                  <img 
                    src={selectedReceta.imagen || selectedReceta.imagenPortada} 
                    alt={selectedReceta.nombre}
                  />
                  {selectedReceta.imagenAttribution && (
                    <div className="imagen-attribution">
                      <a href={selectedReceta.imagenAttribution} target="_blank" rel="noopener noreferrer">
                        Ver receta original
                      </a>
                    </div>
                  )}
                </div>

                <div className="receta-contenido">
                  <div className="ingredientes-section">
                    <h2>Ingredientes</h2>
                    <ul className="ingredientes-lista">
                      {selectedReceta.ingredientes.map((ingrediente, index) => (
                        <li key={index}>
                          <span className="cantidad">{ingrediente.cantidad}</span>
                          <span className="item">{ingrediente.item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="preparacion-section">
                    <h2>Preparación</h2>
                    <div className="pasos-lista">
                      {selectedReceta.pasos.map((paso, index) => (
                        <div key={index} className="paso">
                          <div className="paso-contenido">
                            {Array.isArray(paso.texto) ? (
                              <div className="paso-text-multiple">
                                {paso.texto.map((texto, textIndex) => (
                                  <p key={textIndex} className="paso-text">{texto}</p>
                                ))}
                              </div>
                            ) : (
                              <p className="paso-text">{paso.texto}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recetas;
