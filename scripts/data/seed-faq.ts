import type { faqEntries } from "@/lib/db/schema";

type FaqSeed = Pick<
  typeof faqEntries.$inferInsert,
  "question" | "answer" | "keywords" | "category" | "isActive"
>;

export const SEED_FAQ: readonly FaqSeed[] = [
  {
    category: "envios",
    question: "¿Envían a todo el país?",
    answer:
      "¡Sí! Mandamos a todo el país por correo o transporte. En Mar del Plata tenemos envío propio.",
    keywords:
      "envio envíos enviar envian envían mandan mandas despachan despacho interior provincias todo el pais país correo transporte llega llegan mar del plata mdp costa batan batán",
  },
  {
    category: "envios",
    question: "¿Cuánto tarda en llegar el pedido?",
    answer:
      "En Mar del Plata llega en 24 a 72 h hábiles. Al interior tarda entre 3 y 7 días hábiles según la zona.",
    keywords:
      "cuanto tarda demora demoran tiempo de entrega dias días horas plazo cuando llega llegada rapido rápido interior mar del plata mdp",
  },
  {
    category: "envios",
    question: "¿Cuánto cuesta el envío?",
    answer:
      "El costo se calcula según la zona y la cantidad de latas. En Mar del Plata el envío es sin cargo desde 24 latas.",
    keywords:
      "costo envio envío precio del envio cuanto sale el envio cuesta flete gratis sin cargo bonificado tarifa cobran el envio",
    isActive: false,
  },
  {
    category: "envios",
    question: "¿Entregan en el día?",
    answer:
      "Por ahora no hacemos entregas en el día. En Mar del Plata lo más rápido es dentro de las 24 h hábiles de confirmado el pedido.",
    keywords:
      "en el dia día hoy mismo urgente express inmediato rapido rápido entrega hoy para hoy mañana",
  },
  {
    category: "envios",
    question: "¿Puedo retirar el pedido?",
    answer:
      "Sí, podés retirarlo. El punto y el horario de retiro los coordinás con el equipo cuando confirmamos el pedido.",
    keywords:
      "retirar retiro buscar paso a buscar pick up pickup local direccion dirección donde estan dónde están punto de retiro sin envio",
  },
  {
    category: "envios",
    question: "¿Cómo sigo mi pedido?",
    answer:
      "Escribime el número de tu pedido y te cuento en qué estado está al toque.",
    keywords:
      "seguimiento seguir rastrear tracking estado de mi pedido donde esta mi pedido dónde está numero de pedido número llego llegó no llega",
  },
  {
    category: "pagos",
    question: "¿Qué medios de pago aceptan?",
    answer:
      "Aceptamos transferencia bancaria, Mercado Pago y efectivo si retirás el pedido.",
    keywords:
      "medios de pago formas de pago como pago cómo pago transferencia mercadopago mercado pago efectivo tarjeta debito débito credito crédito cbu alias",
  },
  {
    category: "pagos",
    question: "¿Cuándo pago el pedido?",
    answer:
      "Primero confirmás el pedido con el link que te mandamos y después el equipo te pasa los datos de pago.",
    keywords:
      "cuando pago cuándo pago pagar abonar abono seña adelanto por adelantado datos de pago link confirmar",
  },
  {
    category: "pagos",
    question: "¿Hacen factura A?",
    answer:
      "Sí, hacemos factura A o B. Pasanos tus datos fiscales cuando confirmes el pedido.",
    keywords:
      "factura facturan factura a factura b cuit iva responsable inscripto monotributo comprobante ticket fiscal",
  },
  {
    category: "pagos",
    question: "¿Puedo pagar en cuotas?",
    answer:
      "Con Mercado Pago podés pagar en cuotas según las promociones vigentes de tu tarjeta.",
    keywords:
      "cuotas sin interes interés financiacion financiación tarjeta de credito crédito pagar en cuotas mercado pago",
  },
  {
    category: "producto",
    question: "¿Qué es el cold brew?",
    answer:
      "Es café de especialidad infusionado en agua fría durante muchas horas. Queda más suave, menos ácido y súper refrescante.",
    keywords:
      "que es cold brew coldbrew cafe frio café frío infusion infusión en frio como se hace preparacion preparación diferencia acidez",
  },
  {
    category: "producto",
    question: "¿Cuánta cafeína tiene cada sabor?",
    answer:
      "Depende del sabor: van de 75 a 170 mg por lata. El Café Tónica es el más suave y el Negro Clásico el más intenso.",
    keywords:
      "cafeina cafeína mg miligramos cuanta cafeina fuerte intenso suave energia energía despierta cuanto cafe por lata",
  },
  {
    category: "producto",
    question: "¿Tiene azúcar?",
    answer:
      "El Negro Clásico y el Negro Vainilla no tienen azúcar agregada. Los lattes sí llevan.",
    keywords:
      "azucar azúcar endulzado dulce sin azucar calorias calorías diabetico diabético edulcorante light keto",
  },
  {
    category: "producto",
    question: "¿Es vegano o sin lactosa?",
    answer:
      "El Negro Clásico, el Café Tónica y el Negro Vainilla no llevan lácteos, y el Latte Caramelo está hecho con leche de avena. El Latte Cacao sí lleva leche.",
    keywords:
      "vegano vegana vegan lactosa sin lactosa leche lacteos lácteos avena vegetal intolerante alergia plant based",
  },
  {
    category: "producto",
    question: "¿Cómo se conserva y cuándo vence?",
    answer:
      "Guardala en un lugar fresco. Una vez abierta, a la heladera y tomala en el día. El vencimiento está impreso en la lata.",
    keywords:
      "conservar conservacion conservación vencimiento vence fecha dura duracion duración heladera abierta guardar almacenar",
  },
  {
    category: "producto",
    question: "¿Hay que enfriarla?",
    answer:
      "No hace falta para guardarla, pero bien fría es otra cosa. Te recomendamos meterla en la heladera un rato antes de tomarla.",
    keywords:
      "enfriar fria fría frio frío heladera temperatura ambiente cadena de frio hielo tomarla",
  },
  {
    category: "producto",
    question: "¿La pueden tomar embarazadas o chicos?",
    answer:
      "Por la cafeína, si estás embarazada o en lactancia consultalo con tu médico. No la recomendamos para chicos.",
    keywords:
      "embarazo embarazada lactancia amamantando niños ninos chicos menores hijos salud medico médico contraindicaciones",
  },
  {
    category: "producto",
    question: "¿Qué sabor me recomendás?",
    answer:
      "Si te gusta el café negro, andá por el Negro Clásico o el Negro Vainilla. Si querés algo cremoso, el Latte Caramelo o el Latte Cacao. Y para algo refrescante, el Café Tónica.",
    keywords:
      "recomendas recomendás recomendacion recomendación cual elijo cuál sabor favorito mas rico más vendido probar primero sabores",
  },
  {
    category: "producto",
    question: "¿De qué tamaño es la lata?",
    answer: "Todas las latas son de 269 ml.",
    keywords:
      "tamaño tamano ml mililitros cuanto trae cuánto trae capacidad contenido volumen lata grande chica",
  },
  {
    category: "mayoristas",
    question: "¿Venden por mayor?",
    answer:
      "¡Sí! Tenés precio mayorista desde 48 latas, o si ya sos cliente mayorista registrado.",
    keywords:
      "mayor mayorista por mayor al por mayor revender reventa negocio comercio cafeteria cafetería almacen almacén kiosco precio mayorista",
  },
  {
    category: "mayoristas",
    question: "¿Desde cuántas latas es precio mayorista?",
    answer: "El precio mayorista arranca desde 48 latas por pedido.",
    keywords:
      "minimo mínimo mayorista cuantas latas cuántas latas cantidad minima desde cuanto precio mayorista 48",
  },
  {
    category: "mayoristas",
    question: "Quiero ser distribuidor",
    answer:
      "¡Genial! Dejame tus datos y la zona donde querés distribuir, y el equipo comercial te contacta.",
    keywords:
      "distribuidor distribuidora distribuir distribucion distribución representante zona exclusividad franquicia revendedor sumarme",
  },
  {
    category: "mayoristas",
    question: "¿Venden por caja o pack?",
    answer: "Sí, vendemos cajas de 24 latas. Podés combinar sabores en el pedido.",
    keywords:
      "caja cajas pack packs bulto bultos 24 latas sixpack six pack combo surtido unidad por unidad",
  },
  {
    category: "mayoristas",
    question: "¿Hay pedido mínimo?",
    answer:
      "Para compras minoristas no hay mínimo. Los envíos al interior salen desde 24 latas.",
    keywords:
      "pedido minimo mínimo compra minima mínima cantidad minima una lata sola unidad interior cuantas tengo que comprar",
    isActive: false,
  },
  {
    category: "mayoristas",
    question: "¿Puedo cambiar o cancelar mi pedido?",
    answer:
      "Sí, mientras esté pendiente o confirmado. Pedímelo por acá con el número de pedido y lo cambiamos.",
    keywords:
      "cambiar modificar editar agregar sacar cancelar anular dar de baja arrepenti arrepentí cambio de sabor cantidad pedido",
  },
  {
    category: "general",
    question: "¿Cuál es el horario de atención?",
    answer:
      "El equipo atiende de lunes a viernes de 9 a 18 h. Yo te respondo las 24 horas, todos los días.",
    keywords:
      "horario horarios atencion atención abren cierran dias días fin de semana sabado sábado domingo feriado a que hora",
  },
  {
    category: "general",
    question: "¿Dónde los consigo en locales?",
    answer:
      "Estamos en cafeterías y almacenes seleccionados. Decime tu zona y te digo cuál te queda más cerca.",
    keywords:
      "donde comprar dónde consigo locales local tienda tiendas punto de venta cafeterias cafeterías almacenes supermercado cerca mi zona barrio",
  },
  {
    category: "general",
    question: "¿Cómo hablo con una persona?",
    answer:
      "Pedímelo y alguien del equipo te escribe por acá lo antes posible.",
    keywords:
      "persona humano humana asesor asesora vendedor operador alguien del equipo atencion al cliente hablar con alguien reclamo queja",
  },
];
