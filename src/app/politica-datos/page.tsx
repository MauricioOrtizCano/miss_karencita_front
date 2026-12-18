import Link from "next/link";

type Block =
    | { k: "p"; t: string }
    | { k: "h3"; t: string }
    | { k: "ul"; items: string[] }
    | { k: "ol"; items: string[] };

type Section = { n: number; title: string; blocks: Block[] };

const responsable: { label: string; value: string }[] = [
    {
        label: "Responsable",
        value: "Karen Estefanía Espinosa Bermúdez — Miss Karencita",
    },
    { label: "Identificación", value: "C.C. 1.016.046.685" },
    { label: "Ciudad", value: "Bogotá D.C., Colombia" },
    { label: "Correo", value: "karenestefaniaespinosa01@gmail.com" },
    { label: "Teléfono / WhatsApp", value: "310 861 3503" },
    { label: "Sitio web", value: "misskarencita.com" },
];

const sections: Section[] = [
    {
        n: 1,
        title: "Identificación del responsable del tratamiento",
        blocks: [
            {
                k: "p",
                t: "Karen Estefanía Espinosa Bermúdez, identificada con C.C. No. 1.016.046.685, con domicilio en Bogotá D.C., Colombia, quien desarrolla sus actividades bajo el nombre comercial Miss Karencita, es responsable del tratamiento de los datos personales recolectados a través del sitio web, formularios, canales de contacto y demás medios habilitados para la prestación y promoción de sus servicios. Para efectos de esta política, Miss Karencita será denominada en adelante “el Responsable”. Sus datos de contacto se encuentran en el recuadro superior.",
            },
        ],
    },
    {
        n: 2,
        title: "Objeto y ámbito de aplicación",
        blocks: [
            {
                k: "p",
                t: "La presente Política establece los lineamientos bajo los cuales Miss Karencita recolecta, almacena, utiliza, consulta, actualiza, conserva, transmite, suprime y, en general, realiza cualquier operación sobre datos personales.",
            },
            {
                k: "p",
                t: "Esta política aplica a los datos personales suministrados por padres, madres, representantes legales, acudientes y demás personas que interactúen con Miss Karencita a través del sitio web, formularios de contacto, canales de comunicación o durante la prestación de los servicios.",
            },
            {
                k: "p",
                t: "Debido a que los servicios ofrecidos por Miss Karencita están relacionados con estimulación temprana y pueden involucrar información de niños y niñas, se aplicarán medidas especiales para la protección de los datos personales de los menores de edad.",
            },
        ],
    },
    {
        n: 3,
        title: "Marco normativo",
        blocks: [
            {
                k: "p",
                t: "El tratamiento de los datos personales se realizará de conformidad con la normativa colombiana aplicable, incluyendo:",
            },
            {
                k: "ul",
                items: [
                    "Constitución Política de Colombia, especialmente el artículo 15.",
                    "Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales.",
                    "Decreto 1377 de 2013, incorporado en el Decreto 1074 de 2015.",
                    "Las demás normas que modifiquen, adicionen, reglamenten o sustituyan las anteriores.",
                ],
            },
            {
                k: "p",
                t: "La normativa colombiana establece una protección especial para los datos personales de niños, niñas y adolescentes y exige que su tratamiento respete su interés superior y sus derechos fundamentales.",
            },
        ],
    },
    {
        n: 4,
        title: "Definiciones",
        blocks: [
            {
                k: "p",
                t: "Para efectos de esta política se tendrán en cuenta las siguientes definiciones:",
            },
            {
                k: "p",
                t: "Dato personal: cualquier información vinculada o que pueda asociarse a una persona natural determinada o determinable.",
            },
            {
                k: "p",
                t: "Dato sensible: información que afecta la intimidad del titular o cuyo uso indebido puede generar discriminación. Entre otros, pueden comprender datos relativos a la salud, vida sexual, origen étnico y datos biométricos.",
            },
            {
                k: "p",
                t: "Titular: persona natural cuyos datos personales son objeto de tratamiento.",
            },
            {
                k: "p",
                t: "Tratamiento: cualquier operación realizada sobre datos personales, como recolección, almacenamiento, uso, consulta, circulación, actualización, transmisión o supresión.",
            },
            {
                k: "p",
                t: "Responsable del tratamiento: persona natural o jurídica que decide sobre la base de datos y/o el tratamiento de los datos personales.",
            },
            {
                k: "p",
                t: "Encargado del tratamiento: persona natural o jurídica que realiza el tratamiento de datos personales por cuenta del Responsable.",
            },
            {
                k: "p",
                t: "Representante legal: persona facultada legalmente para actuar en nombre del menor de edad y otorgar, cuando corresponda, la autorización para el tratamiento de sus datos personales.",
            },
            {
                k: "p",
                t: "Autorización: consentimiento previo, expreso e informado otorgado por el titular o, cuando corresponda, por su representante legal.",
            },
            {
                k: "p",
                t: "Aviso de privacidad: comunicación mediante la cual se informa al titular sobre la existencia de esta política, las finalidades del tratamiento y los derechos que le asisten.",
            },
        ],
    },
    {
        n: 5,
        title: "Principios para el tratamiento de datos personales",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita aplicará los principios establecidos en la normativa colombiana sobre protección de datos personales, especialmente:",
            },
            {
                k: "p",
                t: "Legalidad. El tratamiento de datos personales se realizará de conformidad con la Constitución, la ley y las demás normas aplicables.",
            },
            {
                k: "p",
                t: "Finalidad. Los datos serán tratados para finalidades legítimas, específicas y previamente informadas al titular.",
            },
            {
                k: "p",
                t: "Libertad. El tratamiento se realizará con autorización previa, expresa e informada del titular o de su representante legal, cuando corresponda, salvo las excepciones previstas legalmente.",
            },
            {
                k: "p",
                t: "Veracidad o calidad. La información tratada deberá ser veraz, completa, exacta, actualizada, comprobable y comprensible.",
            },
            {
                k: "p",
                t: "Transparencia. El titular podrá solicitar información sobre los datos personales que sean objeto de tratamiento.",
            },
            {
                k: "p",
                t: "Acceso y circulación restringida. Los datos personales serán tratados únicamente por las personas o entidades autorizadas y dentro de las finalidades informadas.",
            },
            {
                k: "p",
                t: "Seguridad. Se implementarán medidas técnicas, humanas y administrativas razonables para proteger los datos personales contra pérdida, adulteración, acceso, uso o tratamiento no autorizado.",
            },
            {
                k: "p",
                t: "Confidencialidad. Las personas que intervengan en el tratamiento de datos personales deberán mantener la reserva de la información a la que tengan acceso.",
            },
        ],
    },
    {
        n: 6,
        title: "Datos personales que se recolectan",
        blocks: [
            {
                k: "p",
                t: "A través del formulario disponible en el sitio web, Miss Karencita podrá recolectar los siguientes datos:",
            },
            { k: "h3", t: "6.1. Datos del padre, madre o representante legal" },
            {
                k: "ul",
                items: [
                    "Nombre.",
                    "Número de teléfono o WhatsApp.",
                    "Correo electrónico.",
                ],
            },
            { k: "h3", t: "6.2. Datos del niño o niña" },
            { k: "p", t: "El formulario podrá solicitar:" },
            {
                k: "ul",
                items: [
                    "Nombre del bebé o niño/niña.",
                    "Edad o rango de edad.",
                    "Género (opcional).",
                    "Información adicional relacionada con el interés en los servicios, cuando el representante decida proporcionarla.",
                ],
            },
            {
                k: "p",
                t: "La información correspondiente al menor será suministrada por el padre, madre o representante legal. La respuesta a las preguntas relacionadas con datos de niños, niñas y adolescentes será de carácter facultativo, de conformidad con la normativa aplicable.",
            },
            { k: "h3", t: "6.3. Información que no se solicita" },
            {
                k: "p",
                t: "Miss Karencita no solicitará mediante el formulario información médica, diagnósticos, historias clínicas, tratamientos, discapacidades, fotografías, videos ni otros datos sensibles del menor, salvo que en el futuro se establezca una finalidad específica y se cumplan previamente los requisitos legales aplicables. Por lo anterior, se solicita a los usuarios no introducir información médica, diagnósticos ni otros datos sensibles en los campos de texto libre del formulario.",
            },
        ],
    },
    {
        n: 7,
        title: "Finalidades del tratamiento",
        blocks: [
            {
                k: "p",
                t: "Los datos personales suministrados serán tratados para las siguientes finalidades:",
            },
            {
                k: "ol",
                items: [
                    "Recibir y gestionar las solicitudes realizadas a través del sitio web.",
                    "Contactar al padre, madre o representante legal mediante teléfono, WhatsApp, correo electrónico u otros medios de contacto suministrados.",
                    "Conocer las necesidades generales de la familia relacionadas con los servicios de estimulación temprana.",
                    "Brindar información sobre los servicios ofrecidos por Miss Karencita.",
                    "Realizar procesos de orientación, caracterización y atención relacionados con los servicios ofrecidos.",
                    "Elaborar, cuando corresponda, planes personalizados de actividades de estimulación temprana.",
                    "Realizar seguimiento a la prestación de los servicios contratados o solicitados.",
                    "Gestionar solicitudes, preguntas, peticiones, quejas, reclamos o sugerencias.",
                    "Mantener registros administrativos y operativos relacionados con la atención de las familias.",
                    "Cumplir obligaciones legales y atender requerimientos de autoridades competentes.",
                    "Prevenir, detectar y gestionar situaciones relacionadas con seguridad de la información, fraude o uso indebido de los servicios.",
                ],
            },
            {
                k: "p",
                t: "Los datos personales no serán utilizados para finalidades incompatibles con las aquí informadas.",
            },
        ],
    },
    {
        n: 8,
        title: "Tratamiento de datos de niños, niñas y adolescentes",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita reconoce que los datos personales de niños, niñas y adolescentes tienen una protección especial. En consecuencia, el tratamiento de estos datos se realizará únicamente cuando resulte necesario para las finalidades informadas y de conformidad con la normativa aplicable. En particular:",
            },
            {
                k: "ol",
                items: [
                    "El tratamiento deberá responder y respetar el interés superior del niño, niña o adolescente.",
                    "Se deberán respetar sus derechos fundamentales.",
                    "La autorización será otorgada por el padre, madre o representante legal que se encuentre facultado para hacerlo.",
                    "Se informará al representante legal de manera clara sobre los datos que serán tratados, las finalidades del tratamiento y los derechos que le asisten.",
                    "Las preguntas relacionadas con datos de niños, niñas y adolescentes tendrán carácter facultativo.",
                    "Cuando resulte aplicable de acuerdo con la edad, madurez, autonomía y capacidad del menor para comprender el asunto, se respetará su derecho a ser escuchado y su opinión será valorada conforme a la normativa aplicable.",
                    "Miss Karencita evitará recolectar información de menores que no sea pertinente, adecuada y necesaria para las finalidades informadas.",
                    "No se utilizarán los datos del menor para finalidades diferentes de aquellas para las cuales fueron autorizados.",
                ],
            },
        ],
    },
    {
        n: 9,
        title: "Autorización para el tratamiento de los datos",
        blocks: [
            {
                k: "p",
                t: "La autorización para el tratamiento de los datos personales será solicitada antes o al momento de su recolección, mediante mecanismos que permitan conservar posteriormente prueba de la autorización otorgada. El padre, madre o representante legal que suministre información sobre un menor declara que actúa bajo su responsabilidad y que se encuentra facultado para otorgar la autorización correspondiente.",
            },
            {
                k: "p",
                t: "La autorización deberá permitir identificar, como mínimo:",
            },
            {
                k: "ul",
                items: [
                    "La persona que otorga la autorización.",
                    "Los datos o categorías de datos objeto de tratamiento.",
                    "Las finalidades del tratamiento.",
                    "La existencia de esta Política de Tratamiento de Datos Personales.",
                    "Los derechos del titular.",
                    "Los mecanismos disponibles para ejercer dichos derechos.",
                ],
            },
            {
                k: "p",
                t: "Miss Karencita conservará evidencia de las autorizaciones obtenidas, incluyendo, cuando resulte aplicable, la fecha, hora, versión de la política aceptada y demás información técnica necesaria para demostrar la autorización.",
            },
        ],
    },
    {
        n: 10,
        title: "Autorización para comunicaciones comerciales",
        blocks: [
            {
                k: "p",
                t: "El envío de información comercial, promociones, novedades, campañas o contenidos publicitarios será tratado como una finalidad independiente de la atención de la solicitud realizada por el usuario.",
            },
            {
                k: "p",
                t: "Cuando corresponda, Miss Karencita solicitará una autorización adicional y opcional para el envío de comunicaciones comerciales mediante WhatsApp, correo electrónico u otros canales autorizados. La negativa a otorgar esta autorización no impedirá que el usuario pueda solicitar información sobre los servicios ni recibir atención relacionada con una solicitud previamente realizada. El titular podrá retirar posteriormente esta autorización.",
            },
        ],
    },
    {
        n: 11,
        title: "Datos sensibles",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita evitará solicitar y recolectar datos sensibles cuando estos no sean necesarios para la finalidad del servicio. En particular, el formulario de contacto no está diseñado para recolectar información relacionada con:",
            },
            {
                k: "ul",
                items: [
                    "Diagnósticos médicos.",
                    "Enfermedades o condiciones de salud.",
                    "Tratamientos médicos.",
                    "Información biométrica.",
                    "Información sobre vida sexual.",
                    "Información cuyo uso indebido pueda generar discriminación.",
                ],
            },
            {
                k: "p",
                t: "Si excepcionalmente fuera necesario tratar algún dato sensible, se deberá analizar previamente la finalidad y cumplir los requisitos legales aplicables, incluyendo la obtención de la autorización correspondiente cuando sea exigible. Los titulares no están obligados a proporcionar datos sensibles.",
            },
        ],
    },
    {
        n: 12,
        title: "Tratamiento y almacenamiento de la información",
        blocks: [
            {
                k: "p",
                t: "Los datos suministrados mediante el sitio web serán procesados a través de una aplicación desarrollada con tecnologías de frontend y backend y podrán ser almacenados en una base de datos administrada por Miss Karencita o por proveedores tecnológicos contratados para tal finalidad.",
            },
            {
                k: "p",
                t: "El acceso a la información estará restringido a las personas que requieran acceder a ella para el desarrollo de las finalidades autorizadas. Miss Karencita implementará medidas razonables de seguridad para proteger la información almacenada y evitar accesos, modificaciones, divulgaciones o usos no autorizados.",
            },
        ],
    },
    {
        n: 13,
        title: "Encargados y proveedores tecnológicos",
        blocks: [
            {
                k: "p",
                t: "Para el desarrollo de sus actividades, Miss Karencita podrá contratar proveedores que actúen como Encargados del Tratamiento, tales como:",
            },
            {
                k: "ul",
                items: [
                    "Proveedores de alojamiento web o servidores.",
                    "Proveedores de infraestructura tecnológica.",
                    "Proveedores de servicios de correo electrónico.",
                    "Proveedores de servicios de mensajería o comunicación.",
                    "Proveedores de mantenimiento, soporte o desarrollo tecnológico.",
                    "Otros proveedores que requieran acceso limitado a los datos para prestar servicios a Miss Karencita.",
                ],
            },
            {
                k: "p",
                t: "Cuando corresponda, dichos proveedores deberán tratar la información únicamente para las finalidades autorizadas y adoptar medidas de seguridad y confidencialidad adecuadas. Miss Karencita no comercializará ni venderá los datos personales de sus usuarios o de los menores.",
            },
        ],
    },
    {
        n: 14,
        title: "Transmisión y transferencia de datos",
        blocks: [
            {
                k: "p",
                t: "Cuando resulte necesario para la prestación de servicios tecnológicos, los datos personales podrán ser transmitidos o transferidos a terceros que actúen como proveedores o Encargados del Tratamiento, siempre que se cumplan las condiciones y requisitos establecidos por la legislación colombiana.",
            },
            {
                k: "p",
                t: "En particular, si alguno de los servicios tecnológicos utilizados por Miss Karencita implica alojamiento, procesamiento o acceso a información desde servidores ubicados fuera de Colombia, se aplicarán las reglas correspondientes a las transferencias o transmisiones internacionales de datos personales. Miss Karencita no realizará transferencias de datos a terceros para fines de comercialización de información personal.",
            },
        ],
    },
    {
        n: 15,
        title: "Seguridad de la información",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita adoptará medidas técnicas, humanas y administrativas razonables y apropiadas para proteger los datos personales contra:",
            },
            {
                k: "ul",
                items: [
                    "Pérdida.",
                    "Destrucción.",
                    "Adulteración.",
                    "Acceso no autorizado.",
                    "Uso no autorizado.",
                    "Divulgación no autorizada.",
                    "Modificación indebida.",
                    "Tratamiento fraudulento.",
                ],
            },
            {
                k: "p",
                t: "Estas medidas podrán incluir controles de acceso, autenticación, gestión de permisos, protección de la infraestructura tecnológica, conexiones seguras, copias de respaldo, monitoreo y demás mecanismos de seguridad que resulten adecuados de acuerdo con la naturaleza de la información y los riesgos identificados. El acceso a los datos estará limitado al personal y proveedores que necesiten dicha información para cumplir las finalidades autorizadas.",
            },
        ],
    },
    {
        n: 16,
        title: "Conservación de los datos",
        blocks: [
            {
                k: "p",
                t: "Los datos personales serán conservados durante el tiempo que resulte necesario para cumplir las finalidades para las cuales fueron recolectados, atender las solicitudes de los titulares, mantener la relación con la familia y cumplir las obligaciones legales o contractuales aplicables.",
            },
            {
                k: "p",
                t: "Cuando los datos ya no sean necesarios para las finalidades autorizadas y no exista una obligación legal o contractual de conservarlos, se procederá a su eliminación, anonimización o disposición conforme a los procedimientos internos aplicables. La conservación de los datos no implica que estos puedan ser utilizados para finalidades diferentes de aquellas autorizadas.",
            },
        ],
    },
    {
        n: 17,
        title: "Derechos de los titulares",
        blocks: [
            {
                k: "p",
                t: "De acuerdo con la legislación colombiana, los titulares de los datos personales tienen derecho a:",
            },
            {
                k: "ol",
                items: [
                    "Conocer, actualizar y rectificar sus datos personales.",
                    "Solicitar prueba de la autorización otorgada, cuando corresponda.",
                    "Ser informados sobre el uso que se ha dado a sus datos personales.",
                    "Presentar consultas y reclamos relacionados con el tratamiento de sus datos.",
                    "Solicitar la revocatoria de la autorización cuando sea procedente.",
                    "Solicitar la supresión de sus datos personales cuando corresponda.",
                    "Acceder gratuitamente a los datos personales que hayan sido objeto de tratamiento.",
                    "Presentar quejas ante la Superintendencia de Industria y Comercio cuando consideren que se han vulnerado las disposiciones aplicables sobre protección de datos personales.",
                ],
            },
            {
                k: "p",
                t: "Cuando se trate de datos de un niño, niña o adolescente, estos derechos podrán ser ejercidos por quien se encuentre legitimado para actuar en su representación, de acuerdo con la legislación aplicable.",
            },
        ],
    },
    {
        n: 18,
        title: "Procedimiento para consultas y reclamos",
        blocks: [
            {
                k: "p",
                t: "Los titulares, sus representantes legales o las personas legitimadas podrán presentar consultas o reclamos relacionados con sus datos personales mediante los canales de contacto establecidos en esta política.",
            },
            { k: "h3", t: "18.1. Consultas" },
            {
                k: "p",
                t: "Las consultas deberán enviarse al correo karenestefaniaespinosa01@gmail.com. La solicitud deberá permitir identificar al titular y especificar la información requerida. Las consultas serán atendidas dentro de los términos establecidos por la legislación colombiana aplicable.",
            },
            { k: "h3", t: "18.2. Reclamos" },
            {
                k: "p",
                t: "El titular o su representante legal podrá solicitar:",
            },
            {
                k: "ul",
                items: [
                    "Corrección de datos.",
                    "Actualización de información.",
                    "Supresión de datos.",
                    "Revocatoria de la autorización.",
                    "Revisión de un tratamiento que considere contrario a la normativa aplicable.",
                ],
            },
            {
                k: "p",
                t: "El reclamo deberá incluir, como mínimo: identificación del solicitante, descripción de los hechos, solicitud concreta, datos de contacto y los documentos que considere pertinentes, cuando corresponda. Si el reclamo se encuentra incompleto, se solicitará al interesado que subsane la información necesaria para continuar con el trámite. Los términos de respuesta serán los establecidos en la Ley 1581 de 2012 y demás normas que la reglamenten o modifiquen.",
            },
        ],
    },
    {
        n: 19,
        title: "Responsable de atender las consultas y reclamos",
        blocks: [
            {
                k: "p",
                t: "La persona o área encargada de atender las solicitudes relacionadas con protección de datos personales será:",
            },
            {
                k: "ul",
                items: [
                    "Responsable: Karen Estefanía Espinosa Bermúdez.",
                    "Correo: karenestefaniaespinosa01@gmail.com.",
                    "Teléfono / WhatsApp: 310 861 3503.",
                ],
            },
        ],
    },
    {
        n: 20,
        title: "Privacidad de los menores",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita reconoce que la información relacionada con niños y niñas requiere un nivel especial de cuidado. Por esta razón:",
            },
            {
                k: "ul",
                items: [
                    "No se solicitarán datos de menores que no sean necesarios para las finalidades informadas.",
                    "No se solicitarán fotografías o videos del menor a través del formulario de contacto.",
                    "No se solicitará información médica como parte del proceso ordinario de contacto.",
                    "No se comercializarán los datos personales del menor.",
                    "No se utilizarán los datos del menor para finalidades diferentes de las autorizadas.",
                    "Se restringirá el acceso a la información.",
                    "Se procurará conservar únicamente la información necesaria para las finalidades informadas.",
                ],
            },
            {
                k: "p",
                t: "El padre, madre o representante legal deberá evitar ingresar información médica, diagnósticos u otros datos sensibles del menor en los campos de texto libre del formulario.",
            },
        ],
    },
    {
        n: 21,
        title: "Testimonios y contenido publicado en el sitio web",
        blocks: [
            {
                k: "p",
                t: "Los testimonios publicados en el sitio web tendrán carácter informativo y podrán utilizarse únicamente cuando se cuente con las autorizaciones necesarias para su publicación.",
            },
            {
                k: "p",
                t: "Los testimonios no deberán incluir información que permita identificar innecesariamente a niños, niñas o adolescentes ni revelar información sensible sobre ellos. Cuando se publique un testimonio proporcionado por una familia, se procurará limitar la información a la estrictamente necesaria para la finalidad comunicativa.",
            },
            {
                k: "p",
                t: "La autorización para el tratamiento de datos obtenida mediante el formulario de contacto no implica automáticamente autorización para publicar fotografías, videos, testimonios o historias personales con fines publicitarios. Cuando se requiera este tipo de utilización, se deberá obtener la autorización correspondiente.",
            },
        ],
    },
    {
        n: 22,
        title: "Cookies y tecnologías similares",
        blocks: [
            {
                k: "p",
                t: "El sitio web podrá utilizar cookies u otras tecnologías similares para permitir su funcionamiento, mejorar la experiencia del usuario, obtener información estadística o implementar funcionalidades digitales.",
            },
            {
                k: "p",
                t: "Cuando se utilicen cookies o tecnologías destinadas a finalidades que requieran información o autorización adicional, Miss Karencita proporcionará los avisos o mecanismos correspondientes. La información obtenida mediante estas tecnologías será tratada de acuerdo con las finalidades informadas y la normativa aplicable.",
            },
        ],
    },
    {
        n: 23,
        title: "Modificaciones a la política",
        blocks: [
            {
                k: "p",
                t: "Miss Karencita podrá modificar esta Política de Tratamiento de Datos Personales cuando resulte necesario debido a cambios legales, tecnológicos, operativos o relacionados con los servicios ofrecidos.",
            },
            {
                k: "p",
                t: "Cuando se realicen modificaciones sustanciales que afecten las finalidades del tratamiento o las condiciones bajo las cuales se obtuvieron las autorizaciones, se informará a los titulares a través de los mecanismos disponibles y se adoptarán las medidas que correspondan conforme a la normativa aplicable. La versión vigente de esta política estará disponible en el sitio web de Miss Karencita.",
            },
        ],
    },
    {
        n: 24,
        title: "Vigencia",
        blocks: [
            {
                k: "p",
                t: "La presente Política de Tratamiento de Datos Personales entra en vigencia a partir del 15 de diciembre de 2026 y permanecerá vigente mientras Miss Karencita realice actividades que impliquen el tratamiento de datos personales. Las bases de datos serán conservadas durante los períodos necesarios para cumplir las finalidades informadas y las obligaciones legales aplicables.",
            },
        ],
    },
    {
        n: 25,
        title: "Aceptación",
        blocks: [
            {
                k: "p",
                t: "Al diligenciar el formulario correspondiente y otorgar la autorización requerida, el padre, madre o representante legal declara haber sido informado sobre:",
            },
            {
                k: "ul",
                items: [
                    "Los datos personales que serán tratados.",
                    "Las finalidades del tratamiento.",
                    "Los derechos que le asisten.",
                    "El carácter facultativo de proporcionar información relacionada con el menor.",
                    "La existencia de esta Política de Tratamiento de Datos Personales.",
                    "Los mecanismos disponibles para presentar consultas, reclamos, solicitar la supresión de datos o revocar la autorización cuando corresponda.",
                ],
            },
            {
                k: "p",
                t: "La autorización será conservada como evidencia del consentimiento otorgado.",
            },
        ],
    },
];

