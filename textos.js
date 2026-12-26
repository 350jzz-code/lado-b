// LADO B · todos los textos de la app. Se pueden cambiar aquí sin tocar nada más.
const NOMBRE = "Lado B";

/* ---------- ANIMAL ----------
   Cada opción: [texto, [acción, gente, improvisa, se abre], lo que revela]
   Nunca se pregunta por animales: el resultado tiene que ser una sorpresa. */
const PREGUNTAS = [
  ["Te cancelan un plan a última hora. Lo primero que piensas:", [
    ["Por fin. Sofá.", [-1, -2, 0, 0], "Que te cancelen un plan te alivia. Lo pasas bien con gente, pero la batería la cargas a solas."],
    ["¿Quién más está libre?", [1, 2, 0, 0], "Buscas sustituto en dos minutos. El plan te daba igual; la compañía, no."],
    ["Con lo que me había organizado…", [0, 0, -2, 1], "No te duele el plan. Te duele el hueco que le habías hecho."],
    ["«Sin problema 😊». Hay problema.", [0, 0, 0, -2], "Dices que no pasa nada antes de comprobar si pasa algo."]]],
  ["Mañana entregas algo y vas fatal.", [
    ["Hago una lista con horas", [1, 0, -2, 0], "Cuando algo te asusta, lo conviertes en lista. Te calma más la lista que terminarla."],
    ["Empiezo por cualquier lado", [2, 0, 1, 0], "Prefieres equivocarte en marcha que acertar parándote."],
    ["Móvil hasta que el pánico haga su trabajo", [-2, 0, 1, 0], "Usas el pánico como despertador. Funciona, pero sale caro."],
    ["Pregunto al grupo cómo va", [0, 2, 0, 1], "Antes de medir el problema, mides cómo va el resto."]]],
  ["Te gusta alguien.", [
    ["Se lo digo. O se me nota, que es lo mismo", [1, 0, 0, 2], "No sabes disimular, y en el fondo te ahorra tiempo."],
    ["Investigo. Con método", [-1, 0, -2, -1], "Reúnes pruebas para no tener que arriesgarte sin ellas."],
    ["Lo sabe todo mi grupo menos esa persona", [0, 2, 0, -1], "Lo cuentas a todo el mundo menos a quien le toca."],
    ["Nada. Que lo adivine", [-1, -1, 0, -2], "Esperas que te lean la mente, y luego te decepciona que no lo hagan."]]],
  ["Fiesta donde casi no conoces a nadie.", [
    ["En diez minutos ya hablo con alguien", [1, 2, 1, 0], "Entras en sitios nuevos como si te estuvieran esperando."],
    ["Busco al perro o al gato de la casa", [-1, -2, 1, 1], "Entre cien personas, buscas a quien no te va a preguntar qué estudias."],
    ["Me quedo cerca de quien conozco y miro", [-2, 1, 0, -1], "Primero miras, luego existes. Te enteras de más que nadie."],
    ["Ya tengo pensada la hora de irme", [0, -1, -2, 0], "Disfrutas más de algo cuando sabes dónde está la salida."]]],
  ["Alguien de tu gente te hace algo feo.", [
    ["Se lo digo ese mismo día", [1, 0, 0, 2], "Prefieres una conversación incómoda hoy que una rara durante un mes."],
    ["Me enfrío unos días y luego hablo", [-2, 0, -1, 1], "No es que no te importe: es que no quieres hablar en caliente."],
    ["Hago como si nada, pero tomo nota", [0, 0, -1, -2], "Perdonas, pero llevas un archivo. Y la otra persona no sabe que existe."],
    ["Lo comento antes con alguien", [0, 2, 0, 0], "Necesitas una segunda opinión para saber si tu enfado tiene permiso."]]],
  ["En un viaje en grupo, tú eres…", [
    ["Quien lleva el documento compartido", [1, 1, -2, 0], "Organizas para el resto, y a ratos te preguntas quién organiza para ti."],
    ["Quien dice «ya veremos al llegar»", [0, 0, 2, 1], "Confías en tu yo del futuro. Casi siempre cumple."],
    ["Quien desaparece una tarde", [1, -2, 1, 0], "Quieres a tu gente, y también una tarde sin ella."],
    ["Quien consigue que nadie discuta", [-1, 2, 0, -1], "Notas la tensión antes que nadie y la apagas. Lo tuyo lo dejas para luego."]]],
  ["Tienes una idea que te encanta.", [
    ["La empiezo hoy, mal y rápido", [2, 0, 1, 0], "Tienes muchos comienzos. El entusiasmo te llega antes que el plan."],
    ["Se la cuento a todo el mundo", [0, 1, 0, 2], "Pensar en voz alta es tu forma de pensar."],
    ["No digo nada hasta que esté perfecta", [0, -1, -2, -1], "Enseñas el resultado y escondes lo que te ha costado. Por eso creen que te sale fácil."],
    ["La dejo madurar. A veces, meses", [-2, 0, 1, 0], "No es pereza, es cocción lenta. El riesgo es olvidarte de abrir el horno."]]],
  ["Domingo por la noche, sin nadie mirando.", [
    ["Preparo la semana", [0, 0, -2, 0], "El lunes te da menos miedo si ya lo has visto por escrito."],
    ["Audios largos con alguien", [0, 1, 0, 2], "Cierras la semana contándola. Lo que no cuentas no acaba de pasar."],
    ["Me lío con algo a las 23:40", [2, 0, 1, 0], "Tu energía no mira el reloj. Tu lunes, sí."],
    ["Música y pensar de más", [-2, -1, 0, -1], "Repasas conversaciones que los demás ya han olvidado."]]]
];
const EJES = [["Pausa", "Acción"], ["A solas", "Con gente"], ["Plan", "Improviso"], ["Me lo guardo", "Lo digo"]];
// Aviso sobre el eje donde ha quedado más a medias
const AMEDIAS = [
  "Arrancas o te frenas según el día. No es indecisión: depende de cuánto te importe.",
  "Ni alma de la fiesta ni ermita. Eliges a la gente con más cuidado de lo que parece.",
  "Planificas unas cosas y otras las sueltas sin mirar. Fíjate en cuáles: ahí está lo que te da miedo.",
  "Cuentas mucho, pero no lo importante. Casi nadie se da cuenta."
];
// clave: signos de acción, gente, improvisa, se abre
const ANIMALES = {
  "++++": { id: "delfin", n: "Delfín", hit: "Entras en una sala y sube el volumen.", dato: "Cada delfín tiene un silbido propio que funciona como un nombre. Los demás lo usan para llamarlo.", ciego: "Llenas los silencios antes de saber si a la otra persona le molestaban.", prueba: "Hoy, en una conversación, haz dos preguntas antes de contar lo tuyo." },
  "+++-": { id: "zorro", n: "Zorro", hit: "Caes bien rápido. Conocerte cuesta bastante más.", dato: "Oye a un ratón moverse bajo la nieve y salta a ciegas justo encima.", ciego: "Tu gente cree que lo sabe todo de ti. Tú sabes que no, y a veces te pesa.", prueba: "Cuéntale a alguien una cosa que siempre esquivas con una broma." },
  "++-+": { id: "lobo", n: "Lobo", hit: "Tu gente va delante, y tú decides por dónde.", dato: "Lo del «macho alfa» es casi un mito: en libertad, una manada suele ser una familia, y quienes guían son la madre y el padre.", ciego: "Cuidar y mandar se te mezclan. Desde fuera no siempre se distinguen.", prueba: "Deja que otra persona elija el próximo plan. Sin corregirlo." },
  "++--": { id: "suricata", n: "Suricata", hit: "Estás en el plan, pero vigilando que todo vaya bien.", dato: "Hacen turnos de guardia: una vigila de pie mientras el resto come tranquilo.", ciego: "Haces guardia incluso cuando nadie te lo ha pedido. Y nadie se entera.", prueba: "Di en voz alta «esto lo he hecho yo». Una vez. No pasa nada." },
  "+-++": { id: "ratel", n: "Ratel", hit: "Pides perdón mejor que permiso.", dato: "Tiene la piel tan suelta que, si algo lo agarra, puede girarse dentro de ella y morder.", ciego: "No todo lo que te frena es un enemigo. A veces es un buen consejo dicho regular.", prueba: "La próxima vez que te salga un «no» automático, espera diez segundos." },
  "+-+-": { id: "colibri", n: "Colibrí", hit: "Vas a mil. Y nadie sabe lo que te cuesta.", dato: "Su corazón puede pasar de mil latidos por minuto. Muchas noches entra en un letargo profundo para no quedarse sin energía.", ciego: "No avisas de que te agotas: desapareces. Y la gente se lo toma como algo personal.", prueba: "Manda un «estoy sin pilas, no es por ti» a quien tengas en visto." },
  "+--+": { id: "cabra", n: "Cabra montés", hit: "Ves una pared y calculas por dónde se sube.", dato: "En los Alpes, sus parientes trepan presas casi verticales solo para lamer la sal de las piedras.", ciego: "Subes tan bien sin ayuda que ya nadie te la ofrece.", prueba: "Pide ayuda con algo que podrías hacer sin nadie." },
  "+---": { id: "globo", n: "Pez globo", hit: "En silencio, estás montando algo enorme.", dato: "Hay un pez globo diminuto que dibuja en la arena círculos de dos metros. Tarda alrededor de una semana, sin parar.", ciego: "Enseñas la obra y te callas el trabajo. Luego te duele que digan «qué suerte».", prueba: "Enseña hoy algo a medias. Feo y sin terminar." },
  "-+++": { id: "nutria", n: "Nutria", hit: "Contigo la gente se relaja sin saber por qué.", dato: "Las nutrias marinas duermen flotando, a veces cogidas de la pata para no separarse.", ciego: "Te dejas llevar tan bien que a veces acabas donde no querías estar.", prueba: "Hoy, cuando pregunten «¿dónde vamos?», contesta un sitio. No «me da igual»." },
  "-++-": { id: "camaleon", n: "Camaleón", hit: "Encajas en todas partes. ¿Y en cuál descansas?", dato: "No cambia de color sobre todo para esconderse: lo usa para comunicarse y para regular su temperatura.", ciego: "Te adaptas tan rápido que la gente no sabe que has cedido.", prueba: "Lleva la contraria una vez hoy. En algo pequeño, como la música." },
  "-+-+": { id: "elefante", n: "Elefante", hit: "Te acuerdas de lo que te contaron hace dos años.", dato: "Cuando uno se asusta, los demás se acercan y lo tocan con la trompa para calmarlo.", ciego: "Recuerdas también lo malo, con fecha y hora. Y lo sacas.", prueba: "Elige un rencor viejo y pequeño. Decide que ya ha prescrito." },
  "-+--": { id: "cuervo", n: "Cuervo", hit: "No se te escapa nada. Tampoco lo dices.", dato: "Hay cuervos que reconocen durante años la cara de quien los trató mal, y avisan al resto.", ciego: "Sacas conclusiones de detalles y no preguntas. Aciertas mucho, pero no siempre.", prueba: "Coge una cosa que das por hecha de alguien y pregúntasela." },
  "--++": { id: "gato", n: "Gato", hit: "Vienes cuando quieres. Y si vienes, es de verdad.", dato: "Los gatos adultos casi no se maúllan entre ellos: el maullido lo reservan sobre todo para las personas.", ciego: "Crees que tu cariño se nota. Desde fuera, a veces parece indiferencia.", prueba: "Escribe a alguien sin motivo. Solo «me he acordado de ti»." },
  "--+-": { id: "pulpo", n: "Pulpo", hit: "Pareces en las nubes. Estás en ocho sitios a la vez.", dato: "La mayoría de sus neuronas no están en la cabeza, sino en los brazos: cada uno decide un poco por su cuenta.", ciego: "Lo tienes todo resuelto en la cabeza. Fuera, nadie ha visto nada.", prueba: "Saca una idea de la cabeza en diez minutos: nota, dibujo o audio." },
  "---+": { id: "ballena", n: "Ballena jorobada", hit: "Hablas poco, pero cuando hablas se te oye lejos.", dato: "Sus canciones se ponen de moda: pasan de un grupo a otro cruzando el Pacífico.", ciego: "Esperas el momento perfecto para decir las cosas, y a veces se pasa.", prueba: "Di hoy eso que llevas días preparando. La versión corta." },
  "----": { id: "erizo", n: "Erizo", hit: "Los pinchos son para quien no ha llamado antes.", dato: "Nace con las púas tapadas por la piel, para no hacer daño a su madre. Asoman al poco tiempo.", ciego: "Te cierras para que no te hagan daño, y también se queda fuera quien no iba a hacértelo.", prueba: "Contesta hoy a un «¿qué tal?» con la verdad, a una sola persona." }
};

