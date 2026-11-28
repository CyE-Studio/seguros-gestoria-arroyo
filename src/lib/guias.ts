import { NEGOCIO } from "./constants";

/**
 * Guías prácticas: artículos que responden a preguntas que la gente escribe
 * en Google antes de necesitar una gestoría o un seguro ("qué documentos
 * necesito para la renta", "cómo se hace una transferencia de coche"…).
 * Atraen visitas que todavía no buscan una oficina y las llevan a la página
 * del servicio correspondiente.
 *
 * Al escribir o cambiar una guía: solo información general y estable. Nada
 * de importes, tipos, cuotas ni fechas concretas de un año, que cambian y
 * dejarían la guía equivocada. Para eso están las campañas del panel.
 */

const LOCALIDAD = NEGOCIO.direccion.localidad;

export interface SeccionGuia {
  titulo: string;
  parrafos?: readonly string[];
  lista?: readonly string[];
}

export interface Guia {
  slug: string;
  /** Título de la página (H1). */
  titulo: string;
  /** <title>. Máximo 60 caracteres. */
  tituloSeo: string;
  /** Descripción para Google. Máximo 155 caracteres. */
  descripcionSeo: string;
  entradilla: string;
  /** Fechas ISO de publicación y de última revisión. */
  publicada: string;
  revisada: string;
  secciones: readonly SeccionGuia[];
  /** Página de servicio relacionada, como "area/slug" (src/lib/servicios.ts). */
  servicio: string;
  /** Texto del enlace a esa página. */
  llamada: string;
}