export default function PoliticaDatos() {
    return (
        <main className="max-w-3xl mx-auto px-4 py-12 md:py-16">
            {/* Volver */}
            <Link
                href="/"
                className="inline-flex items-center gap-1 text-sm text-[#D4537E] hover:underline mb-8"
            >
                <i className="ti ti-arrow-left"></i> Volver al inicio
            </Link>

            {/* Encabezado */}
            <header className="mb-10">
                <p className="text-sm font-medium tracking-wide text-[#D85A30] mb-2">
                    MISS KARENCITA
                </p>
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#8a3d5a] leading-tight">
                    Política de Tratamiento de Datos Personales
                </h1>
                <p className="text-sm text-[#b09aa4] mt-3">
                    Versión 1.0 · Vigente desde el 15 de diciembre de 2026
                </p>
                <a
                    href="/politica-datos.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-5 border border-[#8a3d5a] text-[#8a3d5a] text-sm px-4 py-2 rounded-full hover:bg-[#8a3d5a] hover:text-white transition-colors"
                >
                    <i className="ti ti-download"></i> Descargar en PDF
                </a>
            </header>

            {/* Recuadro del responsable */}
            <div className="bg-[#f4eef3] border border-[#eadfe4] rounded-2xl p-5 mb-10">
                <dl className="space-y-2">
                    {responsable.map((r) => (
                        <div
                            key={r.label}
                            className="flex flex-col sm:flex-row sm:gap-3"
                        >
                            <dt className="text-sm font-medium text-[#8a3d5a] sm:w-48 shrink-0">
                                {r.label}
                            </dt>
                            <dd className="text-sm text-[#5f5e5a]">
                                {r.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>

            {/* Secciones */}
            <div className="space-y-10">
                {sections.map((s) => (
                    <section key={s.n}>
                        <h2 className="flex items-center gap-3 text-lg md:text-xl font-serif font-bold text-[#8a3d5a] mb-4 pb-2 border-b border-[#eadfe4]">
                            <span className="flex items-center justify-center w-7 h-7 rounded-md bg-[#8a3d5a] text-white text-sm shrink-0">
                                {s.n}
                            </span>
                            {s.title}
                        </h2>

                        {s.blocks.map((b, i) => {
                            if (b.k === "p") {
                                return (
                                    <p
                                        key={i}
                                        className="text-[#5f5e5a] leading-relaxed mb-4"
                                    >
                                        {b.t}
                                    </p>
                                );
                            }
                            if (b.k === "h3") {
                                return (
                                    <h3
                                        key={i}
                                        className="font-medium text-[#4b2e63] mt-5 mb-2"
                                    >
                                        {b.t}
                                    </h3>
                                );
                            }
                            if (b.k === "ul") {
                                return (
                                    <ul
                                        key={i}
                                        className="list-disc pl-5 space-y-1 text-[#5f5e5a] leading-relaxed mb-4 marker:text-[#D85A30]"
                                    >
                                        {b.items.map((it, j) => (
                                            <li key={j}>{it}</li>
                                        ))}
                                    </ul>
                                );
                            }
                            return (
                                <ol
                                    key={i}
                                    className="list-decimal pl-5 space-y-1 text-[#5f5e5a] leading-relaxed mb-4 marker:text-[#8a3d5a]"
                                >
                                    {b.items.map((it, j) => (
                                        <li key={j}>{it}</li>
                                    ))}
                                </ol>
                            );
                        })}
                    </section>
                ))}
            </div>

            {/* Pie */}
            <footer className="mt-12 pt-6 border-t border-[#eadfe4] text-center text-xs text-[#b09aa4]">
                <p>
                    Miss Karencita · Karen Estefanía Espinosa Bermúdez · Bogotá
                    D.C., Colombia
                </p>
                <p>karenestefaniaespinosa01@gmail.com · misskarencita.com</p>
            </footer>
        </main>
    );
}