/* ---------- CARTAS ---------- [nombre, a favor, lo que no ves, haz esto] */
const ARCANOS = [
  ["El Loco", "Te apetece empezar algo sin saber cómo acaba.", "Llamas libertad a no querer decidir.", "Da el primer paso de algo antes de sentir que puedes."],
  ["El Mago", "Ya tienes todo lo que necesitas para empezar.", "Impresionas mucho y terminas poco.", "Usa lo que hay encima de tu mesa. Nada de comprar otra libreta."],
  ["La Sacerdotisa", "Sabes la respuesta desde hace días.", "Te guardas algo que la otra persona necesita saber.", "Antes de pedir otra opinión, escribe la tuya."],
  ["La Emperatriz", "Algo que cuidas está creciendo, aunque despacio.", "Cuidas a todo el mundo y tú comes de pie.", "Haz algo rico, bonito o cómodo. Para ti."],
  ["El Emperador", "Toca poner orden, y se te da bien.", "Quieres controlar algo que no depende de ti.", "Pon un límite en una frase. Sin tres párrafos de excusas."],
  ["El Hierofante", "Alguien ya ha pasado por esto y te lo puede contar.", "Sigues una norma que nadie te ha explicado.", "Pregunta a alguien que te saque diez años."],
  ["Los Enamorados", "Hay una elección, y no va solo de amor.", "Quieres las dos cosas y esperas que decida el tiempo.", "Imagina que ya has elegido. ¿Alivio o pena? Ahí lo tienes."],
  ["El Carro", "Tienes impulso. Aprovéchalo hoy.", "Vas muy rápido hacia algo que quizá ya no quieres.", "Quita una distracción del camino. Solo una."],
  ["La Fuerza", "La calma te va a funcionar mejor que la razón.", "Aguantar también cansa, aunque se te dé bien.", "Responde más despacio de lo que te pide el cuerpo."],
  ["El Ermitaño", "Necesitas menos ruido, no más consejos.", "Te has apartado tanto que ya no te preguntan.", "Una hora sin móvil. Y luego, un mensaje a alguien."],
  ["La Rueda", "Algo cambia, y no lo has empujado tú.", "Esperas que la suerte haga tu parte.", "Pregúntate qué parte de esto sí puedes mover."],
  ["La Justicia", "Pronto encaja una cuenta pendiente.", "Llevas la lista de lo que te deben. ¿Y la de lo que debes?", "Reconoce tu parte antes de pedir la suya."],
  ["El Colgado", "Parar no es perder el tiempo esta vez.", "Te has acostumbrado a esperar.", "Mira el problema desde quien peor te cae."],
  ["La Muerte", "Algo se acaba y deja sitio. No es literal, tranquilidad.", "Mantienes con vida algo que ya terminó.", "Borra, tira o cierra una cosa que lleva meses acabada."],
  ["La Templanza", "La solución está en el punto medio, aunque sea aburrida.", "Por no molestar, lo dejas todo a medias tintas.", "Baja una cosa un 20 %. No la quites: bájala."],
  ["El Diablo", "Hay algo que te engancha y lo sabes.", "Dices «lo dejo cuando quiera». ¿Y cuándo quieres?", "Pasa 24 horas sin eso y mira qué echas de menos de verdad."],
  ["La Torre", "Se cae algo que estaba mal montado.", "Ya oías crujir esto y no dijiste nada.", "Di la verdad pequeña antes de que se haga grande."],
  ["La Estrella", "Vuelve la esperanza, sin fuegos artificiales.", "Te da vergüenza admitir lo mucho que lo deseas.", "Di en voz alta lo que quieres. Aunque suene grande."],
  ["La Luna", "No lo ves claro porque aún no está claro.", "Te estás montando una película con tres datos.", "No decidas de noche. Mañana a las once será más pequeño."],
  ["El Sol", "Va bien. Puedes disfrutarlo sin buscarle el fallo.", "Finges estar genial para no preocupar.", "Celebra algo pequeño, y con alguien."],
  ["El Juicio", "Te toca otra oportunidad con algo.", "Te sigues juzgando por quien eras hace dos años.", "Escribe a tu yo de entonces una frase. Que sea amable."],
  ["El Mundo", "Cierras una etapa, y la cierras bien.", "Ya has llegado y sigues corriendo.", "Mira lo que has hecho este año antes de pedirte más."]
];
const TEMAS = {
  "Alguien": ["¿Qué te gustaría que hiciera? ¿Se lo has dicho?", "Si no cambiara nada en seis meses, ¿te valdría?"],
  "Estudios o curro": ["¿Esto lo eliges tú o lo das por elegido?", "¿Qué harías si no pudieras decepcionar a nadie?"],
  "Mi gente": ["¿Con quién sales con más energía de la que tenías?", "¿A quién echas de menos y no se lo has dicho?"],
  "Yo": ["¿Qué harías distinto si nadie fuera a enterarse?", "¿Qué le dirías a alguien a quien quieres si estuviera en tu lugar?"]
};
const POSICIONES = ["Lo que hay", "Lo que no ves", "Tu siguiente paso"];