export const GUIAS: readonly Guia[] = [
  {
    slug: "documentos-declaracion-renta",
    titulo: "Qué documentos necesitas para hacer la declaración de la renta",
    tituloSeo: "Documentos para la declaración de la renta: la lista",
    descripcionSeo:
      "Lista completa de los papeles que conviene reunir antes de hacer la declaración de la renta: ingresos, vivienda, familia y deducciones.",
    entradilla:
      "La declaración sale bien cuando se llega con todo reunido. Esta es la lista que repasamos en la oficina con cada cliente; no todo te afectará, pero sirve para no olvidar nada que pueda darte una deducción.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "Datos personales y familiares",
        lista: [
          "DNI de todas las personas que figuran en la declaración, incluidos los hijos si lo tienen.",
          "Fechas de nacimiento de hijos y de ascendientes que convivan contigo.",
          "Número de cuenta bancaria (IBAN) para la devolución o el pago.",
          "Referencia catastral de la vivienda en la que vives, sea tuya o alquilada. Aparece en el recibo del IBI.",
          "Si ha habido cambios durante el año (matrimonio, separación, nacimiento, fallecimiento), la fecha de cada uno.",
        ],
      },
      {
        titulo: "Ingresos del año",
        lista: [
          "Certificado de retenciones de cada empresa en la que hayas trabajado.",
          "Certificado de la pensión, de la prestación por desempleo o de cualquier otra prestación.",
          "Certificados de los bancos: intereses de cuentas y depósitos, fondos, acciones.",
          "Si tienes un inmueble alquilado: lo que has cobrado y los gastos que has tenido (IBI, comunidad, seguro, reparaciones, intereses del préstamo).",
          "Ayudas y subvenciones recibidas. Muchas tributan y hay que declararlas.",
        ],
      },
      {
        titulo: "Vivienda",
        lista: [
          "Si pagas hipoteca por tu vivienda habitual: el certificado anual del banco con el capital y los intereses pagados. La deducción estatal por compra solo se mantiene para viviendas adquiridas antes de 2013.",
          "Si vives de alquiler: el contrato, los recibos del año y el NIF de la persona que te alquila.",
          "Facturas de obras de mejora de la eficiencia energética, si las has hecho.",
        ],
      },
      {
        titulo: "Gastos que pueden dar derecho a deducción",
        lista: [
          "Donativos a ONG, fundaciones o partidos, con su certificado.",
          "Aportaciones a planes de pensiones.",
          "Gastos de guardería y justificantes de la deducción por maternidad.",
          "Título de familia numerosa y certificados de discapacidad.",
          "Cuotas de sindicatos y de colegios profesionales obligatorios.",
        ],
        parrafos: [
          "Cada comunidad autónoma tiene además sus propias deducciones. Las de Extremadura las revisamos contigo según tu situación.",
        ],
      },
      {
        titulo: "Si has vendido o heredado algo",
        parrafos: [
          "Una venta de vivienda, de un terreno, de acciones o de fondos hay que declararla. Trae las escrituras o justificantes de compra y de venta, con los gastos de cada operación. Lo mismo si has recibido una herencia o una donación: necesitamos la escritura para saber el valor con el que entraron los bienes en tu patrimonio.",
        ],
      },
      {
        titulo: "Cuándo se presenta",
        parrafos: [
          "La campaña de la renta se abre cada año en primavera, normalmente entre abril y junio. Si te falta algún documento, no dejes de venir por eso: muchos datos los podemos descargar de Hacienda con tu certificado digital o Cl@ve.",
        ],
      },
    ],
    servicio: "gestoria/declaracion-renta",
    llamada: `Te hacemos la declaración de la renta en ${LOCALIDAD}`,
  },
  {
    slug: "transferencia-coche-segunda-mano",
    titulo: "Cómo hacer la transferencia de un coche de segunda mano, paso a paso",
    tituloSeo: "Transferencia de un coche de segunda mano, paso a paso",
    descripcionSeo:
      "Pasos y documentos para cambiar de nombre un coche de segunda mano: informe de la DGT, contrato, impuesto, plazo de 30 días y seguro.",
    entradilla:
      "Comprar un coche a un particular tiene más papeleo del que parece, y saltarse un paso puede salir caro. Estos son los trámites, en el orden en que conviene hacerlos.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "1. Antes de pagar: pide el informe del vehículo",
        parrafos: [
          "El informe de la DGT dice quién es el titular real, si el coche tiene cargas o embargos, si está al corriente de la ITV y si puede transferirse. Pídelo antes de entregar dinero: un coche con un embargo o una reserva de dominio no se puede poner a tu nombre hasta que se cancele.",
        ],
      },
      {
        titulo: "2. Firmad un contrato de compraventa",
        parrafos: [
          "Debe incluir los datos de comprador y vendedor, la matrícula y el bastidor, el precio y, muy importante, la fecha y la hora de la entrega. A partir de ese momento las multas y la responsabilidad del vehículo son del comprador.",
        ],
      },
      {
        titulo: "3. Reúne la documentación",
        lista: [
          "Permiso de circulación del vehículo.",
          "Ficha técnica, con la ITV en vigor.",
          "DNI del comprador y del vendedor.",
          "Contrato de compraventa firmado por los dos.",
          "Justificante de estar al corriente del impuesto de circulación.",
        ],
      },
      {
        titulo: "4. Paga el impuesto de transmisiones",
        parrafos: [
          "La compra de un vehículo usado entre particulares tributa por el Impuesto de Transmisiones Patrimoniales. Lo paga el comprador ante su comunidad autónoma, y sin el justificante Tráfico no cambia la titularidad.",
        ],
      },
      {
        titulo: "5. Solicita el cambio de titularidad en 30 días",
        parrafos: [
          "El comprador tiene 30 días desde la compraventa para pedir el cambio de titularidad en Tráfico. Pasado ese plazo puede haber sanción. Al presentarlo recibes un justificante provisional con el que ya puedes circular; el permiso definitivo llega después.",
          "Si eres el vendedor, te conviene notificar la venta a Tráfico por tu cuenta: así dejas constancia de que el coche ya no es tuyo aunque el comprador se retrase.",
        ],
      },
      {
        titulo: "6. No circules sin seguro",
        parrafos: [
          "El seguro del anterior propietario no te cubre a ti. Necesitas el tuyo desde el momento en que te llevas el coche.",
          "Un detalle sobre el impuesto de circulación: el recibo de todo el año lo paga quien figure como titular el 1 de enero, así que suele acordarse en el precio.",
        ],
      },
    ],
    servicio: "gestoria/transferencia-vehiculos",
    llamada: `Hacemos la transferencia por ti en ${LOCALIDAD}, y el seguro en la misma visita`,
  },
  {
    slug: "alta-autonomo-paso-a-paso",
    titulo: "Cómo darse de alta como autónomo, paso a paso",
    tituloSeo: "Cómo darse de alta como autónomo, paso a paso",
    descripcionSeo:
      "Los pasos para darse de alta como autónomo: Hacienda, Seguridad Social, la cuota según ingresos y las obligaciones que empiezan después.",
    entradilla:
      "Darse de alta es rápido; lo que conviene hacer despacio es elegir bien desde el principio, porque de ello dependen la cuota y los impuestos que pagarás. Estos son los pasos.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "1. Alta en Hacienda",
        parrafos: [
          "Se hace con la declaración censal (modelo 036). En ella indicas qué actividad vas a ejercer, mediante su epígrafe del Impuesto de Actividades Económicas, dónde la ejerces y en qué régimen de IVA y de IRPF tributas.",
          "Es la parte que más conviene consultar: un epígrafe o un régimen mal elegidos condicionan los impuestos de todo el año.",
        ],
      },
      {
        titulo: "2. Alta en la Seguridad Social",
        parrafos: [
          "Hay que darse de alta en el Régimen Especial de Trabajadores Autónomos antes de empezar la actividad. La cuota mensual depende de los rendimientos netos que preveas obtener: comunicas una previsión, puedes cambiarla varias veces al año y, al cierre del ejercicio, se regulariza con los ingresos reales.",
          "Quienes se dan de alta por primera vez pueden acogerse a una cuota reducida durante el primer año. Te decimos si cumples los requisitos.",
        ],
      },
      {
        titulo: "3. Otros trámites, según la actividad",
        lista: [
          "Licencia o comunicación de apertura en el Ayuntamiento, si vas a tener un local.",
          "Alta en el colegio profesional, en las profesiones que lo exigen.",
          "Inscripción como empresa en la Seguridad Social, si vas a contratar trabajadores.",
        ],
      },
      {
        titulo: "4. Las obligaciones que empiezan después",
        lista: [
          "Emitir factura de cada trabajo y conservar las de tus gastos.",
          "Llevar los libros de ingresos y gastos al día.",
          "Presentar cada trimestre el IVA y el pago fraccionado del IRPF, en abril, julio, octubre y enero.",
          "Presentar los resúmenes anuales y tu declaración de la renta.",
        ],
      },
      {
        titulo: "Un consejo antes de emitir la primera factura",
        parrafos: [
          "Ven a vernos antes de empezar, no después. El alta en la Seguridad Social tiene que estar hecha cuando arranca la actividad, y con media hora de conversación se evitan los errores más habituales de los primeros meses.",
        ],
      },
    ],
    servicio: "gestoria/autonomos",
    llamada: `Te damos de alta y llevamos tus impuestos en ${LOCALIDAD}`,
  },
  {
    slug: "que-hacer-accidente-coche-parte",
    titulo: "Qué hacer si tienes un accidente de coche: el parte, paso a paso",
    tituloSeo: "Qué hacer tras un accidente de coche y cómo dar el parte",
    descripcionSeo:
      "Qué hacer en un accidente de tráfico: seguridad, parte amistoso, qué datos tomar si no hay acuerdo y el plazo de 7 días para avisar al seguro.",
    entradilla:
      "Con los nervios de un golpe es fácil olvidar algo que luego hace falta. Guarda esta lista: sirve tanto para un roce en un aparcamiento como para un accidente en carretera.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "1. Lo primero, la seguridad",
        lista: [
          "Ponte el chaleco reflectante antes de bajar del coche.",
          "Señaliza el vehículo y, si puede moverse, apártalo de la calzada.",
          "Si hay personas heridas, llama al 112 y no las muevas.",
        ],
      },
      {
        titulo: "2. Rellena el parte amistoso",
        parrafos: [
          "Es el documento que agiliza todo. Anotad los datos de los dos vehículos y de sus seguros, marcad las casillas que describen cómo ocurrió y dibujad el croquis. Firmadlo los dos y quedaos cada uno con una copia.",
          "Firmar el parte no es reconocer la culpa: es dejar constancia de lo que pasó. Si no estás de acuerdo con la versión de la otra persona, no firmes y escribe la tuya en el apartado de observaciones.",
        ],
      },
      {
        titulo: "3. Si la otra parte no colabora",
        lista: [
          "Apunta su matrícula, la marca y el modelo.",
          "Haz fotos de los dos vehículos, de los daños y del lugar.",
          "Pide los datos de quien haya visto lo ocurrido.",
          "Si se niega a dar los datos o hay desacuerdo serio, llama a la policía local o a la Guardia Civil para que levanten atestado.",
        ],
      },
      {
        titulo: "4. Avisa a tu seguro en 7 días",
        parrafos: [
          "La ley da un plazo de siete días para comunicar el siniestro a la aseguradora. No lo apures: cuanto antes se abra el expediente, antes se peritan los daños y se repara el coche.",
        ],
      },
      {
        titulo: "5. Si el coche no puede circular",
        parrafos: [
          "Llama al teléfono de asistencia en carretera de tu póliza para pedir la grúa. Conviene llevarlo siempre en la guantera o en el móvil.",
        ],
      },
    ],
    servicio: "seguros/coche-moto",
    llamada: `Da el parte en la oficina MAPFRE de ${LOCALIDAD}, con alguien que conoce tu póliza`,
  },
  {
    slug: "herencia-primeros-pasos-plazos",
    titulo: "Herencias: los primeros pasos y los plazos que no se pueden pasar",
    tituloSeo: "Herencia: primeros pasos, documentos y plazos",
    descripcionSeo:
      "Qué hacer cuando fallece un familiar: certificados, testamento o declaración de herederos, inventario y el plazo de seis meses del impuesto.",
    entradilla:
      "Tras un fallecimiento hay trámites que tienen fecha límite y otros que pueden esperar. Este es el orden habitual, para que sepas qué corre prisa y qué no.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "1. Los certificados",
        parrafos: [
          "El primero es el certificado de defunción, que expide el Registro Civil. Con él, y una vez pasados quince días hábiles desde el fallecimiento, se pueden pedir otros dos: el de últimas voluntades, que dice si la persona hizo testamento y ante qué notario, y el de contratos de seguros de cobertura de fallecimiento, que dice si tenía algún seguro de vida.",
        ],
      },
      {
        titulo: "2. Testamento o declaración de herederos",
        parrafos: [
          "Si hay testamento, se pide una copia autorizada en la notaría que indique el certificado. Si no lo hay, se hereda igualmente, pero antes hay que tramitar una declaración de herederos ante notario, que determina quiénes lo son según la ley.",
        ],
      },
      {
        titulo: "3. El inventario de bienes y deudas",
        lista: [
          "Inmuebles: escrituras y recibos del IBI.",
          "Cuentas, depósitos y valores: certificados de los bancos con el saldo a fecha del fallecimiento.",
          "Vehículos.",
          "Seguros de vida.",
          "Deudas y préstamos pendientes, que también se heredan.",
        ],
      },
      {
        titulo: "4. Aceptar o renunciar",
        parrafos: [
          "Nadie está obligado a heredar. Cuando las deudas pueden superar a los bienes, conviene estudiarlo antes de aceptar. La aceptación y el reparto se formalizan normalmente en escritura ante notario.",
        ],
      },
      {
        titulo: "5. Los impuestos: seis meses",
        parrafos: [
          "El Impuesto de Sucesiones se presenta, con carácter general, en los seis meses siguientes al fallecimiento. Se puede pedir una prórroga, pero hay que solicitarla antes de que termine el quinto mes. Si se hereda un inmueble urbano hay que liquidar además la plusvalía municipal en el Ayuntamiento, también en seis meses.",
          "Pasados esos plazos se aplican recargos, y por eso es el trámite que más corre prisa.",
        ],
      },
      {
        titulo: "6. Poner los bienes a nombre de los herederos",
        parrafos: [
          "Con la escritura y los impuestos pagados se inscriben los inmuebles en el Registro de la Propiedad, se cambian los titulares de las cuentas y se transfieren los vehículos.",
        ],
      },
    ],
    servicio: "gestoria/herencias-donaciones",
    llamada: `Tramitamos la herencia completa desde ${LOCALIDAD}`,
  },
  {
    slug: "seguro-coche-terceros-o-todo-riesgo",
    titulo: "Seguro a terceros, terceros ampliado o todo riesgo: cuál te conviene",
    tituloSeo: "Seguro a terceros o a todo riesgo: cuál te conviene",
    descripcionSeo:
      "Diferencias entre el seguro de coche a terceros, terceros ampliado y todo riesgo con o sin franquicia, y cómo elegir según tu coche y tu uso.",
    entradilla:
      "No hay un seguro mejor que otro: hay uno adecuado para cada coche y para cada conductor. Estas son las diferencias reales entre las tres modalidades y cómo decidir.",
    publicada: "2026-11-28",
    revisada: "2026-11-28",
    secciones: [
      {
        titulo: "Terceros: lo que exige la ley",
        parrafos: [
          "Cubre los daños que causes a otras personas y a sus bienes. Es el seguro obligatorio para circular, y suele añadir defensa jurídica y asistencia en carretera. No cubre los daños de tu propio coche.",
        ],
      },
      {
        titulo: "Terceros ampliado: el punto intermedio",
        parrafos: [
          "A lo anterior suma las coberturas que más se usan en el día a día: rotura de lunas, robo e incendio. Es la opción habitual para coches con algunos años que todavía tienen valor.",
        ],
      },
      {
        titulo: "Todo riesgo: también tus propios daños",
        parrafos: [
          "Cubre los daños de tu coche aunque la culpa sea tuya o no haya un contrario identificado: un golpe al aparcar, un arañazo en un aparcamiento, un accidente del que eres responsable.",
          "Puede contratarse con franquicia: una cantidad que pagas tú en cada siniestro de daños propios, a cambio de un precio más bajo. Compensa a quien da pocos partes y quiere estar cubierto ante un golpe serio.",
        ],
      },
      {
        titulo: "Cómo elegir",
        lista: [
          "El valor del coche. En un coche nuevo o financiado, el todo riesgo suele compensar; en uno con muchos años, lo que cuesta de más puede acercarse a lo que vale el coche.",
          "Dónde duerme. En la calle hay más riesgo de robo y de golpes que en un garaje.",
          "Cuánto y por dónde conduces. Muchos kilómetros o mucha ciudad son más ocasiones de tener un percance.",
          "Tu margen. La pregunta útil es si podrías pagar tú la reparación del coche tras un golpe del que fueras responsable.",
        ],
      },
      {
        titulo: "Lo que conviene comparar además del precio",
        parrafos: [
          "Dos seguros con el mismo nombre pueden cubrir cosas distintas. Fíjate en los límites de la asistencia en carretera, en si incluye vehículo de sustitución, en cómo valora el coche en caso de siniestro total y en el importe de la franquicia. Si traes tu póliza actual, la comparamos cobertura por cobertura.",
        ],
      },
    ],
    servicio: "seguros/coche-moto",
    llamada: `Pide presupuesto de tu seguro de coche MAPFRE en ${LOCALIDAD}`,
  },
];

export const rutaGuia = (g: Pick<Guia, "slug">): string => `/guias/${g.slug}`;

export const guiaPorSlug = (slug: string): Guia | undefined => GUIAS.find((g) => g.slug === slug);

/** Guías que enlazan a una página de servicio dada ("area/slug"). */
export const guiasDeServicio = (servicio: string): Guia[] => GUIAS.filter((g) => g.servicio === servicio);
