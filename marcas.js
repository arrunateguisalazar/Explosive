/* ============================================================
   SYNTASIS · Plantillas web para tiendas de ropa
   ARCHIVO DE MARCA: es lo único que se edita para cada cliente.
   - Identidad: nombre, logo, colores, tipografías, redes, WhatsApp.
   - Catálogo: productos, colores, tallas, fotos y precios.
   - Textos: titulares, oferta, pasos de compra y preguntas.
   Rutas de imagen relativas a la carpeta raíz de la plantilla.
   Fotos recomendadas: JPG o WebP, 1600 px de lado mayor, producto
   a 4:5 (vertical) y portada a 4:5 o 9:16. Video: MP4 9:16, < 2 MB.
   ============================================================ */
(() => {
const PANTS = [
  ["negro","Negro","#141414","oscuro","#e0554f"],["verde-militar","Verde militar","#3f4433","oscuro","#e9e2cf"],
  ["gris","Gris","#a9abae","claro","#141414"],["colegial","Colegial","#4a4b50","oscuro","#ecebe6"],
  ["beige","Beige","#e2d3b8","claro","#4a2f24"],["verde-hoja","Verde hoja","#b5ad86","tierra","#33361f"],
  ["vino","Vino","#7d1f27","color","#f1d9cf"],["perla","Perla","#ecebe6","claro","#7d1f27"],
  ["camel","Camel","#b4682e","tierra","#f6ead8"],["azul-marino","Azul marino","#1f2b4d","color","#e7d4ac"],
  ["marron","Marrón","#4a2f24","tierra","#e0b07e"],["topo","Topo","#8a7a6e","tierra","#f3ece2"]
];

/* contraste: color de acompañamiento elegido a mano por tono (no complementario automático) */
/* Catálogo de ejemplo (CAS-0004). Fotos de la tienda, uso interno. */
const CATALOGO = [
  { id:"pant", nombre:"Comfort pant", categoria:"Pantalones", precio:20, precioTexto:"5 x S/ 100",
    etiqueta:"Más vendido",
    desc:"Corte recto y suelto, con caída. Pretina elástica ancha y bolsillos laterales. Combina con zapatilla blanca y con todo lo demás.",
    tallas:["S","M","L","XL"],
    guia:{S:"Cintura 28 a 30 · largo 103 cm",M:"Cintura 32 a 34 · largo 105 cm",L:"Cintura 36 a 38 · largo 107 cm",XL:"Cintura 40 a 42 · largo 109 cm"},
    colores: PANTS.map(c => ({ id:c[0], n:c[1], hex:c[2], familia:c[3], contraste:c[4],
      fotos:[`img/${c[0]}-worn.jpg`,`img/${c[0]}-flat.jpg`], agotado: c[0]==="verde-hoja" })) },
  { id:"corazon", nombre:"Polo negro corazón", categoria:"Polos", precio:59.9, etiqueta:"Lanzamiento", drop:true,
    desc:"Negro, pesado y oversize. En la espalda, el corazón con espinas y el logo gótico.",
    tallas:["S","M","L","XL"], guia:{S:"Pecho 104 cm",M:"Pecho 110 cm",L:"Pecho 116 cm",XL:"Pecho 122 cm"},
    colores:[{ id:"negro", n:"Negro", hex:"#141414", fotos:["img/polo-corazon.jpg","img/hero.jpg"] }] },
  { id:"logo", nombre:"Polo negro logo", categoria:"Polos", precio:59.9, etiqueta:"Básico",
    desc:"El logo gótico al pecho, en gris metal sobre negro. Algodón grueso, calce oversize.",
    tallas:["S","M","L","XL"], guia:{S:"Pecho 104 cm",M:"Pecho 110 cm",L:"Pecho 116 cm",XL:"Pecho 122 cm"},
    colores:[{ id:"negro", n:"Negro", hex:"#141414", fotos:["img/polo-logo.jpg","img/street.jpg"] }] },
  { id:"llamas", nombre:"Polo blanco corazón azul", categoria:"Polos", precio:59.9, etiqueta:"Nuevo",
    desc:"Blanco oversize. Corazón azul al pecho y en la espalda el estampado completo: The pain of yesterday is the strength of today.",
    tallas:["S","M","L","XL"], guia:{S:"Pecho 104 cm",M:"Pecho 110 cm",L:"Pecho 116 cm",XL:"Pecho 122 cm"},
    colores:[{ id:"blanco", n:"Blanco", hex:"#f4f4f2", fotos:["img/polo-llamas-espalda.jpg","img/polo-llamas-frente.jpg"] }] }
];

const MEDIOS = {
  portada:"img/hero.jpg", video:"img/hero.mp4", poster:"img/hero-poster.jpg",
  calle:"img/street.jpg", grupo:"img/grupo.jpg", percha:"img/rack.jpg", detalle:"img/corte.jpg", campana:"img/cover.jpg"
};

window.MARCAS = {
  explosive: {
    id:"explosive", nombre:"Explosive", ciudad:"Lima, Perú",
    logo:{ texto:"Explosive", imagen:null },             // imagen: "img/logo.svg" para usar un archivo
    fuentes:{ logo:"UnifrakturCook", titulos:"Archivo", texto:"Inter",
      google:"family=UnifrakturCook:wght@700&family=Archivo:wdth,wght@62..125,500..900&family=Inter:wght@400;500;600" },
    colores:{ oscuro:"#0b0b0c", claro:"#f2efea", acento:"#e0554f", acentoTinta:"#ffffff" },
    moneda:"S/", whatsapp:"51922934836", ejemplo:true,
    ui:{ ejemplo:"Precios de polos, stock y beneficios del club por confirmar." },
    club:[["Acceso anticipado","Compre los nuevos modelos antes que el público general."],["Compras que suman","Cada compra acumula para beneficios exclusivos del club."],["Traiga a un amigo","Cuando un amigo compra por su recomendación, usted gana un beneficio."]],
    redes:[{ n:"Instagram", u:"https://www.instagram.com/explosivepe/", icono:"instagram", usuario:"@explosivepe" },{ n:"TikTok", u:"https://www.tiktok.com/@explosive_peru", icono:"tiktok", usuario:"@explosive_peru" }],
    medios:MEDIOS,
    oferta:{ productos:["pant"], cantidad:5, total:100, texto:"5 pants x S/ 100" },
    textos:{
      anuncio:["5 pants x S/ 100","Hecho en Lima","Pago contraentrega en Lima","Envíos a provincia","Pedidos por WhatsApp"],
      heroKicker:"Temporada verano",
      heroTitulo:"Ropa que se nota",
      heroBajada:"Pantalones de corte recto en doce colores y polos oversize de edición limitada. Diseñados y confeccionados en Lima.",
      coleccionTitulo:"Doce colores, un solo corte",
      coleccionTexto:"El Comfort pant en toda su gama. Elija el tono, la talla y arme su pack de cinco.",
      historiaTitulo:"Hecho en Lima, pieza por pieza",
      historiaTexto:"Cada prenda se corta y confecciona en talleres de Lima, en tiradas cortas. Así cuidamos el calce, la tela y el acabado, y cada colección se mantiene limitada.",
      dropTitulo:"Drop 01",
      dropTexto:"Algodón pesado, calce oversize y el corazón en la espalda. Únase a la lista por WhatsApp y sea de los primeros en elegir su talla el día del lanzamiento.",
      dropFecha:"2026-12-20T20:00:00-05:00",
      pasos:[["Arme su bolsa","Elija modelo, color y talla."],["Envíe el pedido por WhatsApp","El detalle sale escrito solo. Le confirmamos stock y costo de envío."],["Reciba y pague","En Lima paga contraentrega. A provincia se envía por agencia con un adelanto."]],
      faq:[["¿Cómo pago en Lima?","Contraentrega: paga al recibir su pedido. Según la zona, podemos pedirle por adelantado el costo del delivery (desde S/ 10) para asegurar el envío."],["¿Hacen envíos a provincia?","Sí, por agencia. Se paga una parte por adelantado y el saldo se coordina por WhatsApp."],["¿Cómo sé si hay stock?","Le confirmamos disponibilidad por WhatsApp antes de despachar."],["¿Puedo cambiar la talla?","Escríbanos por WhatsApp y coordinamos el cambio."]]
    },
    productos:CATALOGO
  }

};
})();