/* ---------- CIELO ---------- */
const SIGNOS = ["Aries", "Tauro", "Géminis", "Cáncer", "Leo", "Virgo", "Libra", "Escorpio", "Sagitario", "Capricornio", "Acuario", "Piscis"];
const SOL = ["Arrancas antes que nadie. Terminar es otra conversación.", "Lo bueno, despacio. Y que no te metan prisa.", "Curiosidad por todo, paciencia para poco.", "Cuidas a tu gente como si fuera un país.", "Quieres que se te vea, y que sea por algo bueno.", "Ves el fallo a tres metros. Sobre todo, el tuyo.", "Buscas lo justo para todo el mundo y te quedas sin elegir.", "O te importa mucho o no te importa nada.", "Necesitas horizonte. Si no lo hay, te lo inventas.", "Juegas a largo plazo, aunque no lo digas.", "Vas a tu aire, incluso dentro de un grupo.", "Absorbes el ambiente como una esponja."];
const LUNA = ["Te enfadas en tres segundos y se te pasa en cinco.", "Te calma lo de siempre: comida, manta, tu sitio.", "Para saber qué sientes, tienes que contarlo.", "Lo sientes todo, y con efecto retardado.", "Necesitas que te lo digan, no que te lo dejen caer.", "Cuando algo te duele, te pones a ordenar.", "El mal rollo ajeno te afecta más que el tuyo.", "Lo sientes a fondo y avisas tarde.", "Quitas peso con humor. A veces, demasiado pronto.", "Dices «estoy bien» y sigues trabajando.", "Te apartas un poco para entender lo que sientes.", "Lloras con un anuncio y luego lo niegas."];
const ASC = ["Pareces ir con prisa y con las ideas claras.", "Das calma antes de abrir la boca.", "Caes bien hablando. De lo que sea.", "Al principio observas; cuando adoptas a alguien, es para siempre.", "Se nota cuando llegas.", "Pareces tenerlo todo bajo control. Ja.", "Haces sentir a gusto a cualquiera.", "Impones un poco. Y lo sabes.", "Das ganas de apuntarse a tu plan.", "Pareces mayor de lo que eres.", "Cuesta clasificarte a primera vista.", "Pareces estar en otra parte, y a veces lo estás."];
// elemento del Sol + elemento de la Luna (0 fuego, 1 tierra, 2 aire, 3 agua)
const CHOQUES = {
  "00": "Fuego por fuera y por dentro: lo que se ve es lo que hay. El problema es bajar la llama.", "11": "Tierra con tierra: eres un sitio seguro. Moverte del sitio cuesta más.",
  "22": "Aire con aire: lo piensas todo, incluso lo que solo había que sentir.", "33": "Agua con agua: lo notas todo. Aprender a cerrar el grifo es tu asignatura.",
  "01": "Quieres correr y a la vez tener el suelo asegurado. Por eso a veces pisas gas y freno.", "02": "Lo dices antes de pensarlo y luego lo piensas durante horas.",
  "03": "Por fuera parece que puedes con todo. Por dentro te ha dolido el comentario de las 11.", "12": "Necesitas estabilidad y te aburres en cuanto la tienes.",
  "13": "Pareces una roca. Dentro hay marea, y pocos lo saben.", "23": "Explicas lo que sientes como si le pasara a otra persona."
};
const VIDA = ["", "Abres camino. Te cuesta pedir que te acompañen.", "Unes a la gente. Ojo con desaparecer en el intento.", "Tienes mucho que contar y mil formas de hacerlo.", "Construyes cosas que duran. La prisa te estropea.", "Te aburre lo fijo. El reto es quedarte en algo.", "Cuidas. Aprender a que te cuiden viene después.", "Vas al fondo de las cosas. A veces, sin billete de vuelta.", "Se te da bien llevar el timón. Suéltalo a ratos.", "Piensas en grande y te cuesta cerrar etapas."];
const ANIO = ["", "Año de empezar. Lo que siembres ahora aún no se ve.", "Año de esperar y juntarse. Menos empujar.", "Año de enseñar lo que haces.", "Año de currar en silencio. Los cimientos no salen en la foto.", "Año de cambios. Lleva equipaje ligero.", "Año de casa, vínculos y compromisos.", "Año de parar y entender. Está permitido.", "Año de recoger lo que has trabajado.", "Año de cerrar cosas para que quepan otras."];

/* ---------- ESCENA ---------- [imagen, pregunta, qué era, [[opción, lectura]…]] */
const ESCENA = [
  ["camino", "Vas por un bosque. Miras el camino. ¿Cómo es?", "El camino era tu momento actual", [["Recto y despejado", "Sabes por dónde vas. Comprueba que el destino sigue siendo tuyo."], ["Con muchas curvas", "Vas avanzando sin ver muy lejos. Eso también es avanzar."], ["Casi no se ve", "Estás en una parte sin instrucciones. No te has perdido: es que no hay mapa."], ["No hay. Lo voy haciendo", "Lo de otra gente no te sirve de guía. Cansa más, pero es tuyo."]]],
  ["llave", "En el suelo hay una llave. ¿Qué haces?", "La llave era una oportunidad", [["Me la guardo por si acaso", "Coleccionas opciones. Alguna caduca."], ["Busco qué abre", "Te tira más la curiosidad que la prudencia."], ["La dejo donde está", "Crees que las oportunidades son de otras personas. No siempre."], ["Busco a quién se le ha caído", "Antes de aprovechar algo, te aseguras de que no perjudica a nadie."]]],
  ["casa", "Ves una casa con una ventana. ¿Qué se ve dentro?", "La casa era tu mundo interior", [["Luz y gente hablando", "Tu refugio son otras personas. Cuando faltan, lo notas mucho."], ["Una lámpara y un sillón", "Tu refugio es la calma. La defiendes más de lo que explicas."], ["Está a oscuras", "Hay algo ahí dentro que llevas tiempo sin mirar."], ["La persiana está bajada", "Sabes bien lo que hay dentro. Lo que no quieres es que se vea."]]],
  ["agua", "Detrás de la casa hay agua. ¿Cómo está?", "El agua eran tus emociones", [["Quieta, como un espejo", "O tienes paz o lo tienes muy controlado. Tú sabrás cuál."], ["Un río que no para", "Sientes y sigues. No se te queda nada, ni siquiera lo bueno."], ["Mar con olas", "Ahora mismo te mueves mucho por dentro. Es agotador, y es vida."], ["Un pozo hondo", "Lo sientes muy abajo y te cuesta subirlo. Hay cuerda: se llama contarlo."]]],
  ["muro", "Al final hay un muro. ¿Qué haces?", "El muro era tu forma de tratar los problemas", [["Lo salto", "Tiras de fuerza. Funciona hasta que el muro es de los altos."], ["Busco la puerta", "Das por hecho que hay solución. Media solución ya la tienes."], ["Me siento y lo miro", "Necesitas entenderlo antes de moverte. Pon fecha, o te quedas a vivir."], ["Me doy la vuelta", "Saber irse también es una habilidad. Asegúrate de que no es costumbre."]]]
];

/* ---------- MANO ---------- [línea, instrucción, [[opción, lectura]…]] */
const MANO = [
  ["corazon", "La línea de arriba. ¿Dónde acaba?", "Corazón", [["Debajo del índice", "La tradición dice: idealizas. Buscas a alguien y le pones el listón de una película."], ["Debajo del dedo corazón", "La tradición dice: quieres mucho, pero te haces esperar."], ["Entre los dos", "La tradición dice: equilibrio entre entregarte y cuidarte."]]],
  ["cabeza", "La línea del medio. ¿Cómo va?", "Cabeza", [["Recta", "Se lee como mente práctica: datos primero, drama después."], ["Curva hacia abajo", "Se lee como imaginación. Útil para crear y también para montarte películas."], ["Corta", "Se lee como decisión rápida. No es menos cabeza: son menos vueltas."]]],
  ["vida", "La que rodea el pulgar. ¿Cómo es?", "Vida", [["Curva muy abierta", "Se lee como energía hacia fuera: planes, gente, movimiento."], ["Pegada al pulgar", "Se lee como energía que se administra. Eliges bien dónde la gastas."], ["Con cortes o ramas", "Se lee como cambios de rumbo. No mide los años que vives: eso es un bulo."]]],
  ["dedos", "Compara índice y anular. ¿Cuál es más largo?", "Dedos", [["El índice", "La tradición lo asocia a llevar la voz cantante."], ["El anular", "La tradición lo asocia a crear, arriesgar y que te miren un poco."], ["Son iguales", "La tradición lo asocia a mediar. Te llaman cuando hay lío."]]]
];

/* ---------- DÚO ---------- */
const DILEMAS = [["Saber leer mentes", "Ser invisible"], ["Llegar una hora antes", "Llegar veinte minutos tarde"], ["Que te digan la verdad, aunque duela", "Que te la digan con cuidado, aunque tarde"], ["Viaje organizado al minuto", "Billete de ida y ya"], ["Un audio de siete minutos", "Una llamada sin avisar"], ["Perder todas las fotos", "Perder todos los chats"], ["Cenar con alguien famoso", "Cenar con tu yo de 40"], ["Trabajo que te encanta, pagado regular", "Trabajo que te da igual, bien pagado"], ["Discutir y arreglarlo hoy", "Dormir y hablar mañana"], ["Vivir sin música", "Vivir sin series"], ["Que te conozcan mucho pocas personas", "Que te conozca un poco mucha gente"], ["Ciudad enorme", "Pueblo con mar"], ["Que lean tus notas del móvil", "Que vean tu historial de búsqueda"], ["Volver a los 12 sabiendo lo de ahora", "Saltar a los 30 una semana"], ["Sorpresa de cumpleaños", "Que por favor no hagan nada"], ["Decir siempre lo que piensas", "No poder contar nunca un secreto"]];

/* ---------- MONEDAS ---------- 64 hexagramas del I Ching: [nombre, lectura] */
const HEX = [0,
  ["Lo creativo", "Hay fuerza de sobra. Falta dirección."], ["Lo receptivo", "Hoy se avanza escuchando, no empujando."], ["Dificultad inicial", "Empezar cuesta. No significa que esté mal."], ["La inexperiencia", "Pregunta. Que se note que no lo sabes."], ["La espera", "Aún no. Come algo mientras tanto."], ["El conflicto", "Tener razón no te va a dar lo que quieres."], ["El ejército", "Necesitas orden y a alguien más. No más ganas."], ["La unión", "Elige con quién. Lo demás viene solo."],
  ["Pequeña fuerza", "Avanza poquito. Hoy no se puede más, y vale."], ["El porte", "Pisas terreno delicado. Tacto."], ["La paz", "Va bien. Cuídalo mientras va bien."], ["El estancamiento", "No fluye. No insistas en la misma puerta."], ["Comunidad", "Esto se resuelve en grupo y con las cartas a la vista."], ["Gran posesión", "Tienes más de lo que crees. Compártelo."], ["La modestia", "Haz menos ruido y te harán más caso."], ["El entusiasmo", "Contagias. Comprueba que no sea solo humo."],
  ["El seguimiento", "Esta vez no te toca guiar. Y está bien."], ["Arreglar lo estropeado", "Esto viene de atrás. Límpialo de una vez."], ["El acercamiento", "Se abre una puerta. No estará abierta siempre."], ["La contemplación", "Aléjate dos pasos y vuelve a mirar."], ["Morder", "Hay algo atravesado. Dilo claro."], ["La gracia", "Muy bonito por fuera. ¿Y por dentro?"], ["La desintegración", "Se cae solo. No lo sujetes."], ["El retorno", "Vuelves a ti. Despacio, pero vuelves."],
  ["La inocencia", "Hazlo sin segundas intenciones."], ["Gran fuerza contenida", "Guarda la energía. Pronto la vas a usar."], ["La alimentación", "Mira qué te metes en la cabeza cada día."], ["Exceso de peso", "Es demasiado. Suelta algo antes de romperte."], ["El abismo", "Es una mala racha, no tu forma de ser. No la pases en soledad."], ["El fuego", "Lo ves claro porque alguien te da luz. Agradécelo."], ["La influencia", "Hay atracción. Deja que sea mutua."], ["La duración", "No hace falta intensidad. Hace falta mañana otra vez."],
  ["La retirada", "Irte a tiempo es ganar."], ["Gran poder", "Puedes. La pregunta es si debes."], ["El progreso", "Se empieza a notar. Deja que te vean."], ["La luz oculta", "Hoy no te luzcas. Guárdalo para quien lo valore."], ["El clan", "La respuesta está en casa, sea lo que sea tu casa."], ["La oposición", "Pensáis distinto. No hace falta un ganador."], ["El obstáculo", "Rodéalo. Y pide ayuda."], ["La liberación", "Ya ha pasado. Puedes bajar los hombros."],
  ["La disminución", "Menos cosas y mejor hechas."], ["El aumento", "Sopla a favor. Aprovecha."], ["La resolución", "Toca decirlo. Con firmeza y sin rabia."], ["El encuentro", "Llega algo tentador. Lee la letra pequeña."], ["La reunión", "Junta a tu gente. Hace falta."], ["La subida", "Escalón a escalón. No hay ascensor."], ["El agotamiento", "No es falta de talento: es falta de descanso."], ["El pozo", "Tienes un recurso que no usas. Baja a buscarlo."],
  ["La revolución", "Cambio grande. Que sea en su momento."], ["El caldero", "Algo se está cocinando. No abras la tapa."], ["El trueno", "Susto. Luego, risa."], ["La montaña", "Quietud. Hoy, ni un mensaje más."], ["El desarrollo", "Va lento porque va en serio."], ["La novia", "Ojo al papel que te toca en esto. ¿Lo elegiste?"], ["La abundancia", "Estás en lo alto. Disfruta sin miedo a la bajada."], ["El viajero", "Estás de paso. Ligereza y buenos modales."],
  ["Lo suave", "Gota a gota. Convences más que gritando."], ["La alegría", "Compártela. En solitario dura poco."], ["La dispersión", "Lo duro se está ablandando. Ayuda un poco."], ["La limitación", "Un límite claro te va a dar libertad."], ["La verdad interior", "Dilo como lo sientes. Se va a notar."], ["Pequeño exceso", "Hoy, cosas pequeñas. Las grandes, otro día."], ["Después de cruzar", "Ya está hecho. No lo estropees retocando."], ["Antes de cruzar", "Casi. Los últimos metros, con cuidado."]
];
