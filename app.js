// app.js - CDSN BGS (la pagina index.html solo tiene la estructura)
const VERSION="v2.85";
const FONDO="fondo.jpg";   // v1.48: fondo de la web. Para quitarlo, dejarlo vacío: const FONDO="";
if(FONDO)document.body.classList.add("confondo");
const NOVEDADES=[
 ["v2.85","31/12/2026",["🔧 Arreglado: La Crónica salía vacía y ponía «Sin conexión» al abrir la web"]],
 ["v2.84","31/12/2026",["📚 Hemeroteca en PDF: al final de La Crónica, una franja abre la carpeta con todos los números de la edición en papel, para leerlos, descargarlos o imprimirlos"]],
 ["v2.83","31/12/2026",["🧭 Hoy › «Por visitar» trae rutas: los sistemas sin datos recientes, en tramos cortos y ordenados por cercanía, con los años luz de cada salto. Se puede copiar el tramo entero","🚀 «Hacer este tramo» lo deja fijo arriba y tacha cada sistema cuando llegan sus datos nuevos. Se guarda solo en tu dispositivo"]],
 ["v2.82","31/12/2026",["📈 Evolución: la gráfica de sistemas, controlados y alertas es ahora la misma para todos y empieza el 25 de noviembre. Antes cada móvil apuntaba la suya, solo los días que abrías la web"]],
 ["v2.80","30/12/2026",["📡 La portada de La Crónica dice también cuánto hace de los últimos datos, cómo está EDDN y cuánto hace del último mensaje de «nuestros» sistemas. Junto al tick sale su hora"]],
 ["v2.79","30/12/2026",["🎖 Al pie de La Crónica, los mandos de Caballeros de Sion"]],
 ["v2.78","29/12/2026",["📰 Nueva «Edición en papel»: en la portada, una franja lleva al periódico del día, para leerlo, imprimirlo o guardarlo en PDF"]],
 ["v2.77","28/12/2026",["📷 La excursión de la semana estrena fotos del juego: nueve lugares llevan ya una captura, con el nombre de su autor. Tócala para verla grande","🙋 En los otros cinco sigue el dibujo. Si has estado allí, manda tu captura al almirante y sale con tu nombre"]],
 ["v2.76","28/12/2026",["📡 El estado de EDDN, arriba, separa dos cosas: el punto dice si llegan mensajes de toda la red, y «nuestro» cuánto hace del último de uno de nuestros sistemas. Antes se ponía en rojo solo porque nadie había pasado por los nuestros","⚪ Si el escucha lleva más de una hora sin subir datos, el punto sale blanco: no se sabe cómo está EDDN"]],
 ["v2.75","28/12/2026",["🧾 El último parte de cada mes trae al final las cuentas: lo que han costado los partes diarios y la sonda de RAXXLA"]],
 ["v2.74","28/12/2026",["🛸 Las expansiones leves de los sistemas históricos pasan también a la línea agrupada: una a una quedan solo las de bastiones y sistemas de CMDRs de CDSN"]],
 ["v2.73","28/12/2026",["⚔ Un conflicto pendiente que nadie ha vuelto a ver desde el último tick ya no dice «empieza en el próximo tick»: sale como CONFLICTO SIN CONFIRMAR, y hay que visitarlo","🛸 Los avisos leves de expansión salen uno a uno solo en bastiones, históricos y sistemas de CMDRs de CDSN; los demás, juntos en una línea que se abre al tocarla"]],
 ["v2.72","27/12/2026",["☰ El menú en el móvil ya no deja huecos: cada apartado ocupa todo el ancho, con los botones de dos en dos"]],
 ["v2.71","27/12/2026",["🔊 Ahora se puede escuchar todo: cada mensaje de La Crónica (comunicados, SITREP, noticias, sonda, bitácora, anuncios y cuaderno del Padrino) lleva su icono","📰 Al final de La Crónica, un botón la lee entera, y eliges qué apartados. Abajo sale una barra con pausa, saltos y velocidad"]],
 ["v2.70","27/12/2026",["🎄 La web se viste de Navidad: guirnalda, luces, cintas y muérdago en la cabecera. Hasta el 6 de enero"]],
 ["v2.69","26/12/2026",["🔧 Hoja nueva: Ingenieros (en ☰ › Qué hacer). Eliges qué quieres mejorar y te dice quién lo hace, dónde está, qué pide y qué hay que llevarle. Están los 38, de nave y de a pie","📐 Con dos apartados más: qué poner en cada módulo según el uso de la nave, y dónde conseguir y cambiar los materiales. En proceso de estudio"]],
 ["v2.68","26/12/2026",["🌿 El Cuaderno de campo dice qué especie es cada planta y cuánto paga, y «Dónde se cobra más» reúne los cinco planetas más rentables cerca de nuestros sistemas","🌌 Y estrena fondo: una selva de noche con plantas que brillan"]],
 ["v2.67","26/12/2026",["🔭 Excursiones cerca de casa: seis lugares a menos de 420 años luz de Catun se turnan con los viajes largos, cada uno con su dibujo. El primero sale el lunes 28"]],
 ["v2.66","26/12/2026",["⚖ Consejos al día con Law & Disorder: nueva sección «Delitos y mala fama», con los niveles de delito y cómo se limpia cada uno. El escáner de órdenes de muerte ya no existe en el juego"]],
 ["v2.65","26/12/2026",["💀 El escudo avisa cuando llega el SITREP: ojos verdes y «SITREP RECIBIDO» en la cabecera. Tócalo y vas directo al parte. Se apaga al leerlo o a las 12 horas"]],
 ["v2.64","26/12/2026",["💀 El escudo de la cabecera crece y cobra vida: ojos encendidos, halo dorado y un destello que lo cruza"]],
 ["v2.63","26/12/2026",["⚖ Aviso legal y créditos al pie de la web: de quién es el juego, de dónde salen los datos y quién hizo los dibujos","🔒 Privacidad y cookies: qué datos se guardan, para qué y cómo pedir que se borren. Está en «Acerca de»"]],
 ["v2.62","26/12/2026",["📡 Señal entrante: durante las 48 horas siguientes a cada transmisión de la sonda, el símbolo de RAXXLA de la cabecera se llena de ruido y lanza ondas de radar, con un anillo de luces que se va apagando. Al tocarlo se abre la transmisión y se descifra"]],
 ["v2.61","26/12/2026",["📡 La sonda RAXXLA transmite cifrado: ruido, símbolos que cambian y un botón para descifrar el parte","🔗 Cada pista del parte lleva a la web donde se habla de ella, y al final está la señal original"]],
 ["v2.60","26/12/2026",["🔧 El concesionario estrena Taller: eliges nave y para qué la quieres, y te monta un equipo pieza a pieza con lo que cuesta de verdad, seguro incluido. Se abre ya montada en Coriolis o en EDSY","🔔 Y Novedades: qué estaciones de CDSN ganan o pierden naves, y la nave de la semana, una distinta cada lunes"]],
 ["v2.59","25/12/2026",["🌀 El símbolo de RAXXLA de la cabecera cobra vida: las piezas se abren, giran, encajan y se iluminan, y luego se convierte en un interrogante y en la sonda","🛡 En el ordenador, la barra de La Crónica enseña el estado del escuadrón: sistemas controlados, alertas graves y pilotos de hoy. Al tocarlo se va a Hoy"]],
 ["v2.58","25/12/2026",["⚖ El concesionario compara dos naves, cara a cara, y te dice la estación de CDSN más cercana que vende cada una","🛒 Y si dudas, «¿Cuál me compro?»: pones el presupuesto y a qué te dedicas, y te propone tres naves de las que vendemos"]],
 ["v2.57","25/12/2026",["🚀 El concesionario enseña la ficha de cada nave: precio, velocidad, escudo, blindaje, carga, plataforma y armas. Son datos aproximados"]],
 ["v2.56","25/12/2026",["🛰 La cabecera de todas las hojas lleva la misma barra de servidores que La Crónica: una luz y 12 bloques, uno por hora"]],
 ["v2.55","25/12/2026",["🚀 Hoja nueva: El concesionario. Eliges una nave y te dice qué estaciones de CDSN la venden, de más cerca a más lejos (en ☰ › Qué hacer)","🌿 Hoja nueva: Cuaderno de campo, con la vida y las rarezas que los pilotos encuentran cerca de nuestros sistemas (en ☰ › Galaxia)","🔭 Hoja nueva: La excursión de la semana, un lugar curioso de la galaxia cada lunes, con su historia y lo lejos que está de Catun (en ☰ › Galaxia)"]],
 ["v2.54","25/12/2026",["🛰 La franja de arriba de La Crónica pasa a fondo negro con letra ámbar, que se lee mejor. El estado de los servidores lleva una luz y 12 bloques, uno por hora: verde en línea, ámbar mantenimiento y rojo sin respuesta"]],
 ["v2.53","24/12/2026",["🎄 Los comunicados del almirante pueden llevar una cinta corrida con los nombres de todos los miembros: se pone una línea [cinta] en la noticia. Al tocarla se para"]],
 ["v2.52","23/12/2026",["🚀 RAXXLA: el lanzamiento de la sonda queda siempre al final de sus transmisiones, como origen de la misión","📌 Almirantazgo, Noticia fija: en la vista previa las noticias antiguas salen plegadas, con el titular y sus botones a la vista"]],
 ["v2.51","23/12/2026",["📌 Almirantazgo, Noticia fija: la más reciente sale arriba, en el texto y en la vista previa, y «Otra noticia» la añade la primera"]],
 ["v2.50","23/12/2026",["📄 Cada comunicado del almirante se puede guardar entero en PDF, también los de la hemeroteca: botón «Guardar en PDF»"]],
 ["v2.49","23/12/2026",["📌 Un comunicado del almirante se puede marcar para que salga siempre arriba del todo en La Crónica. En el Almirantazgo, 📌 Noticia fija: botón «Fijar arriba»"]],
 ["v2.48","23/12/2026",["🖼 Los comunicados del almirante pueden llevar dibujo (también en la hemeroteca y el buscador). En el Almirantazgo, 📌 Noticia fija tiene el botón «Subir imagen»"]],
 ["v2.47","22/12/2026",["⚔ Conflictos terminados: si el resultado no se vio en el juego, lo dice: «(deducido)» por el salto de influencia o «(sin confirmar)» por el marcador","📖 Almirantazgo: vuelve a proponer las victorias para la Bitácora"]],
 ["v2.46","22/12/2026",["🛟 Si GitHub falla, la web sigue con la última copia buena en vez de quedarse vacía","📱 El botón de menú ☰ ya no se sale en los móviles estrechos","⚠ Alertas: con datos viejos ya no salta la alarma (pide visitar el sistema), salen las guerras terminadas y VENTAJA BAJA avisa por debajo de 7 puntos","⌨ Buscador: «Ver en La Crónica» encuentra también las noticias agrupadas, F2 enseña todos los sistemas y las teclas ya no se anulan entre sí","📊 Los conflictos de resultado desconocido ya no cuentan como empates ni derrotas"]],
 ["v2.45","22/12/2026",["⌨ Buscador: F2 Sistemas (con el expediente de cada uno), F4 todos los SITREP, F6 Comunicados, F8 Anuncios del tablón y F9 RAXXLA (cuaderno del Padrino y partes de la sonda)","⌨ Órdenes nuevas: «CMDR nombre» y una fecha como 21-12"]],
 ["v2.44","21/12/2026",["📰 La Crónica, más corta: arriba el titular y «Qué hacer hoy», con el análisis completo plegado debajo","📡 El parte de la sonda sale entero solo el día en que llega; el resto de la semana, una línea que lleva a él","📊 Un solo cuadro con el balance de la semana y los que más suben y bajan","🗞 A la vista, las noticias de hoy; las de los días anteriores, plegadas","🛠 La alerta grande y la portada dan ya la misma hora del próximo tick, y la barra de servidores cabe entera en el móvil"]],
 ["v2.43","21/12/2026",["◄ En el buscador, al abrir un resultado: «Volver a la lista» (también ESC y atrás) y «Ver en La Crónica», que te lleva a esa noticia en su sitio"]],
 ["v2.42","21/12/2026",["💾 El buscador se abre a pantalla completa, con los resultados en la misma pantalla azul (toca una línea para leerla entera)"]],
 ["v2.41","21/12/2026",["💾 El buscador también busca en los SITREP de la IA y en el tablón de anuncios"]],
 ["v2.40","21/12/2026",["💾 El buscador también encuentra los comunicados del almirante y las entradas de la bitácora"]],
 ["v2.39","21/12/2026",["💾 Arriba, junto al símbolo de RAXXLA, un acceso directo al buscador de La Crónica (BUSCADOR)"]],
 ["v2.38","21/12/2026",["💾 Buscador retro en La Crónica: pantalla azul «Amiga OS» para buscar en las noticias (sistemas, facciones, CMDR) con la palabra resaltada"]],
 ["v2.37","21/12/2026",["📡 El último parte semanal de la sonda sale cada día en la portada, después del SITREP"]],
 ["v2.36","21/12/2026",["🛠 La barra de ◆ Bastiones ya no se monta sobre el anuncio de la columna"]],
 ["v2.35","21/12/2026",["🧹 La cinta de la portada ya no repite falsas anomalías de RAXXLA (los cuerpos del sistema Soontill)"]],
 ["v2.34","21/12/2026",["🟢 Nuevo símbolo verde arriba: te lleva a «¿Dónde está RAXXLA?»","🛡 Al tocar el escudo de La Crónica vuelves a su portada"]],
 ["v2.33","21/12/2026",["📓 Las pestañas de la bitácora de MK1 EL PADRINO ya caben enteras en pantallas estrechas"]],
 ["v2.32","21/12/2026",["🛠 Almirantazgo: retoque en la pestaña 🌀 Raxxla"]],
 ["v2.31","20/12/2026",["⬇ Nuevas pestañas Descargas y 🔗 Enlaces (en el menú ☰, apartado 📦 RECURSOS): archivos y webs útiles que sube el almirante"]],
 ["v2.30","20/12/2026",["🐢 El teletipo de la portada corre más despacio, para que se lean bien los titulares"]],
 ["v2.29","20/12/2026",["📢 Los anuncios pueden llevar enlaces a secciones de La Crónica: el del Padrino lleva directo a su bitácora en 🌀 ¿Dónde está RAXXLA?"]],
 ["v2.28","20/12/2026",["🛠 Almirantazgo: más detalle en la pestaña 🌀 Raxxla"]],
 ["v2.27","20/12/2026",["🛠 Almirantazgo: retoques en la pestaña 🌀 Raxxla"]],
 ["v2.26","20/12/2026",["🛠 Almirantazgo: más ajustes en la pestaña 🌀 Raxxla"]],
 ["v2.25","20/12/2026",["🛠 Almirantazgo: preparativos en la pestaña 🌀 Raxxla"]],
 ["v2.24","19/12/2026",["🕗 El pie del parte de la IA dice el día y la hora a la que llegó: «Recibido de Claude Haiku 5.5 el 19/12 a las 20:23 · …»"]],
 ["v2.23","19/12/2026",["📓 Cuando MK1 EL PADRINO actualiza su cuaderno, sale «NUEVO» en su bitácora y un aviso en La Crónica (hasta que la abres)","🗺 RAXXLA: mapa de los ecos, con las interceptaciones, nuestros sistemas y la triangulación","🌀 El parte de la IA puede traer, un día de cada tres, una línea «Desde el cuaderno del Padrino» (toca para ir a RAXXLA)","⏳ Los últimos 30 minutos antes del tick, la cinta de La Crónica se pone ámbar: «TICK EN 12 MIN · ÚLTIMA OPORTUNIDAD PARA MISIONES»"]],
 ["v2.22","19/12/2026",["📓 Bitácora de MK1 EL PADRINO en 4 secciones: 📜 Dossier histórico, 🧭 Sistemas, búsquedas y vectores, ❓ Hipótesis y anomalías y 📈 Espectrogramas, con imágenes que se amplían y audios que se escuchan; [[Sistema]] abre su ficha"]],
 ["v2.21","19/12/2026",["📓 RAXXLA: «Bitácora de MK1 EL PADRINO», con su retrato en cabina; al abrirla salen sus anotaciones, que el almirante escribe en el Almirantazgo (pestaña nueva 🌀 Raxxla)"]],
 ["v2.20","19/12/2026",["🌀 RAXXLA más corto: las 🔴 anomalías arriba en tarjeta; estaciones y portanaves en una línea cada uno (nombre, sistema y fecha), los repetidos juntos con ×N, 3 a la vista y el resto en «Ver los restantes»"]],
 ["v2.19","19/12/2026",["🌀 RAXXLA: lista de exclusión (raxxla_excluir.txt en cdsn-datos, se edita a mano) y fuera los cuerpos que solo llevan el nombre de su sistema, como «Soontill 1» en el sistema Soontill (a petición de MK1 EL PADRINO)"]],
 ["v2.18","18/12/2026",["🔧 Mantenimiento de Frontier con gracia: un mecánico dando martillazos, mensajes absurdos que van cambiando, una barra de «instalando paciencia» que nunca termina, el minijuego «aprieta tuercas», casco de obra en los escudos de la cabecera y una luz roja que recorre el borde de la pantalla mientras dura. Arreglada la llave que tapaba el texto en el móvil"]],
 ["v2.17","18/12/2026",["🛡 Arranque: después de los 2 segundos quieto, el escudo avanza hacia la pantalla hasta llenarla y se desvanece dejando ver la web, como si lo atravesaras"]],
 ["v2.16.1","18/12/2026",["🌀 RAXXLA: la credibilidad de cada interceptación ya no repite la explicación (está resumida al final); y si no se sabe el sistema, pone «Sistema desconocido»"]],
 ["v2.16","18/12/2026",["☰ Menú nuevo: un solo desplegable con todo, agrupado (La Crónica, Qué hacer, Escuadrón, Noticias por tema, Nuestros sistemas y Galaxia), en todas las páginas. Sustituye a la fila de pestañas y a la barra de temas de La Crónica; donde estás sale en naranja y se cierra al elegir, tocando fuera o con Esc"]],
 ["v2.15","17/12/2026",["🛰 Al lado del estado de los servidores, barra de historial como la de Uptime Kuma: una raya por comprobación (cada 5 min), verde en línea, ámbar mantenimiento y roja sin respuesta, de las últimas 12 h (6 h en el móvil) y el % en línea; al pasar el ratón, la hora de cada una"]],
 ["v2.14","17/12/2026",["🔵 Aro de color alrededor de los logos de la cabecera de La Crónica, del mismo color que los ojos y latiendo con ellos: rojo rápido (riesgo alto), ámbar respirando (medio), verde casi fijo (bajo) y gris sin parte"]],
 ["v2.13.1","17/12/2026",["🛰 El estado de los servidores también sale en la cinta de La Crónica, junto a la hora galáctica"]],
 ["v2.13","17/12/2026",["🛰 Estado de los servidores de Frontier arriba, al lado de EDDN: 🚀 en línea (o7), 🔧 MANTENIMIENTO (la llave aprieta la tuerca) o 🔌 SIN RESPUESTA, con el tiempo que lleva; si EDDN se queda callado más de 15 min, también avisa. En La Crónica y en Hoy sale una franja mientras no funcionan y «SERVIDORES DE VUELTA» con lo que ha durado (3 horas). Lo consulta el escucha cada 5 min"]],
 ["v2.12.1","17/12/2026",["🌀 RAXXLA: las estaciones y asentamientos pasan a 🟡 curioso (los puede bautizar quien coloniza el sistema) y los nombres con etiqueta de escuadrón («… | LORX») a 🟢; 🔴 solo para el códice y los cuerpos celestes"]],
 ["v2.12","17/12/2026",["🌀 La Crónica: nueva hoja «¿Dónde está RAXXLA?», en honor a MK1 EL PADRINO y su búsqueda de la verdad: el cuaderno de interceptaciones del escucha (portanaves, señales y lugares con Raxxla, Rueda Oscura, Omphalos o Soontill), con su credibilidad 🟢🟡🔴, la distancia a nuestro sistema más cercano y la triangulación de la semana. Un 🔴 sale en portada"]],
 ["v2.11","17/12/2026",["⚔✉ Conflictos TERMINADOS: cuando el juego da un conflicto por acabado, sale VICTORIA ✓ (verde), DERROTA (rojo) o EMPATE con el marcador final y lo que se conserva, se gana o se pierde, en vez de no salir nada; el radar hace lo mismo"]],
 ["v2.10","17/12/2026",["🧭 Hoy: lista «Por visitar» con los sistemas que llevan más de 3 días y medio sin datos, en el orden del escucha v12.12 (bastiones, arquitectos de CDSN y, al final, los históricos 🏛); también ordena los DATO OBSOLETO de «qué hacer hoy»","Sistemas: columna nueva «7 días» con los puntos ganados (▲) o perdidos (▼) en la semana","📈📉 La Crónica: tarjeta con los 5 sistemas que más suben y los 5 que más bajan en 7 días","VENTAJA BAJA salta con menos de 7 puntos (antes 5), igual que el escucha"]],
 ["v2.08","05/12/2026",["🗒 La Crónica: nueva hoja «Tablón de anuncios» con todos los anuncios donde salen comandantes de CDSN, clavados en un corcho; al tocar uno se abre el original a tamaño completo"]],
 ["v2.08","04/12/2026",["⚔ Contribuciones y Almirantazgo: las bajas en zona de conflicto salen aparte y ya no cuentan como acciones (antes cada baja era una acción y los créditos contaban dos veces)"]],
 ["v2.07","03/12/2026",["📌 Almirantazgo: fijar un anuncio para que salga siempre en el recuadro junto al parte"]],
 ["v2.06","03/12/2026",["📰 Anuncios más pequeños, como en un periódico: un recuadro al lado del parte y fajas tipo clasificados (▸ leer más); salen varios a la vez"]],
 ["v2.05","03/12/2026",["🖼 Los anuncios pueden llevar imagen (línea «img: archivo.jpg» en anuncios.txt)","🚽 Nuevo anunciante en La Crónica"]],
 ["v2.04","03/12/2026",["⚙ Almirantazgo: nombres de los pilotos que comparten con el plugin CDSN, y quién lo tiene instalado con qué versión (⚠ si está anticuada)"]],
 ["v2.03","03/12/2026",["🚀 Almirantazgo: pestaña Flota con las naves que comparten los pilotos desde el plugin (rol, carga, salto y dónde están)"]],
 ["v2.02","03/12/2026",["📡 Cabecera de La Crónica: las novedades se leen bien sobre la banda naranja (tinta oscura; rojo oscuro si hay algo grave)"]],
 ["v2.01","03/12/2026",["📡 Cabecera: «N novedades desde el último parte» con dos antenas que buscan señal cuando hay algo nuevo"]],
 ["v2.00","02/12/2026",["📡 «Desde el último parte» pasa a la cabecera de La Crónica y de Hoy: un toque lo despliega; en rojo solo si hay una bajada de más de 1 punto o una alerta grave"]],
 ["v1.99","02/12/2026",["🎖 Almirantazgo: pestaña Órdenes para mandar sobre el parte de la IA","⚠ El parte avisa al pie si da un porcentaje que no está en los datos","🔗 Los enlaces de anuncios y noticias se pueden tocar"]],
 ["v1.98","02/12/2026",["🌐 Almirantazgo: el contador de visitas ya muestra las cifras (se leen a través del servidor de CDSN)"]],
 ["v1.97","02/12/2026",["🤝 Nueva pestaña Contribuciones: ranking de 7 y 30 días, sistemas donde se empuja y últimas acciones, con lo que comparten los CMDRs desde el plugin CDSN de EDMC","⚙ Almirantazgo: pilotos que comparten con el plugin"]],
 ["v1.96","02/12/2026",["🌐 Almirantazgo (⚙ Ajustes): contador de visitas a la web (hoy, semana, mes y total) desde GoatCounter"]],
 ["v1.95","01/12/2026",["👥 La Crónica: «Pilotos en nuestros sistemas» (visitas de los últimos 7 días, los más visitados, horas de más movimiento, rutas de paso y sistemas sin visitas), debajo de «Desde el último parte»","📰 La Crónica con 3 días a la vista y las obras nuevas de todos los sistemas en una línea al día"]],
 ["v1.94","01/12/2026",["📰 La Crónica más corta: a la vista solo los 4 últimos días (lo anterior con «Ver días anteriores»); las obras nuevas, en una línea por sistema y día; los cambios de población, en una línea al día"]],
 ["v1.93","01/12/2026",["Qué hacer hoy (parte de la IA): los iconos 📦📜🔭⚔ salen detrás del nombre del sistema y, si la tarea propone algo concreto (p. ej. una ruta de comercio), ese icono sale resaltado y los demás atenuados"]],
 ["v1.92","01/12/2026",["◆ Bastiones: los que llevan más de 3 días y medio sin datos salen con su nombre entre paréntesis y, al abrir la lista, subrayados en morado con los días sin datos","DATO OBSOLETO: basta con saltar al sistema y hacer el escáner de exploración con EDMC; no hace falta atracar"]],
 ["v1.91","01/12/2026",["Retiradas: una facción en estado Retirada que vuelve a estar por encima del 2,5 % cancela la retirada y se queda; ya no sale como hueco ni como retirada (p. ej. Beasts of Bestia en Burr, 11,6 %)"]],
 ["v1.90","30/11/2026",["📊 El balance sale todos los días en La Crónica: «Balance de los últimos 7 días», que se rehace cada día a las 12:00"]],
 ["v1.89","30/11/2026",["📜 LLAMADA A FILAS: tres viñetas nuevas (el vigía con prismáticos, el rinoceronte y «TERRITORIO CDSN»); ya son siete y van rotando"]],
 ["v1.88","30/11/2026",["🔥 Rutas → Minería: hotspots de nuestros sistemas (painita ×5 con solape en DB-X d1-112, musgravita ×3 en Catun…) y los mejores hotspots a 60 ly o menos de Catun por mineral (painita, platino, monacita, musgravita, diamantes, ópalos, tritio), de edtools.cc"]],
 ["v1.87","30/11/2026",["🪨 Rutas → Minería: qué se puede minar en cada anillo de nuestros bastiones (láser o núcleo, si es prístino y sus hotspots), la demanda de cada mineral y el recordatorio de vender en una estación de CDSN (no en un portanaves)"]],
 ["v1.86","30/11/2026",["⭐ Rutas → Minería: arriba, los puntos de minería de nuestros sistemas (solapes de hotspots), como la painita del anillo 2 A de Hyades Sector DB-X d1-112, de los mejores del juego"]],
 ["v1.85","30/11/2026",["📊 Balance de la semana en La Crónica (domingos y lunes): sistemas controlados, bastiones que suben y bajan, conflictos ganados y perdidos y obras","⚙ En el Almirantazgo se puede apagar la publicación del parte en Discord"]],
 ["v1.84","30/11/2026",["📦 Rutas comerciales a CDSN en Hoy: dónde comprar y en qué estación nuestra vender con más beneficio (40 ly o menos, bastiones primero), y pestaña ⛏ Minería con los minerales que mejor pagan nuestras estaciones. La ruleta, si sale COMERCIO, propone una ruta"]],
 ["v1.83","30/11/2026",["📦 Almirantazgo (⚙ Ajustes): espacio que ocupamos en GitHub (cdsn-datos y cdsn-web, ficheros más grandes y subidas de las últimas 24 h)"]],
 ["v1.82","30/11/2026",["«Dato viejo» pasa a llamarse «DATO OBSOLETO» y salta a las 84 h (3 días y medio); la línea de Bastiones dice cuántos llevan más de 3 días y medio sin datos, y el parte de la IA pone «pasar con EDMC» como tarea de bastión"]],
 ["v1.81","30/11/2026",["⏭ El próximo tick que se ve en la web es siempre el de la galaxia (+24 h desde el último), el mismo que usa el parte de la IA; la previsión por sistemas ya no lo adelanta"]],
 ["v1.80","30/11/2026",["🎉 Cuando termina una obra en un sistema cuyo arquitecto es de CDSN, La Crónica le felicita por su nombre («¡Formidable, CMDR!», diez felicitaciones distintas)"]],
 ["v1.79","29/11/2026",["📡 «Desde el último parte»: qué ha llegado del escucha después del último parte de la IA (sistemas con datos nuevos, controlados al día tras el tick, cambios de influencia de 1 punto o más con los bastiones primero, conflictos y noticias nuevas). En La Crónica junto a la Bitácora, en Hoy arriba a la derecha y en el Almirantazgo (📡 Parte). En el móvil va plegada"]],
 ["v1.78","29/11/2026",["📰 Botón de La Crónica abajo a la derecha en todas las pestañas: el globo dorado dice cuántas noticias hay desde la última vez que la abriste y, si hay un parte nuevo de la IA, late con el color de su riesgo. Al tocarlo se abre La Crónica","El escudo de la cabecera también abre La Crónica y lleva un punto dorado mientras haya un parte sin leer"]],
 ["v1.77","29/11/2026",["⏭ Una sola hora del próximo tick en toda la web (cabecera, Llamada a filas, La Crónica) y en el Almirantazgo; con el escucha v12.7 la calcula él para todos"]],
 ["v1.76","29/11/2026",["◆ Menos repetición: las tarjetas (Territorio, Alertas, Tráfico) y las franjas salen solo en Hoy; en el Radar, solo la franja roja de lo crítico; en el resto, la línea resumen, que al tocarla lleva a Hoy","«A avisar hoy» en texto seguido, un CMDR detrás de otro","«Alrededor» agrupado por sistema nuestro: cuántas facciones en expansión pueden llegar y cuántas están a punto de empezar (toca para ver la lista). Fuera las que no alcanzan ningún sistema nuestro y los datos de más de 7 días"]],
 ["v1.75","29/11/2026",["◆ La pestaña Hoy vuelve a ir rápida: «Alrededor» enseña las 15 expansiones más cercanas a nuestros sistemas (había más de 2.000; con un botón para verlas todas)"]],
 ["v1.74","29/11/2026",["◆ En «qué hacer hoy» (Hoy y el parte) los bastiones van siempre primero, en su propio grupo; después Defender, Ganar, Crecer y Mantener la vista","En el parte, la línea dice «Bastiones ahora» (es el estado actual, no el del momento en que se escribió el parte)"]],
 ["v1.73","29/11/2026",["🛰 El botón de nueva versión ya actualiza de verdad: antes, la caché del navegador podía seguir sirviendo la versión vieja unos minutos"]],
 ["v1.72","29/11/2026",["◆ Los imprescindibles pasan a llamarse BASTIONES. Arriba de «qué hacer hoy» (en Hoy y en el parte) una línea con su estado; al tocarla, la lista con 🟢🟠🔴","🎡 Ruleta en Hoy: «¿Qué te apetece hacer hoy?» (combate, comercio, exploración, misiones o sorpréndeme) y te propone la mejor tarea para eso","Qué hacer hoy por objetivos: 🛡 Defender · ⚔ Ganar · 📈 Crecer · 👁 Mantener la vista (datos viejos), con iconos de qué hace falta (⚔ 📦 📜 🔭 🚀), también en el parte de la IA"]],
 ["v1.71","29/11/2026",["⚙ Ajustes en el Almirantazgo: interruptores para encender o apagar anuncios, bitácora, LLAMADA A FILAS, comunicados, operaciones propias, el SITREP FLASH automático y el aviso de nueva versión","🟢/⚪ Cada operación, anuncio, noticia fija y entrada de la bitácora se puede apagar sin borrarla ([off])"]],
 ["v1.70","29/11/2026",["📖 BITÁCORA: anécdotas y efemérides del escuadrón (récords de tráfico, victorias, sistemas nuevos) en un panel como el de servicios de las estaciones. Sale en La Crónica y en su sección 📖 Bitácora. El almirante aprueba o descarta las propuestas y escribe anécdotas desde el Almirantazgo","Anuncios, dibujos de LLAMADA A FILAS y entradas de la bitácora cambian cada 5 minutos, al azar y sin repetir, con un fundido suave"]],
 ["v1.69","29/11/2026",["Almirantazgo: al escribir ya no salta el texto al principio ni se pierde el cursor (solo se actualizan la vista previa y los avisos)"]],
 ["v1.68","28/11/2026",["📢 Anuncios del Almirantazgo al final del informe, al estilo de un periódico antiguo: uno distinto cada día (EDMC y EDDN, colonizar, elecciones sin violencia…). Se escriben en anuncios.txt, desde el Almirantazgo (pestaña 📢 Anuncios)","Informes con el texto justificado"]],
 ["v1.67","28/11/2026",["🛰 Aviso de nueva versión: cuando hay una versión nueva de la web sale abajo un satélite emitiendo; al tocarlo se actualiza al momento (adiós a quedarse en una versión vieja por la caché)"]],
 ["v1.66","28/11/2026",["🛡 Las noticias y tareas de «posible ataque» o «actividad inusual» en un sistema con operación propia ya no salen en rojo: salen como OPERACIÓN PROPIA, con lo que estamos haciendo (p. ej. Burr)"]],
 ["v1.65","28/11/2026",["El aviso ⚠ TRANSMISIÓN INTERCEPTADA parpadea mucho más despacio"]],
 ["v1.64","28/11/2026",["📜 LLAMADA A FILAS con 4 dibujos que van cambiando: uno distinto cada día"]],
 ["v1.63","28/11/2026",["📡 SITREP ESPECIAL: el almirante puede pedir un parte a mano desde el Almirantazgo (pestaña 📡 Parte), con una indicación para la IA y eligiendo si retrasa o no el parte siguiente"]],
 ["v1.62","28/11/2026",["✒ Los comunicados llevan la firma del almirante Ortem Ed Der con su pie («Almirante — Caballeros de Sión · Veritas est vita») y el sello estampado en tinta, que nunca sale igual: cada comunicado tiene su ángulo, su carga de tinta y su desgaste","El Almirantazgo luce el sello a color del almirante"]],
 ["v1.61","28/11/2026",["📌 Los comunicados del almirante, como un bando clavado: papel usado y rasgado, chincheta roja y el sello del almirante Ortem Ed Der (escudo de su familia) abajo a la derecha"]],
 ["v1.60","28/11/2026",["📜 El informe de inteligencia de la IA, en papel de pergamino claro (texto oscuro, sistemas en granate): se lee mejor que sobre el fondo oscuro"]],
 ["v1.59","28/11/2026",["Nuevo fondo de la web: los tres emblemas Elite, muy oscurecidos para no molestar la lectura (en el PC, centrado y sin estirar)"]],
 ["v1.58","28/11/2026",["Comunicados del almirante: el último, arriba y recortado a dos líneas («▸ leer completo»); los demás en «📌 Más comunicados» con enlace a la Hemeroteca","Portada un par de segundos más (mientras cargan los datos) y con el correo ortemedder@gmail.com abajo","Los ojos del logo usan el último parte si tiene menos de 24 h (antes se apagaban a medianoche hasta el parte siguiente)"]],
 ["v1.57","28/11/2026",["Almirantazgo más recogido: centrado y con un ancho máximo, para ver Sistema, Qué hacemos y Hasta de un vistazo"]],
 ["v1.56","28/11/2026",["🔑 ACCESO: ALMIRANTAZGO (…/cdsn-web/#almirantazgo): el almirante edita desde la web operaciones, noticia fija, imprescindibles, arquitectos y miembros, con autocompletado de sistemas, comprobación de errores y vista de los cambios antes de subirlos a GitHub. Solo guarda con su token"]],
 ["v1.55","28/11/2026",["📜 LLAMADA A FILAS: cartel en La Crónica, debajo del parte, con los CMDR de CDSN a avisar, su sistema, qué pasa y qué hacer (solo cuando hay alguien a quien avisar)"]],
 ["v1.54","28/11/2026",["🚨 FLASH: si hay algo muy grave en un sistema imprescindible (nivel 1 o 2) con dato reciente, sale un cartel rojo arriba en La Crónica y en Hoy, al momento y sin gastar tokens. Si sigue activo 1 h y hace 10 h o más del último parte, llega un SITREP FLASH de la IA (parte extraordinario)","🛡 Operaciones propias: lo que escribe el almirante en operaciones.txt (p. ej. apoyar a Beasts en Burr) sale como OPERACIÓN PROPIA en vez de bajada o posible ataque, no hace saltar el FLASH y la IA lo explica","Secciones de La Crónica sin noticias: sello «SIN NOVEDAD» con una frase (verde en Conflictos y Thargoides, porque ahí es buena noticia)","Anarquías: el botón «Anárquicos» ya no sale cortado"]],
 ["v1.53","28/11/2026",["📣 A AVISAR HOY sube arriba del todo en Hoy (debajo del parte), para verlo sin bajar"]],
 ["v1.52","28/11/2026",["🔵 La cabecera de La Crónica lleva el logo azul de Caballeros de Sion (redondo, y el de la derecha ya no sale en espejo); los ojos siguen encendiéndose según el riesgo"]],
 ["v1.51","28/11/2026",["Nombres de CMDR de CDSN más discretos: en La Crónica y el parte, en dorado y negrita (sin caja ni destello, para leer de corrido); en Hoy, insignia pequeña solo con el nombre («👤 Nombre · avísale»)","La cinta del parte dice «puede contener errores de desencriptado»"]],
 ["v1.50","28/11/2026",["📣 En Hoy, al final de «qué hacer hoy», la lista A AVISAR HOY: los CMDR de CDSN arquitectos de un sistema con alerta grave, conflicto o bajada (máximo 3 sistemas por CMDR), con su sistema y qué pasa, y un botón para copiarla y pegarla en Discord. Si no hay nadie a quien avisar, no sale"]],
 ["v1.49","28/11/2026",["🛡 Los CMDR de Caballeros de Sion salen con insignia dorada y un destello cada 5 segundos cuando se les nombra (alertas, Hoy, La Crónica, el parte y las fichas); los arquitectos de otros escuadrones no la llevan. La web los reconoce sola, el parte de la IA no gasta más"]],
 ["v1.48","28/11/2026",["🌌 Fondo de la web con una foto del almirante Ortem Ed Der (planeta, estación y SRV); las tarjetas son algo transparentes para que se vea"]],
 ["v1.47","27/11/2026",["🖼 Pantalla de arranque con foto de fondo (captura del almirante Ortem Ed Der) y la versión abajo"]],
 ["v1.46","27/11/2026",["Informe de inteligencia más compacto: la cabecera dice SITREP AM // PARTE MATUTINO o SITREP PM // PARTE VESPERTINO, sin línea aparte, y la cinta lleva el estado y la fecha arriba y el PARTE N.º solo en el pie"]],
 ["v1.45","27/11/2026",["La cabecera de La Crónica dice AÑO · EDICIÓN (una por día) y el informe PARTE N.º (uno por parte de la IA), para no confundirlos","🎉 Noticia cuando Caballeros de Sion entra en un sistema nuevo (con el arquitecto si es de CDSN, ¡enhorabuena!) y 📉 si deja de estar en uno"]],
 ["v1.44","27/11/2026",["🛰 El parte de la IA sale ahora por tick: SITREP PM (Parte Vespertino) 2 h después del tick y, si no se detectó el tick, SITREP AM (Parte Matutino) a las 08:00. Si hay dos el mismo día, arriba el PM y debajo el AM plegado","El parte avisa de los sistemas con datos de más de 2 días (hay que pasar con EDMC) y valora si lo que pidió el anterior ha servido","⚙ Las alertas se calculan una sola vez en el servidor (alertas.json) y las usan igual la web y el parte de la IA, para que siempre digan lo mismo"]],
 ["v1.43","27/11/2026",["👤 Sistemas de CMDRs de CDSN: si el arquitecto es miembro, el sistema lleva 👤 junto al nombre y sus alertas en Hoy dicen «👤 arquitecto: X (CDSN) · avísale»","Nuevo orden en todo (Hoy, franjas, Radar): primero lo que se puede perder hoy (día decisivo, derrota, retirada, posible ataque, hueco); después, por grupos: ◆ imprescindibles nivel 1, ◇ nivel 2, 👤 sistemas de CMDRs de CDSN, 🏛 históricos y el resto; dentro de cada grupo, de más a menos grave","Cinta SIGINT con letra más gruesa"]],
 ["v1.42","27/11/2026",["🔍 Buscadores más visibles en todas las pestañas: borde naranja, más altos, lupa que late hasta que escribes y ✕ para borrar de un toque"]],
 ["v1.41","27/11/2026",["👀 Los ojos de las calaveras de la cabecera de La Crónica se encienden según el riesgo del parte del día: rojos y parpadeando rápido (alto), ámbar respirando (medio), verdes casi fijos (bajo) y apagados si no hay parte"]],
 ["v1.40","27/11/2026",["Cinta SIGINT más baja (menos de la mitad): sello mini con el logo a la izquierda, la línea principal limpia y debajo, en pequeño, N.º · RECIBIDO hora y modelo (Haiku) · foco · graves · tick · STOP"]],
 ["v1.39","27/11/2026",["La cinta SIGINT del Informe de inteligencia trae más datos, como un telegrama: ⌖ foco (el sistema más urgente del parte), ▲ alertas graves, ◷ próximo tick y hora del parte con STOP","Lleva estampado el sello del ESTADO MAYOR con el logo de Caballeros de Sion y el número del parte (cada día un poco distinto, como un tampón de verdad)"]],
 ["v1.38","27/11/2026",["📰 La Crónica se abre en modo lectura: sin franjas ni resumen arriba, cabecera de una línea y las pestañas recogidas en ☰. Si hay algo crítico sale ⚠ junto al ☰ (al tocarlo, la alerta). En el PC, columna más ancha y letra algo mayor. Al ir a otra pestaña todo vuelve como estaba"]],
 ["v1.37","27/11/2026",["◆ Franja fija de SISTEMAS PRINCIPALES (imprescindibles de nivel 1 y 2): en verde «sin novedad» si todo va bien; si no, los que tienen algo, de más a menos grave. Si no cabe en una línea, corre como un teletipo. Al tocarla se para y salen los sistemas para abrir su ficha","La franja naranja de actividad inusual ya no repite los sistemas principales"]],
 ["v1.36","27/11/2026",["Orden de las alertas en Hoy, por gravedad: 1) lo que se puede perder ya (día decisivo, derrota, retirada, posible ataque, hueco), 2) lo grave (riesgo de retirada, ventaja baja…), 3) conflictos en marcha (disputado, pendientes), 4) avisos y 5) buenas noticias; y dentro de cada grupo, los imprescindibles de nivel 1, los de nivel 2, los históricos y el resto. Vale para Hoy, las franjas de arriba y la lista del Radar","Hoy: los imprescindibles con alerta grave (por ejemplo un hueco) suben a rojo también aquí","Hoy más limpio: los sistemas normales que solo tienen una expansión enemiga cerca van juntos en un botón al final"]],
 ["v1.35","27/11/2026",["Resumen nuevo en la cabecera, en una línea: 🛡 controlados/sistemas · 🔴 alertas graves · 👥 tráfico de hoy. Al tocarlo se despliegan las tarjetas: Territorio (con barra, imprescindibles e históricos), Alertas (graves en grande, avisos aparte y lo más urgente) y Tráfico (con el de ayer y la gráfica de los últimos días)"]],
 ["v1.34","27/11/2026",["Línea de estado más corta: ⏱ antigüedad de los datos · 🟢/🔴 EDDN y su último mensaje · ⏭ próximo tick (deja el dedo o el ratón encima para la explicación)"]],
 ["v1.33","27/11/2026",["◇ Imprescindibles de nivel 2 (sistemas donde lo importante es no perder presencia, como Hyades Sector DB-X d1-112 por el solape de painita): PRESENCIA EN PELIGRO en rojo si la influencia baja del 10 %, BAJADA en rojo desde 1,5 puntos en un día y EXPANSIÓN ENEMIGA en rojo"]],
 ["v1.32","27/11/2026",["⚠ HUECO EN HISTÓRICO / IMPRESCINDIBLE: si otra facción entra en retirada en uno de nuestros sistemas históricos o imprescindibles, deja hueco para que entre una facción de fuera. Sale en rojo si hay expansiones enemigas que pueden llegar (dice cuántas y la más cercana) y en naranja si no","En La Crónica, esas retiradas pasan de Oportunidades a Conflictos, marcadas como urgentes"]],
 ["v1.31","27/11/2026",["◆ Sistemas IMPRESCINDIBLES: los elige el almirante en imprescindibles.txt (cdsn-datos), por niveles; los de nivel 1 llevan ◆ dorado junto al nombre en todas las listas y en la ficha (los de otros niveles, ◇)","🏛 Sistemas HISTÓRICOS: los heredados (anteriores a la colonización, de arquitectos.txt) llevan 🏛","En un imprescindible de nivel 1, BAJADA, ACTIVIDAD INUSUAL y PROBABLE POWERPLAY pasan de aviso a grave (rojo), salta VENTAJA BAJA con menos de 10 puntos (en vez de 5) y BAJADA desde 1,5 puntos (en vez de 3)","El parte de la IA los tiene en cuenta y los pone primero","La Crónica más limpia: el Vecindario en una sola noticia al día (toca «ver resumen» para ver cada facción); las retiradas de otras facciones en nuestros sistemas pasan a la nueva sección 🎯 Oportunidades (dejan hueco para crecer); los avisos «Expansión activo» de cada sistema se juntan en una sola noticia al día, y los «Elecciones/Guerra activo» repetidos ya no salen si está la noticia del conflicto"]],
 ["v1.30","27/11/2026",["🛰 Nuevo sello del Informe de inteligencia: tira de papel descifrada «SIGINT // CDSN // CRÍTICO, VIGILANCIA o NOMINAL // fecha», en rojo, ámbar o verde según el riesgo del parte, con letra de máquina de escribir gastada (sustituye a «ACCESO: ALMIRANTAZGO»)","📌 La noticia fija del almirante ya no sale en la franja amarilla de arriba (se cortaba y no se leía): ahora va entera en La Crónica, justo debajo del Informe de inteligencia, como COMUNICADO DEL ALMIRANTE"]],
 ["v1.29","27/11/2026",["La Crónica de Sion renovada: emblemas, estrellas, banda HUD con AÑO y N.º de edición (fecha galáctica) y las noticias de hoy, teletipo con los titulares, colores por sección y sellos de URGENTE","La web abre ahora en La Crónica","ÚLTIMA HORA en una franja roja compacta (solo si hay algo urgente en 24 h); la portada es el Informe de inteligencia","El parte de la IA como INFORME DE INTELIGENCIA, con semáforo de riesgo y la cinta de telegrama «puede tener errores de desencriptado»","🔊 Escuchar parte: lo lee en voz alta con la voz del móvil u ordenador","Si el parte llega roto: ⚠ TRANSMISIÓN INTERCEPTADA POR FUERZAS HOSTILES","La noticia fija pasa al final, como reportaje"]],
 ["v1.28","27/11/2026",["🧠 PARTE DEL DÍA en La Crónica: cada día a las 15:00 la IA (Claude) escribe el parte de inteligencia de CDSN: titular, lo esencial, puntos clave, qué hacer hoy y una oportunidad","Los sistemas del parte se pueden tocar para abrir su ficha; si la IA cita un sistema que no conocemos, sale marcado ⚠","Debajo, quién lo escribió, cuántos sistemas estaban al día tras el tick y lo que costó; y los partes de días anteriores","Franja con el titular arriba de Hoy","Durante la prueba salen juntos los partes de Haiku, Sonnet y Opus para compararlos"]],
 ["v1.27","26/11/2026",["RESISTENCIA de cada sistema (alta, media o baja): ventaja sobre la segunda, número de facciones, población, si es minero (economía o un overlap de hotspots a 20 ly o menos) y si la estación es de CDSN. Sale en la ficha con sus motivos","PROBABLE POWERPLAY ⚡ (naranja) en vez de POSIBLE ATAQUE cuando hay pico de visitas, Powerplay en el sistema, portanaves y la bajada es pequeña","Con resistencia alta y una bajada de menos de 3 puntos, el aviso baja a ACTIVIDAD INUSUAL","Overlaps de minería (Platino, Painita y LTD) cerca de cada sistema, en la ficha","Con el escucha v12.6: anillos del sistema (tipo y si están vírgenes), sus hotspots y los minerales que compran nuestras estaciones; también cuentan para la resistencia"]],
 ["v1.26","26/11/2026",["Pestaña Anarquías (versión previa a Law & Disorder): los sistemas anárquicos a 30 ly o menos de cada sistema que controla CDSN, con la distancia, su facción y estado, población y puerto grande","Dos vistas: por sistema nuestro o por anárquico; NUEVO 🆕 durante 7 días cuando aparece uno; se actualiza una vez al día (EDSM)","Desde el 9/12 también cuenta los sistemas Criminales de Law & Disorder"]],
 ["v1.25","26/11/2026",["Historial de 60 días (escucha v12.5): en Gráficos › Influencia, CDSN contra las otras facciones del sistema","Zonas de conflicto por día y portanaves de los últimos 60 días, en Gráficos y en la ficha de cada sistema"]],
 ["v1.24.3","26/11/2026",["Arreglado: salía ESTACIÓN DAÑADA por una obra en construcción (o ya terminada). Ahora solo avisa de daños, ataques, reparaciones o abandono de verdad"]],
 ["v1.24.2","26/11/2026",["El próximo tick sale pequeño arriba, junto al último mensaje de EDDN (antes ocupaba una tarjeta entera)"]],
 ["v1.24.1","25/11/2026",["El arquitecto (con foto si es de CDSN) sale también al abrir un sistema en la Tabla","Miembros: al tocar un comandante se despliegan sus sistemas de arquitecto; al tocar uno se abre su ficha","Arquitectos: al tocar una línea se abre la ficha del sistema"]],
 ["v1.24","25/11/2026",["Ficha del sistema: si el arquitecto es de CDSN sale una tarjeta con su foto y su nombre; al tocarla te lleva a él en Miembros"]],
 ["v1.23","25/11/2026",["Pestaña Miembros: los 143 comandantes de CDSN con su foto del juego, buscador y los sistemas de los que son arquitectos","Arquitectos: 🛡 y foto en los arquitectos que son de CDSN, y cuántos sistemas han diseñado comandantes de CDSN","Acerca de: una vez al mes se repasan sistemas, comandantes y arquitectos"]],
 ["v1.22.1","25/11/2026",["Arquitectos: aviso de que hay sistemas con presencia de CDSN diseñados por comandantes de otros escuadrones","Nuevo estado «colonizado · arquitecto oculto» (en el archivo: colonizado (arquitecto oculto))"]],
 ["v1.22","25/11/2026",["Pestaña Arquitectos: todos los sistemas de CDSN con su arquitecto; los que no tienen dato salen como heredados hasta que un comandante nos lo facilite","Heredado * en el archivo = comprobado que es heredado de origen","El arquitecto sale también en la ficha de cada sistema"]],
 ["v1.21.2","25/11/2026",["Portanaves: enlace «dueño en Inara» junto a cada matrícula en la ficha del sistema"]],
 ["v1.21.1","25/11/2026",["Consejos corregidos: el truco del tick (zona el día que se gana, bonos el día que se cobran), cómo funciona la retirada y a quién da influencia cobrar recompensas","Consejos nuevos: misiones de masacre y asesinato, cuidado con matar naves de seguridad y una sección de transporte de pasajeros"]],
 ["v1.21","24/11/2026",["La Crónica con imágenes: cada noticia lleva su dibujo (guerra, elecciones, retirada, obras, vecindario…)","En las noticias importantes, imagen con datos reales: el marcador de los 7 días de la guerra, la influencia de la última semana o el alcance de una expansión vecina","Y debajo, qué hacer para ayudar (bonos de combate, misiones de CDSN, comercio…)"]],
 ["v1.20","24/11/2026",["La Crónica más limpia: lo nuestro primero. Las expansiones de otras facciones van a la nueva sección 🔭 Vecindario (ya no llenan «Todas» ni la portada), y con el escucha v11.8 salen una sola vez por facción, con aviso cuando terminan y cuando una facción llega a un sistema nuestro","Resumen del día nuevo y corto: controlados, los que más suben y bajan, conflictos, ventajas justas, riesgo de retirada, cerca de expandirnos y vecindario. Toca «ver resumen» para leerlo entero"]],
 ["v1.19","23/11/2026",["Pestaña Consejos: cómo subir la influencia de CDSN, qué la hace bajar, cómo ganar guerras y elecciones, los umbrales del BGS y consejos de comercio, exploración y colonización (de las guías de NEWP y pruebas de jugadores)","Arriba de Consejos, los conflictos en marcha y los sistemas cerca de la retirada o de la expansión, con qué hacer en cada uno"]],
 ["v1.18","23/11/2026",["Contador de visitas anónimo (GoatCounter): cuenta cuánta gente entra y qué pestañas mira, sin cookies y sin saber quién es"]],
 ["v1.17","23/11/2026",["Franja amarilla 📌 arriba en todas las pestañas mientras haya una noticia fija; al tocarla abre La Crónica","Hemeroteca al final de La Crónica: todas las noticias fijas anteriores con sus fechas, para leerlas enteras (con el escucha v11.7)"]],
 ["v1.16","23/11/2026",["Noticia fija arriba de La Crónica: se escribe a mano en el archivo noticia_fija.txt de cdsn-datos (en GitHub, desde el navegador o el móvil)","Pestaña Crónica: La Crónica de Sion, el periódico de CDSN. Todos los avisos del escucha (los mismos de Discord) como últimas noticias, con su hora y minuto, portada con la noticia más importante y secciones (conflictos, expansión, obras, estaciones, población…). Toca una noticia para abrir la ficha del sistema. Necesita el escucha v11.6"]],
 ["v1.15.1","23/11/2026",["Visitas de 60 días (con el escucha v11.3): la gráfica de visitas por día enseña 60 días y compara los últimos 30 con los 30 anteriores","Pestaña Visitas: nuevo periodo de 60 días"]],
 ["v1.15","23/11/2026",["Gráficos en 6 pestañas: Influencia, Actividad, Conflictos, Estados y población, Alrededor y Powerplay, y Tick","Nuevos: sistemas más visitados, atraques y motivos de denegación, portanaves, zonas de conflicto, marcador día a día de los conflictos activos, rivales más peligrosos, estados, seguridad, población, economías, gobiernos y alianzas vecinas, potencias, expansiones enemigas, candidatos para expandirnos, obras y la hora del tick","Toca una fila con un sistema para abrir su ficha"]],
 ["v1.14","23/11/2026",["RETIRADA INMINENTE (rojo y alerta grande): CDSN por debajo del 2,5 %, con los días que lleva así (la retirada llega a los 5–6 días)","Qué hacer según el estado del sistema: en Auge el comercio cuenta el doble, en Hambruna o Epidemia el combate no sirve, en Crisis el comercio no saca de ella, en Disturbios o Confinamiento cazar recompensas","Hoy dice si el sistema es fácil (menos de 1 millón de habitantes) o difícil (más de 1.000 millones) de mover","Origen probable de la próxima expansión de CDSN: el sistema más feliz (en Hoy y en Gráficos)"]],
 ["v1.13.1","23/11/2026",["Obras: en Hoy, lista de las obras (construction sites) de nuestros sistemas, y en la ficha de cada sistema sus obras con el enlace a Inara para ver el arquitecto","Las obras terminadas desaparecen solas (con el escucha v11.1 también hay aviso a Discord de obra nueva y obra terminada)"]],
 ["v1.13","22/11/2026",["Pestaña Gráficos: visitas por día, mapa de horas (a qué hora entra la gente), influencia, saltos de las últimas 48 h, felicidad y resultados de los conflictos; todo para la facción o para un sistema","EXPANSIÓN ENEMIGA: otra facción prepara una expansión cerca y puede entrar en uno de nuestros sistemas (con el escucha v11)","ESTACIÓN DAÑADA / BAJO ATAQUE, SEGURIDAD BAJADA y OPORTUNIDAD (otra facción en retirada en un sistema nuestro) en la tabla, el radar y Hoy","Ficha: felicidad de cada facción, estaciones y su estado, asentamientos de Odyssey, cambios de población y seguridad y expansiones que apuntan al sistema","Hoy: lista de expansiones y retiradas de otras facciones alrededor"]],
 ["v1.12","20/11/2026",["Radar más limpio: la expansión pendiente (es de toda la facción) ya no pone un aro en cada sistema; sale una franja arriba del mapa y al tocarla se ven u ocultan esos sistemas","Los avisos leves (naranja) llevan un aro fino y discreto y su nombre sale al hacer zoom","Los conflictos en marcha ya no se apagan al parpadear: el aro se atenúa"]],
 ["v1.11","20/11/2026",["Radar: cuadro de Leyenda del mapa debajo, que explica cada símbolo (cuadrado/punto, colores de influencia, aros de aviso y sus colores, ⚔ ✉, ★, recuadro, nombres, barrido y anillos). Se abre y se cierra tocando el título y recuerda cómo lo dejaste"]],
 ["v1.10.1","19/11/2026",["Franja verde arriba de DEFENSA EN CURSO: avisa a los cmdrs de dónde nos estamos defendiendo (y vamos ganando), con el marcador y el día; al tocarla abre Hoy (o la ficha si es uno solo)","Acerca de en el pie de página: quién lo hace, de dónde salen los datos y contacto"]],
 ["v1.10","19/11/2026",["Avisos de conflicto según el marcador y el día (1–7, con el escucha v10): ⚔ guerra / ✉ elecciones · DEFENSA EN CURSO y A UN DÍA DE GANAR (verde parpadeando), VICTORIA SEGURA (verde), DISPUTADO (amarillo), DÍA DECISIVO y SISTEMA EN DERROTA (rojo parpadeando y alerta grande), PENDIENTE (morado)","La alerta grande dice qué se juega hoy y qué hay en juego","Con un conflicto, las visitas ya no dan POSIBLE ATAQUE","ACTIVIDAD A FAVOR (verde): pico de visitas y sube la influencia (gente propia o ayuda externa)","ACTIVIDAD INUSUAL pasa a naranja; POSIBLE ATAQUE y avisos graves en rojo"]],
 ["v1.9.2","18/11/2026",["Botón ⧉ al lado del nombre de cada sistema para copiarlo al portapapeles (y pegarlo en el mapa de la galaxia)"]],
 ["v1.9.1","18/11/2026",["Franja amarilla fija de ACTIVIDAD INUSUAL (pico de visitas sin bajada de influencia) debajo de la de posible ataque; al tocarla abre Visitas"]],
 ["v1.9","18/11/2026",["Alerta de POSIBLE ATAQUE: franja roja arriba mientras dure y tarjeta grande una vez al día (o si empeora), con Ver ficha, Siguiente y Visto","Visitas: periodo de 5 días (igual que el radar del ESP32) y siempre salen los sistemas con pico de visitas","Historial de posibles ataques en Visitas: cuándo fue, cuántos pilotos y si la influencia se recuperó (con el escucha v9)"]],
 ["v1.8.1","17/11/2026",["Pestaña Visitas: sistemas ordenados por los comandantes que pasan por ellos (hoy, ayer, 7 días o 30 días)","Aviso POSIBLE ATAQUE (pico de visitas y baja nuestra influencia) y ACTIVIDAD INUSUAL (solo pico de visitas) en la tabla, el radar y Hoy","Pestañas en dos filas en el móvil"]],
 ["v1.8","17/11/2026",["Pestaña Powerplay: potencias en nuestros sistemas, refuerzo y socavamiento, sistemas en peligro y listos para subir","La tabla de Powerplay alrededor pasa a esta pestaña","Estado de EDDN arriba y pestañas que caben mejor en el móvil"]],
 ["v1.7","17/11/2026",["Enlaces a Inara y Spansh en la ficha de cada sistema (para ver el arquitecto y más)"]],
 ["v1.6","17/11/2026",["Pestaña Hoy: qué sistemas necesitan ayuda y qué hacer en cada uno","Pestaña Evolución: gráficas de la facción","Favoritos ⭐: salen primero en la tabla y resaltados en el radar","Aviso claro cuando no hay conexión"]],
 ["v1.5","16/11/2026",["Más protección: la app solo carga cosas de su propia web y de los datos de CDSN","El escucha descarta datos falsos de EDDN y avisa por Discord"]],
 ["v1.4","16/11/2026",["Radar: un toque marca el sistema; dos toques abren su ficha completa con botón Volver","Dos toques en vacío centran el radar"]],
 ["v1.3","16/11/2026",["Pestaña Radar, como el de la pantalla del ESP32: barrido, alertas que laten, zoom y ficha al tocar un sistema","Versión y novedades en el pie de página"]],
 ["v1.2","16/11/2026",["Pantalla de arranque con el logo y la firma"]],
 ["v1.1","16/11/2026",["Se puede instalar como app en Android e iPhone"]],
 ["v1.0","12/11/2026",["Primera versión: tabla de sistemas, alertas, tick y Powerplay"]]];
function novedades(){const n=document.getElementById("nov");if(!n.hidden){n.hidden=true;return}
  n.innerHTML="<b>Novedades</b>"+NOVEDADES.map(([v,f,c])=>`<div style="margin-top:8px"><b style="color:#ff8c00">${v}</b> <span class="sub">${f}</span><ul style="margin:2px 0 0 18px;padding:0">${c.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");n.hidden=false;n.scrollIntoView({behavior:"smooth"})}
const FAC="Caballeros de Sion";
const DATOS="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/faccion.json";
const EXTRA_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/noticias_extra.json";   // v1.45: 🎉 sistemas nuevos / 📉 perdidos
let EXTRA=[];
const HIST_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/historial.json";   // v1.25: rivales, zonas y portanaves (60 dias, escucha v12.5)
let HIS={rivales:{},zonas:{},portanaves:{}};
const COLR=["#5aaaff","#ff4632","#5adc78","#c77dff","#ffd228","#3fd0c9"];
const diaI=t=>new Date(t*1000).toISOString().slice(0,10);   // hora -> AAAA-MM-DD (UTC, como el escucha)
const dur=x=>x>=86400?Math.round(x/86400)+" d":Math.round(x/3600)+" h";
const ZCC={High:["alta","#ff4632"],Med:["media","#ff8c00"],Low:["baja","#ffd228"]};
const ARQ_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/arquitectos.txt";   // arquitectos: "Sistema = CMDR", lo edita el almirante a mano
const ARQ_EDIT="https://github.com/ortemedder/cdsn-datos/edit/main/arquitectos.txt";
let ARQ={};
const arqDe=n=>{const a=ARQ[(n||"").toLowerCase()];return a&&!/^heredad/i.test(a)&&!/^coloniza/i.test(a)?a:""};
const CARGOS_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/cargos.txt";let CARGOS=[];   // v2.79: lista única de cargos (la edita el almirante); los 4 primeros salen al pie de La Crónica
let MIEM=new Map();   // miembros.txt (lista del juego): minusculas -> nombre
const slugM=n=>(n||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"x";
const esMiem=n=>MIEM.has((n||"").toLowerCase().trim());
addEventListener("error",e=>{const i=e.target;if(!i||i.tagName!="IMG")return;const xf=i.closest(".exFo");if(xf)xf.classList.add("no");if(/^miembros\//.test(i.getAttribute("src")||""))i.style.visibility="hidden";const f=i.closest(".fijI");if(f)f.style.display="none"},true);   // v2.46: miembro sin foto (la seguridad de la web no deja usar onerror en el HTML)
const AV=(n,px)=>`<img src="miembros/${slugM(n)}.jpg" alt="" loading="lazy" style="width:${px}px;height:${px}px;border-radius:6px;vertical-align:middle;object-fit:cover">`;
const arqOc=n=>/^coloniza/i.test(ARQ[(n||"").toLowerCase()]||"");   // colonizado, arquitecto oculto en Inara
const arqOk=n=>/^heredad\w*\s*\*/i.test(ARQ[(n||"").toLowerCase()]||"");   // "heredado *" = comprobado que es heredado de origen
const arqTxt=n=>arqOc(n)?"colonizado <span class='sub'>· arquitecto oculto</span>":arqDe(n)?(esMiem(arqDe(n))?AV(arqDe(n),22)+" ":"")+"<b style='color:#c9a36a'>"+esc(arqDe(n))+"</b>"+(esMiem(arqDe(n))?" <span title='Miembro de CDSN'>🛡</span>":""):arqOk(n)?"heredado <span style='color:#5adc78'>✓ comprobado</span>":"heredado <span class='sub'>(sin comprobar)</span>";
const AJ_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/ajustes.json";   // v1.71: interruptores del Almirantazgo
let AJ={};const ON=k=>AJ[k]!==false;
const BIT_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/bitacora.txt";   // v1.70: bitácora (anécdotas y efemérides aprobadas)
let BIT=[],BIT_OFF=0;
const ANUN_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/anuncios.txt";   // v1.68: anuncios del Almirantazgo (rotan cada día)
let ANUN=[];
const RAXEX_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/raxxla_excluir.txt";let RAXEX=[];   // v2.19: lista de exclusión de RAXXLA (se edita a mano)
// v2.21/v2.22: bitácora de MK1 EL PADRINO en 4 secciones (se escriben en el Almirantazgo, pestaña 🌀 Raxxla)
const PAD_SEC=[["dos","📜 Dossier histórico","padrino.txt"],["sis","🧭 Sistemas, búsquedas y vectores","padrino_sistemas.txt"],["hip","❓ Hipótesis y anomalías","padrino_hipotesis.txt"],["esp","📈 Espectrogramas","padrino_espectros.txt"]];
let PADRINO={dos:[],sis:[],hip:[],esp:[]},PAD_TAB="dos";
const padLee=t=>t.split(/^---\s*$/m).filter(b=>!/^\s*\[off\]\s*$/mi.test(b)).map(b=>b.split("\n").filter(l=>!l.trim().startsWith("#")).join("\n").trim()).filter(Boolean).map(b=>{const[a,...r]=b.split("\n"),M=[],X=[];
  for(const l of r){const m=l.match(/^\s*(img|imagen|audio)\s*:\s*(\S.*)$/i);if(m)M.push([/^a/i.test(m[1])?"audio":"img",m[2].trim()]);else X.push(l)}return{t:a.trim(),x:X.join("\n").trim(),m:M}});
const FIJA_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/noticia_fija.txt";   // noticia fija de La Crónica (se edita a mano en GitHub)
// v2.48: líneas «img: archivo.jpg» de un comunicado (como en los anuncios): [texto sin ellas, imágenes]
function fijSep(t){let fijo=false,cinta=false;const I=[],L=String(t||"").split("\n").filter(l=>{if(/^\s*\[fijo\]\s*$/i.test(l)){fijo=true;return false}if(/^\s*\[cinta\]\s*$/i.test(l)){cinta=true;return false}const m=l.trim().match(/^img:\s*([\w./-]+\.(?:jpe?g|png|webp|gif))$/i);if(!m||m[1].includes(".."))return true;I.push(m[1]);return false});return[L.join("\n").trim(),I,fijo,cinta]}   // v2.49: [fijo] = siempre arriba del todo
function hemLee(){const Y=new Set(FIJA.map(f=>f[0]));return((D&&D.hemeroteca)||[]).map(x=>{const[tx,I]=fijSep((x.tit||"")+"\n"+(x.txt||"")),[a,...r]=tx.split("\n");return{...x,tit:a.trim(),txt:r.join("\n").trim(),I}}).filter(x=>!Y.has(x.tit))}   // v2.49: el escucha toma la 1.ª línea como titular aunque sea img: o [fijo]; lo que sigue puesto no se repite
const fijImg=I=>(I||[]).map(f=>`<a class="fijI" href="${esc(f)}" target="_blank" rel="noopener" title="Ver el dibujo en grande"><img src="${esc(f)}" alt="Dibujo del comunicado" loading="lazy"></a>`).join("");
// v2.53: línea [cinta] de un comunicado: los nombres de miembros.txt pasando bajo el dibujo (el almirante abre, el resto por orden alfabético)
function cintaHTML(){if(!MIEM.size)return"";const A="ORTEM ED DER",N=[...MIEM.values()].filter(n=>n!=A).sort((a,b)=>slugM(a).localeCompare(slugM(b)));if(MIEM.has(A.toLowerCase()))N.unshift(A);
  const l=N.map(n=>`<span>${esc(n)}</span>`).join(""),s=Math.max(20,Math.round((N.join("").length+N.length*4)*.09));   // ritmo parejo aunque cambie la lista; el retraso negativo evita que vuelva a empezar al refrescar
  return`<div class="cinNom" title="Toca para parar o seguir"><b>Brindamos con</b><div class="cinV"><div class="cinT" style="animation-duration:${s}s;animation-delay:-${(Date.now()/1000%s).toFixed(1)}s"><div>${l}</div><div class="cinD" aria-hidden="true">${l}</div></div></div></div>`}
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest(".cinNom");if(c)c.classList.toggle("para")});
let FIJA=[];   // [[titular, texto, imágenes, siempre arriba, con cinta], ...]   // los sube el escucha de la Orange Pi
const ES={Expansion:"Expansión",Retreat:"Retirada",War:"Guerra",CivilWar:"Guerra civil",Election:"Elecciones",Boom:"Auge",Bust:"Crisis",
CivilUnrest:"Disturbios",CivilLiberty:"Libertad civil",Famine:"Hambruna",Outbreak:"Epidemia",Lockdown:"Confinamiento",PirateAttack:"Ataque pirata",
InfrastructureFailure:"Fallo infraestr.",NaturalDisaster:"Desastre",PublicHoliday:"Festivo",Investment:"Inversión",Drought:"Sequía",Blight:"Plaga",
TerroristAttack:"Atentado",None:"—"};
const SEG={"$SYSTEM_SECURITY_high;":"Alta","$SYSTEM_SECURITY_medium;":"Media","$SYSTEM_SECURITY_low;":"Baja","$GAlAXY_MAP_INFO_state_anarchy;":"Anarquía","$GALAXY_MAP_INFO_state_lawless;":"Sin ley"};
const limpia=x=>x==null?"—":String(x).replace(/^\$(economy|government|SYSTEM_SECURITY|GALAXY_MAP_INFO_state)_/i,"").replace(/;$/,"").replace(/_/g," ");
const pob=n=>n==null?"—":n>=1e9?(n/1e9).toFixed(1).replace(".",",")+" mil mill.":n>=1e6?(n/1e6).toFixed(1).replace(".",",")+" mill.":n.toLocaleString("es-ES");
const pct=v=>v==null?"—":(v*100).toFixed(1).replace(".",",")+" %";
const ZC={Low:"baja",Med:"media",High:"alta"};
const TIPO={war:"Guerra",civilwar:"Guerra civil",election:"Elecciones"};
let FAV=new Set();try{FAV=new Set(JSON.parse(localStorage.getItem("cdsn_fav")||"[]"))}catch(e){}
function guardaFav(){try{localStorage.setItem("cdsn_fav",JSON.stringify([...FAV]))}catch(e){}}
function cambiaFav(n){FAV.has(n)?FAV.delete(n):FAV.add(n);guardaFav();pinta()}
let D=null,E=null,orden="inf",asc=false,abiertos=new Set();
const es=x=>ES[x]||x, c1=v=>v==null||isNaN(v)?"—":v.toFixed(1).replace(".",","), now=()=>Date.now()/1000;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function hace(t){if(!t)return"—";let m=Math.round((now()-t)/60);if(m<1)return"ahora";if(m<120)return m+" min";if(m<2880)return Math.round(m/60)+" h";return Math.round(m/1440)+" d"}
function hora(t){return t?new Date(t*1000).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}):"—"}
function hoyUTC(){return new Date().toISOString().slice(0,10)}
// v1.77: un solo próximo tick para todo (cabecera, Llamada a filas, Crónica): el que calcula el escucha (v12.7, D.tick_prox);
// con un escucha antiguo, el mismo cálculo aquí: el más temprano de los sistemas con previsión fiable, o el de la galaxia + 24 h
// v2.23: los últimos 30 min antes del tick, la cinta de La Crónica se pone ámbar y avisa
function tickTxt(){const t=tickProx();if(!t)return"";const sg=t-now();if(sg>0&&sg<=1800)return`⏳ TICK EN ${Math.max(1,Math.ceil(sg/60))} MIN · ÚLTIMA OPORTUNIDAD PARA MISIONES`;return`TICK EN ~${Math.max(0,Math.round(sg/3600))} H · ${hora(t)}`}
setInterval(()=>{const e=document.getElementById("hudTick");if(!e)return;const t=tickProx(),sg=t?t-now():0,u=sg>0&&sg<=1800;e.textContent=tickTxt();const h=e.closest(".hud");if(h)h.classList.toggle("hudTk",u)},20000);
function tickProx(){let tg=0;   // v1.81: manda el tick de la galaxia (+24 h); la previsión por sistemas solo si no hay tick de la galaxia
  if(D&&D.tick_global)tg=D.tick_global+86400;
  else if(D&&D.tick_prox&&D.tick_fuente=="galaxia")tg=D.tick_prox;
  else for(const s of Object.values(D&&D.sistemas||{}))if(!s.fuera&&s.tick_prox&&s.tick_disp!=null&&s.tick_disp<=180){const p=proxTick(s);if(p&&(!tg||p<tg))tg=p}
  while(tg&&tg<now()-1800)tg+=86400;return tg}
// v2.44: la previsión propia de un sistema solo vale si es fiable (±180 min o menos); si no, el tick de la galaxia
const tickFiable=s=>!!s.tick_prox&&s.tick_disp!=null&&s.tick_disp<=180;
function proxTick(s){let p=s.tick_prox;if(!p)return 0;while(p<now()-1800)p+=86400;return p}
// ---------- boton para copiar el nombre del sistema ----------
// v1.31: bastiones (imprescindibles.txt de cdsn-datos, a mano) e historicos (heredados de arquitectos.txt)
const IMP_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/imprescindibles.txt";
let IMP=new Map();   // nombre en minusculas -> nivel (1 = el mas importante)
const nivImp=n=>IMP.get((n||"").toLowerCase())||0,esImp=n=>nivImp(n)==1,esHist=n=>/^heredad/i.test(ARQ[(n||"").toLowerCase()]||"");
const cmdrDe=n=>{const a=arqDe(n);return a&&esMiem(a)?MIEM.get(a.toLowerCase().trim()):""};   // v1.43: arquitecto miembro de CDSN (nunca cambia)
const prImp=n=>{const v=nivImp(n);return v?v:cmdrDe(n)?20:esHist(n)?50:99};   // v1.43: grupos: nivel 1, nivel 2..., CMDRs de CDSN, historicos y el resto
const MK=n=>{const v=nivImp(n),c=cmdrDe(n);return(c?`<span class="mkC" title="Arquitecto: ${esc(c)} (CDSN)">👤</span>`:"")+(v==1?`<span class="mkI" title="Bastión (nivel 1)">◆</span>`:v?`<span class="mkI" title="Bastión (nivel ${v})">◇</span>`:"")+(esHist(n)?`<span class="mkH" title="Histórico (heredado, anterior a la colonización)">🏛</span>`:"")};

// v1.49: insignia dorada con destello para los CMDR de CDSN. La web los reconoce sola en el texto (no gasta tokens del parte).
// Los arquitectos miembros se reconocen escriban como escriban; el resto de miembros, solo tal cual salen en miembros.txt (evita palabras comunes como PIEDRA).
let RXC=null,RXK="";const CM_ARQ=new Set(),CM_NOM=new Map();
function rxCmdr(){const k=MIEM.size+"/"+Object.keys(ARQ).length;if(k===RXK)return;RXK=k;RXC=null;CM_ARQ.clear();CM_NOM.clear();if(!MIEM.size)return;
  for(const[l,n]of MIEM)CM_NOM.set(l,n);
  for(const a of Object.values(ARQ)){const l=String(a).toLowerCase().trim();if(MIEM.has(l)){CM_ARQ.add(l);CM_NOM.set(l,String(a).trim())}}
  const N=[...CM_NOM.keys()].filter(n=>n.length>=3).sort((a,b)=>b.length-a.length).map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s+"));
  RXC=new RegExp("(?<![\\p{L}\\p{N}_])(CMDR\\s+)?("+N.join("|")+")(?![\\p{L}\\p{N}_])","giu")}
const NOINS=/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|TITLE)$/;
function insignias(root){rxCmdr();if(!RXC)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||NOINS.test(p.tagName)||p.closest(".cmdr,.cart,.cinNom,#hojaPdf,#arranque,#vMie,#vArq,svg"))return 3;RXC.lastIndex=0;return RXC.test(n.data)?1:3}});
  const L=[];while(w.nextNode())L.push(w.currentNode);
  for(const n of L){const s=n.data,f=document.createDocumentFragment();let i=0,m,c=0;RXC.lastIndex=0;
    while((m=RXC.exec(s))){const k=m[2].toLowerCase().replace(/\s+/g," ");if(!(CM_ARQ.has(k)||m[2]===MIEM.get(k)))continue;
      f.append(s.slice(i,m.index));const e=document.createElement("span");e.className=n.parentElement.closest("#vCro")?"cmdr cmdrT":"cmdr";e.title="CMDR de Caballeros de Sion";e.textContent=CM_NOM.get(k);f.append(e);i=m.index+m[0].length;c++}
    if(c){f.append(s.slice(i));n.replaceWith(f)}}}
let INSP=0;new MutationObserver(()=>{if(!INSP)INSP=requestAnimationFrame(()=>{INSP=0;insignias(document.body)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
const CP=n=>MK(n)+`<button class="cp" data-cp="${esc(n)}" title="Copiar nombre" aria-label="Copiar ${esc(n)}">⧉</button>`;
function copia(t){if(navigator.clipboard&&isSecureContext)return navigator.clipboard.writeText(t);
  return new Promise((ok,ko)=>{const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();
    try{document.execCommand("copy")?ok():ko()}catch(e){ko(e)}a.remove()})}
let cpT;function tostada(t){let d=document.getElementById("toast");if(!d){d=document.createElement("div");d.id="toast";document.body.appendChild(d)}
  d.textContent=t;d.classList.add("on");clearTimeout(cpT);cpT=setTimeout(()=>d.classList.remove("on"),1500)}
document.addEventListener("click",e=>{const b=e.target.closest(".cp");if(!b)return;e.stopPropagation();e.preventDefault();
  copia(b.dataset.cp).then(()=>{tostada("Copiado: "+b.dataset.cp);b.textContent="✓";setTimeout(()=>b.textContent="⧉",1200)}).catch(()=>tostada("No se pudo copiar"))},true);
// pico de visitas: hoy o ayer al menos el triple de la media de los 7 dias anteriores (y 5 o mas pilotos)
function pico(s){const t=s.trafico||{},d=n=>{const x=new Date();x.setUTCDate(x.getUTCDate()-n);return t[x.toISOString().slice(0,10)]||0};
  for(const k of[0,1]){const v=d(k);let m=0;for(let i=k+1;i<=k+7;i++)m+=d(i);m/=7;if(v>=5&&v>=3*Math.max(m,1))return{v,m,dia:k?"ayer":"hoy"}}return null}
function ataque(s){const p=pico(s);if(!p)return null;const baja=s.prev!=null&&s.prev-s.inf>=1,sube=s.prev!=null&&s.inf-s.prev>=.5;
  return{...p,baja,sube,txt:`${p.v} pilotos ${p.dia} (media ${c1(p.m)})`+(baja?` y la influencia baja ${c1(s.prev-s.inf)} puntos`:sube?` y la influencia sube ${c1(s.inf-s.prev)} puntos`:"")}}
// color de cada aviso (igual que el radar): gr = grave (rojo), di = disputado (amarillo), av = aviso (naranja),
// fa = a favor (verde), pu = pendiente (morado). Los conflictos en marcha parpadean. TAG pinta la etiqueta con ⚔ (guerra) o ✉ (elecciones).
const TAG=a=>a&&a[0]?`<span class="tag k-${a[3]}${a[5]?" parp":""}">${a[4]?a[4]+" ":""}${esc(a[1])}</span>`:"";
const FILA=a=>`b-${a[3]}${a[5]?" bparp":""}`;   // clase del borde de la fila
// ---------- conflictos: fase segun marcador y dia (mismas reglas que el escucha v10 y el radar) ----------
// 7 dias como mucho; gana quien llegue a 4; si nadie llega, gana quien tenga mas. dia = el que se juega (1..7).
const DIAS_CONF=7;
function faseConf(g,p,dia){const q=DIAS_CONF+1-dia;if(p+q<g)return"victoria";if(g+q<p)return"sin_remedio";
  if(p==3||(dia>=DIAS_CONF&&Math.abs(g-p)<=1))return"decisivo";if(g==3&&p<=1)return"a_un_dia";if(g>p)return"defensa";if(g<p)return"derrota";
  return g==0&&dia<=3?"disputado":"igualado"}
function finalConf(g,p,dia){if(g>=4)return"victoria";if(p>=4)return"derrota";if(dia>=DIAS_CONF)return g>p?"victoria":p>g?"derrota":"empate";return"sigue"}
function juegoConf(g,p,dia){const a=finalConf(g+1,p,dia),b=finalConf(g,p+1,dia);if(a=="sigue"&&b=="sigue")return"";
  return`ganar = ${a} · perder = ${b}`+(dia>=DIAS_CONF?` · sin resultado = ${finalConf(g,p,dia)}`:"")}
// [titulo, tono, parpadea, alarma]
const FASES={victoria:["VICTORIA SEGURA","fa",0,0],a_un_dia:["A UN DÍA DE GANAR","fa",1,0],defensa:["DEFENSA EN CURSO","fa",1,0],
  disputado:["DISPUTADO","di",0,0],igualado:["DISPUTADO","di",1,0],decisivo:["DÍA DECISIVO","gr",1,1],derrota:["SISTEMA EN DERROTA","gr",1,1],sin_remedio:["SISTEMA EN DERROTA","gr",1,1]};
function conflicto(c){const g=c.ganados||0,p=c.perdidos||0,t=(c.tipo||"").toLowerCase();
  let dia=c.dia||0,exacto=!!c.dia_exacto;if(!dia){dia=Math.min(DIAS_CONF,g+p+1);exacto=false}
  const fase=FASES[c.fase]?c.fase:faseConf(g,p,dia),[tit,tono,parp,alarma]=FASES[fase];
  return{g,p,dia,exacto,fase,tit,tono,parp:!!parp,alarma:!!alarma,ico:t=="election"?"✉":"⚔",tipo:TIPO[t]||"Conflicto",juego:juegoConf(g,p,dia),
    diaTxt:`día ${exacto?"":"≥"}${dia}/${DIAS_CONF}`}}
// v2.11: conflicto TERMINADO (el juego lo manda con estado vacío y el marcador final durante un tiempo)
const terminado=c=>c&&c.estado!="active"&&c.estado!="pending";
function finConf(c){const g=c.ganados||0,p=c.perdidos||0,t=(c.tipo||"").toLowerCase(),r=g>p?"G":p>g?"P":"E";
  const q=[c.en_juego?(r=="P"?"perdemos ":"conservamos ")+c.en_juego:"",r=="G"&&c.en_juego_rival?"ganamos "+c.en_juego_rival:""].filter(Boolean).join(" · ");
  return{r,g,p,tit:r=="G"?"VICTORIA ✓":r=="P"?"DERROTA":"EMPATE",tono:r=="G"?"fa":r=="P"?"gr":"av",niv:r=="P"?2:1,ico:t=="election"?"✉":"⚔",
    txt:`${TIPO[t]||"Conflicto"} contra ${c.contra} · terminada ${g}-${p}${q?" · "+q:""}`}}
// v2.47: cómo sabe el escucha (v12.19) el resultado de un conflicto terminado: campo «como» de conflictos_hist
const COMO={salto:["deducido","deducidos"],marcador:["sin confirmar","sin confirmar"]};   // «visto» o sin campo: no se añade nada
const comoTxt=c=>COMO[c.como]?` <span class="sub">(${COMO[c.como][0]})</span>`:"";
const comoCuenta=L=>Object.entries(COMO).map(([k,[u,v]])=>[L.filter(c=>c.como==k).length,u,v]).filter(([n])=>n).map(([n,u,v])=>` · ${n} ${n==1?u:v}`).join("");
// ---------- v2.46: antigüedad del dato (mismas reglas que tools/alertas.py a1.8) ----------
const FRESCO=2,VIEJO=7;   // días: más viejo que FRESCO no es «desde ayer»; más viejo que VIEJO, una alerta grave pasa a aviso y pide visitar
const edadD=s=>Math.max(0,(now()-(s.t||now()))/86400);
const haceDias=s=>{const d=Math.max(1,Math.floor(edadD(s)));return`dato de hace ${d} día${d==1?"":"s"}`};
const confViejo=(s,c)=>c.estado=="active"?edadD(s)>DIAS_CONF+1-conflicto(c).dia:c.estado=="pending"&&antesTick(s);   // ya tuvo que acabar (activo) o empezar (pendiente)
// v2.73: dato anterior al último tick de la galaxia (o de más de un día, que siempre incluye uno); mismas reglas que alertas.py a1.9
const antesTick=s=>(s.t||now())<((D&&D.tick_global)||0)||edadD(s)>1;
const pendViejo=(s,c)=>c.estado=="pending"&&edadD(s)<=DIAS_CONF+1;
const txtViejo=(s,c)=>`${edadD(s)>=1?haceDias(s):`dato de hace ${Math.max(1,Math.floor(edadD(s)*24))} h`}: ya debió ${pendViejo(s,c)?"empezar":"terminar"}`;
const txtVent=(v,s)=>v<0?`por detrás de ${s.segunda} por ${c1(-v)} puntos`:`solo ${c1(v)} sobre ${s.segunda}`;
const conEdad=(s,a)=>a[0]!=2||edadD(s)<=VIEJO||/^EXPANSIÓN ENEMIGA|SIN CONFIRMAR|^ESTACIÓN/.test(a[1]||"")?a:[1,a[1],`${a[2]} · ${haceDias(s)}: hay que visitarlo`,"av",a[4]||"",false,false];
// ---------- datos del escucha v11 ----------
const FEL={1:["😄","eufórica"],2:["🙂","contenta"],3:["😐","descontenta"],4:["☹️","infeliz"],5:["😫","desesperada"]};
const felTxt=n=>FEL[n]?FEL[n][0]+" "+FEL[n][1]:"—";
const EST_ES={UnderRepairs:"en reparación",Damaged:"dañada",Abandoned:"abandonada",UnderAttack:"bajo ataque",Construction:"en construcción",Evacuated:"evacuada"};
const SEGN={"$SYSTEM_SECURITY_high;":3,"$SYSTEM_SECURITY_medium;":2,"$SYSTEM_SECURITY_low;":1,"$GAlAXY_MAP_INFO_state_anarchy;":0,"$GALAXY_MAP_INFO_state_anarchy;":0,"$GALAXY_MAP_INFO_state_lawless;":0};
const SEGT=["sin ley","baja","media","alta"];
// expansiones de otras facciones que pueden llegar a cada sistema nuestro: {sistema: [{n,desde,est,ly}]}
function amenazas(){const A={};for(const[desde,v]of Object.entries(D.vecinos||{}))for(const e of v.exp||[])for(const[n,ly]of e.obj||[])(A[n]??=[]).push({n:e.n,desde,est:e.est,ly,inf:e.inf});return A}
let AMZ={};
// v1.24.3: las obras no son daños, y no cuenta una estacion si hay otra con el mismo id de mercado mas nueva (obra ya terminada)
const estMal=s=>{const E=Object.entries(s.estaciones||{});return E.filter(([n,e])=>e.estado&&e.estado!="Construction"&&EST_ES[e.estado]&&(e.f==FAC||e.estado=="UnderAttack"||e.estado=="Damaged")
  &&!E.some(([n2,e2])=>n2!=n&&e.mid&&e2.mid==e.mid&&(e2.t||0)>(e.t||0)))};
const estTit=e=>e.estado=="UnderAttack"?"ESTACIÓN BAJO ATAQUE":e.estado=="Damaged"?"ESTACIÓN DAÑADA":"ESTACIÓN "+EST_ES[e.estado].toUpperCase();
function segBaja(s){const h=s.hsis||[];if(h.length<2)return null;const a=h[h.length-2],b=h[h.length-1],x=SEGN[a[2]],y=SEGN[b[2]];
  return x!=null&&y!=null&&y<x&&now()-b[0]<3*86400?{de:SEGT[x],a:SEGT[y],t:b[0]}:null}
// obras (construction sites): las que aun no tienen su estacion terminada -> [{n nombre final, sitio, pl planetaria, t}]
function obras(s){const E=s.estaciones||{};return Object.entries(E).filter(([n,e])=>/ConstructionDepot/.test(e.tipo||"")||/Construction Site/.test(n))
  .map(([n,e])=>({n:e.obra||(n.includes(":")?n.split(":").slice(1).join(":").trim():n),sitio:n,pl:/Planetary/.test(n+(e.tipo||"")),t:e.t}))
  .filter(o=>!(E[o.n]&&!/ConstructionDepot/.test(E[o.n].tipo||"")))}
// ---------- reglas del BGS (guía de NovaForce) ----------
// retirada: por debajo del 2,5 % durante 5-6 dias. dias que lleva por debajo, sacado del historico
function diasBajo(s){if(s.inf>=2.5)return 0;const h=s.hinf||[];let t=s.t||now();for(let i=h.length-1;i>=0;i--){if(h[i][1]>=2.5)break;t=h[i][0]}return Math.max(0,(now()-t)/86400)}
const dBajo=s=>{const d=diasBajo(s);return d<1?"menos de 1 día":Math.floor(d)+(Math.floor(d)==1?" día":" días")};
// que hacer segun el estado del sistema (activos de CDSN)
function subir(s){const a=s.activos||[];
  if(a.includes("Famine")||a.includes("Outbreak"))return`Subir influencia SIN combate (en ${a.includes("Famine")?"hambruna":"epidemia"} no cuenta): misiones de CDSN, comercio con beneficio y datos de exploración en sus estaciones`;
  if(a.includes("Boom"))return"Comercio con beneficio en estaciones de CDSN (en auge cuenta el doble), además de misiones, bonos y exploración";
  if(a.includes("Bust"))return"Misiones de CDSN, bonos y datos de exploración (en crisis el comercio no saca de ella)";
  if(a.includes("CivilUnrest")||a.includes("Lockdown"))return"Cazar recompensas y entregar los bonos en estaciones de CDSN (sube la seguridad), además de misiones";
  return SUBIR}
// facil o dificil de mover segun la poblacion
function mover(s){const p=(s.sis||{}).pob;if(!p)return"";return p<1e6?'<span class="up">fácil de mover</span> (poca población)':p>1e9?'<span class="dn">difícil de mover</span> (más de 1.000 millones)':""}
// la expansion sale del sistema mas feliz de la faccion (a igual felicidad, el de mas influencia)
function origenExp(){return Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&s.fel).sort((a,b)=>a.fel-b.fel||b.inf-a.inf).slice(0,3)}
const inaraSis=n=>`https://inara.cz/elite/starsystem/?search=${encodeURIComponent(n)}`;
// v1.91: retirada de verdad = estado Retreat y por debajo del 2,5 %; con más, la retirada se cancela y la facción se queda
const enRet=x=>[...(x.act||[]),...(x.pend||[])].includes("Retreat")&&(x.inf||0)<2.5;
const retAjena=s=>(s.todas||[]).filter(x=>x.n!=FAC&&enRet(x));
const sinConf=s=>!(s.conflictos||[]).some(c=>c.estado=="active"||c.estado=="pending");
// v1.32: hueco en un historico o bastión: otra faccion en retirada -> puede entrar una de fuera
function hueco(s){if(!esHist(s.sys)&&!nivImp(s.sys))return null;
  const V=(s.todas||[]).filter(x=>x.n!=FAC&&enRet(x));   // solo retirada de verdad: las nativas al 1 % no se van de su sistema
 if(!V.length)return null;
  const E=(AMZ[s.sys]||[]).slice().sort((a,b)=>a.ly-b.ly).filter((e,i,A)=>A.findIndex(x=>x.n==e.n)==i),   // una vez por faccion (la mas cercana)
   tipo=nivImp(s.sys)?"BASTIÓN":"HISTÓRICO";
  const txt=V.map(x=>`${x.n} se retira (${c1(x.inf)} %)`).join(", ")+
    " · "+(E.length?`${E.length} facci${E.length==1?"ón en expansión puede":"ones en expansión pueden"} llegar, la más cercana ${E[0].n} a ${c1(E[0].ly)} al`:"ninguna expansión enemiga cerca, por ahora");
  return{tit:"HUECO EN "+tipo,txt,grave:E.length>0,V,E}}
// alertas: mismas reglas que el radar -> [nivel, titulo, texto, tono, icono, parpadea, alarma]
// v1.43: alertas calculadas una sola vez en cdsn-datos (tools/alertas.py -> alertas.json), las mismas para web, radar y parte.
// Se usan si son de los mismos datos que tiene la web; si no (unos minutos tras cada subida), se calculan aquí con las mismas reglas.
const ALR_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/alertas.json";
let ALR=null;
// v2.73: expansión leve de un sistema que no es bastión ni de un CMDR de CDSN (v2.74: los históricos también): va junta en una línea (campo «junta» de alertas.json)
const delResto=n=>!nivImp(n)&&!cmdrDe(n);
const expJunta=(s,a)=>a[0]==1&&(a[1]=="EXPANSIÓN ENEMIGA"||a[1]=="EXPANSIÓN PEND.")&&delResto(s.sys);
function expResto(F){const J=F.filter(f=>f.junta),p=J.filter(f=>f.a[1]=="EXPANSIÓN PEND.").length,e=J.length-p;
  return J.length?`${J.length} sistema${J.length==1?"":"s"} más: ${[e?`${e} con expansión enemiga cerca`:"",p?`${p} con expansión pendiente`:""].filter(Boolean).join(" · ")}`:""}
let VER_EXP=false;   // en la tabla: ver también una a una las que van juntas
function alerta(s){const x=ALR&&D&&ALR.dato_t==D.t&&(ALR.sistemas||{})[s.sys];
  if(x)return[x.niv,x.tit,x.txt,x.tono,x.ico,x.parp,x.alarma];
  return opPropia(s,alertaLocal(s))}
// v1.54: operaciones propias (operaciones.txt del almirante, vienen en alertas.json): no son un ataque
const OVR=/^(POSIBLE ATAQUE|BAJADA|ACTIVIDAD INUSUAL|VENTAJA BAJA|PRESENCIA EN PELIGRO|PROBABLE POWERPLAY|EXPANSIÓN ENEMIGA|HUECO|POSIBLE HUECO)/;
function opDe(n){if(!ON("operaciones"))return null;const o=((ALR||{}).ops||[]).find(o=>(o.sys||"").toLowerCase()==(n||"").toLowerCase());return o&&(!o.hasta||o.hasta>now())?o:null}
function opPropia(s,a){const o=opDe(s.sys);if(!o||!(a[0]==0||OVR.test(a[1]||"")))return a;
  return[1,"OPERACIÓN PROPIA",o.txt+(a[1]?` · (${a[1].toLowerCase()})`:""),"av","🛡",0,0]}
// v1.54: FLASH sin IA: alerta crítica en un bastión (nivel 1 o 2) con dato de menos de 6 h y sin operación propia
const CRITF=/DECISIVO|EN DERROTA|RETIRADA INMINENTE|^RETIRADA$|POSIBLE ATAQUE|^HUECO/;
function flashes(){if(!D)return[];return Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&nivImp(s.sys)&&now()-(s.t||0)<6*3600&&!opDe(s.sys))
  .map(s=>[s,alerta(s)]).filter(([s,a])=>a[0]==2&&CRITF.test(a[1]||"")).sort((x,y)=>nivImp(x[0].sys)-nivImp(y[0].sys))}
// v1.54: sello SIN NOVEDAD en las secciones vacías de La Crónica (verde donde no tener noticias es buena noticia)
const SINNOV={"":["SIN NOVEDAD","Nada que contar por ahora. Buena señal."],tablon:["TABLÓN VACÍO","Ningún anuncio con comandantes de CDSN por ahora."],cronica:["SIN COMUNICADOS","El almirante guarda silencio."],
  conflictos:["SIN NOVEDAD EN EL FRENTE","Ni un disparo. Las armas, enfundadas.",1],expansion:["SIN MOVIMIENTOS","Nadie hace las maletas hoy."],
  vecindario:["CIELO DESPEJADO","Los vecinos duermen."],oportunidad:["SIN HUECOS","Ninguna puerta abierta. Paciencia, caballero."],
  obras:["OBRAS PARADAS","Las grúas descansan."],estaciones:["TODO EN PIE","Estaciones intactas y con las luces encendidas."],
  poblacion:["CENSO ESTABLE","Nadie llega, nadie se va."],actividad:["TRÁFICO NORMAL","Rutina en nuestros sistemas."],
  thargoides:["ZONA LIMPIA","Ni rastro de los bichos. Que siga así.",1],resumen:["PENDIENTE","El resumen llegará con el próximo tick."],naves:["ASTILLERO CERRADO","Aún no sabemos qué naves venden nuestras estaciones."],campo:["CUADERNO EN BLANCO","Nadie ha encontrado nada todavía. Salga a mirar."],excursion:["SIN EXCURSIÓN","El guía está de vacaciones."],bitacora:["BITÁCORA EN BLANCO","El almirante aún no ha aprobado ninguna entrada."]};
function sinNovedad(k){const x=SINNOV[k]||SINNOV[""];return`<div class="sinnov"><div class="snS${x[2]?" ok":""}">${esc(x[0])}</div><div class="snF">${esc(x[1])}</div></div>`}
function flashHTML(){const F=flashes();if(!F.length)return"";
  return`<div class="flash"><div class="flT">🚨 FLASH · ${F.length==1?"SITUACIÓN GRAVE EN UN BASTIÓN":F.length+" BASTIONES EN PELIGRO"}${vzB("fla")}</div>`+F.map(([s,a])=>`<div class="flL" data-s="${esc(s.sys)}"><b>${esc(s.sys)}</b> ${nivImp(s.sys)==1?"◆":"◇"} · <b>${esc(a[1])}</b> · ${esc(a[2])}</div>`).join("")+`<div class="flP">Toca un sistema para ver su ficha y qué hacer.</div></div>`}
const alertaLocal=s=>conEdad(s,alertaNiv(s));
function alertaNiv(s){const a=alerta0(s),nv=nivImp(s.sys);
  if(nv==2){if(a[0]==2)return a;   // v1.33: nivel 2 = no perder presencia
    if(s.inf>0&&s.inf<10)return[2,"PRESENCIA EN PELIGRO",`${c1(s.inf)} % (por debajo del 10 %) · ◇ bastión`,"gr"];
    if(s.prev!=null&&s.prev-s.inf>=1.5&&edadD(s)<=FRESCO)return[2,"BAJADA",`${c1(s.inf-s.prev)} desde ayer · ◇ bastión`,"gr"];
    if(a[1]=="EXPANSIÓN ENEMIGA"||a[1]=="BAJADA"||a[1]=="ACTIVIDAD INUSUAL")return[2,a[1],a[2]+" · ◇ bastión","gr",a[4],a[5],a[6]];
    return a}
  if(nv!=1)return a;   // v1.31: un bastión se vigila con mas cuidado
  if(a[0]==1&&["BAJADA","ACTIVIDAD INUSUAL","PROBABLE POWERPLAY"].includes(a[1]))return[2,a[1],a[2]+" · ◆ bastión","gr",a[4],a[5],a[6]];
  if(a[0])return a;
  const vent=s.inf-(s.segunda_inf||0);
  if(s.ctrl&&vent<10)return[2,"VENTAJA BAJA",txtVent(vent,s)+" · ◆ bastión","gr"];
  if(s.prev!=null&&s.prev-s.inf>=1.5&&edadD(s)<=FRESCO)return[2,"BAJADA",`${c1(s.inf-s.prev)} desde ayer · ◆ bastión`,"gr"];
  return a}
function alerta0(s){
  for(const c of s.conflictos||[]){const t=TIPO[(c.tipo||"").toLowerCase()]||"Conflicto",ico=(c.tipo||"").toLowerCase()=="election"?"✉":"⚔";
    if(confViejo(s,c))return[1,"CONFLICTO SIN CONFIRMAR",`${t} contra ${c.contra} · ${txtViejo(s,c)}, hay que visitarlo`,"av",ico,false,false];
    if(c.estado=="active"){const k=conflicto(c);
      return[2,k.tit,`${t} contra ${c.contra} · ${k.diaTxt} · ${k.g}-${k.p}${k.fase=="sin_remedio"?" (sin remedio)":""}${k.juego?" · "+k.juego:""}`,k.tono,k.ico,k.parp,k.alarma]}
    if(c.estado=="pending")return[2,t.toUpperCase()+" PEND.",`contra ${c.contra} · empieza en el próximo tick`,"pu",ico,false,false];
    if(terminado(c)&&edadD(s)<=VIEJO){const f=finConf(c);return[f.niv,f.tit,f.txt,f.tono,f.ico,false,false]}}
  if((s.activos||[]).includes("Retreat")||(s.pendientes||[]).includes("Retreat"))return[2,"RETIRADA",`influencia ${c1(s.inf)} %`,"gr"];
  if(s.inf>0&&s.inf<2.5)return[2,"RETIRADA INMINENTE",`${c1(s.inf)} % · ${dBajo(s)} por debajo del 2,5 % (se va a los 5–6)`,"gr","",true,true];
  const vent=s.inf-(s.segunda_inf||0);
  if(s.ctrl&&vent<7)return[2,"VENTAJA BAJA",txtVent(vent,s),"gr"];
  const at=ataque(s);if(at&&at.baja){const pw=ppProb(s),r=resist(s);   // v1.27: explicacion probable y resistencia
    if(pw)return[1,"PROBABLE POWERPLAY",`${at.txt} · ${pw} · resistencia ${r.niv}`,"av","⚡"];
    if(r.niv=="alta"&&s.prev-s.inf<3)return[1,"ACTIVIDAD INUSUAL",`${at.txt} · resistencia alta: poco preocupante`,"av"];
    return[2,"POSIBLE ATAQUE",`${at.txt} · resistencia ${r.niv}`,"gr","",false,true]}
  const hu=hueco(s);if(hu)return[hu.grave?2:1,hu.tit,hu.txt,hu.grave?"gr":"av","⚠"];
  if(s.prev!=null&&s.prev-s.inf>=3&&edadD(s)<=FRESCO)return[1,"BAJADA",`${c1(s.inf-s.prev)} desde ayer`,"av"];
  if(at&&!at.sube)return[1,"ACTIVIDAD INUSUAL",at.txt,"av"];
  if(at)return[1,"ACTIVIDAD A FAVOR",at.txt+" (gente propia o ayuda externa)","fa"];
  const em=estMal(s);if(em.length)return[1,estTit(em[0][1]),`${em[0][0]} ${EST_ES[em[0][1].estado]}${em.length>1?` y ${em.length-1} más`:""}`,"av"];
  const am=AMZ[s.sys];if(am)return[1,"EXPANSIÓN ENEMIGA",`${am[0].n} desde ${am[0].desde} (${c1(am[0].ly)} al)${am.length>1?` y ${am.length-1} más`:""}`,"av","🛸"];
  const sb=segBaja(s);if(sb)return[1,"SEGURIDAD BAJADA",`de ${sb.de} a ${sb.a}`,"av"];
  if((s.pendientes||[]).includes("Expansion")&&edadD(s)<=VIEJO)return[1,"EXPANSIÓN PEND.","","av"];
  return[0,"","","no"];
}
const COLS=[["sys","Sistema"],["inf","Infl."],["d","Ayer"],["sem","7 días"],["vent","Ventaja"],["est","Estados"],["conf","Conflicto / alerta"],["traf","Visitas hoy"],["pob","Población"],["pp","Powerplay"],["t","Dato"],["tick","Próx. tick"]];
function filas(){
  const hoy=hoyUTC();
  return Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).map(s=>{
    const a=alerta(s),junta=expJunta(s,a);
    return{s,a,junta,sys:s.sys,inf:s.inf,d:s.prev!=null?s.inf-s.prev:null,sem:s.sem??null,vent:s.inf-(s.segunda_inf||0),
      est:[...(s.activos||[]).map(es),...(s.pendientes||[]).map(x=>es(x)+" (pend.)")].join(", "),
      conf:a[0]&&(!junta||VER_EXP)?a[1]:"",pob:(s.sis||{}).pob||0,pp:(s.pp||{}).pot||"",traf:(s.trafico||{})[hoy]||0,t:s.t||0,tick:proxTick(s),niv:junta&&!VER_EXP?0:a[0]};
  });
}
// v1.35: resumen en una linea en la cabecera; al tocarlo se despliegan las tarjetas
function pintaResumen(F,tot,ctrl,traf){
  const gr=F.filter(f=>f.niv==2),av=F.filter(f=>f.a[0]==1&&!f.junta),ee=expResto(F);
  const dias=[];for(let i=6;i>=0;i--)dias.push(new Date(Date.now()-i*86400000).toISOString().slice(0,10));
  const serie=dias.map(d=>F.reduce((a,f)=>a+((f.s.trafico||{})[d]||0),0)),ayer=serie[5];
  const flecha="";   // hoy aun no ha terminado: no se compara en % con un dia completo
  const imp=F.filter(f=>nivImp(f.sys)).length,his=F.filter(f=>esHist(f.sys)).length;
  const cnt={};gr.forEach(f=>cnt[f.a[1]]=(cnt[f.a[1]]||0)+1);
  const ico={"DÍA DECISIVO":"⚔","POSIBLE ATAQUE":"🚨","SISTEMA EN DERROTA":"⚔","RETIRADA INMINENTE":"🏳","DISPUTADO":"⚖","VENTAJA BAJA":"⚠","GUERRA PEND.":"⚔"};
  const pills=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>`<span class="rPill">${ico[k]||"⚠"} ${v} ${esc(k.toLowerCase())}</span>`).join("");
  const S0=serie.slice(0,6),desde=S0.findIndex(v=>v>0),S=desde<0?[]:S0.slice(desde),mx=Math.max(1,...S);
  const pts=S.map((v,i)=>`${S.length>1?Math.round(i*120/(S.length-1)):60},${Math.round(24-v/mx*20)}`).join(" ");
  let r=document.getElementById("resumen");
  if(!r){r=document.createElement("button");r.id="resumen";r.type="button";document.getElementById("est").after(r);
    r.onclick=()=>{if(!document.body.classList.contains("enHoy")){vista("hoy");return}const c=document.getElementById("cards");c.hidden=!c.hidden;try{localStorage.setItem("cdsn_res",c.hidden?"0":"1")}catch(e){}}}
  const est=`🛡 ${ctrl}/${tot} · <span style="color:${gr.length?"#ff4632":"#5adc78"}">🔴 ${gr.length} grave${gr.length==1?"":"s"}</span> · 👥 ${traf} hoy`;
  r.innerHTML=est+` <span class="rMas">▾</span>`;document.getElementById("blRes").innerHTML=est;   // v2.59: también en la barra de La Crónica (solo en el ordenador)
  const c=document.getElementById("cards");
  c.innerHTML=`<div class="rC rW"><div class="rK">TERRITORIO</div><div><b class="rBig" style="color:#ffd228">${ctrl}</b><span class="rS2"> controlados de ${tot}</span></div>
     <div class="rBar"><i style="width:${tot?Math.round(ctrl/tot*100):0}%"></i></div><div class="rS">${tot?Math.round(ctrl/tot*100):0} % · ◆ ${imp} bastiones · 🏛 ${his} históricos</div></div>
   <div class="rC" id="rAl" style="cursor:pointer"><div class="rK">ALERTAS</div><div><b class="rBig" style="color:#ff4632">${gr.length}</b> <span style="color:#ff4632">grave${gr.length==1?"":"s"}</span></div>
     <div class="rS"><span style="color:#ff9a2e">${av.length} avisos</span>${ee?` · 🛸 ${ee}`:""}</div>${pills}</div>
   <div class="rC"><div class="rK">TRÁFICO HOY</div><div><b class="rBig">${traf}</b> ${flecha}</div><div class="rS">pilotos en nuestros sistemas${ayer?` · ayer, el día entero: ${ayer}`:""}${S.length>1?" · gráfica: días completos":""}</div>
     ${S.length>1?`<svg viewBox="0 0 120 26" width="100%" height="26" style="margin-top:6px;border:0;background:none"><polyline fill="none" stroke="#66cbff" stroke-width="2" points="${pts}"/></svg>`:""}</div>`;
  let vis="0";try{vis=localStorage.getItem("cdsn_res")||"0"}catch(e){}
  if(!c.dataset.ini){c.hidden=vis!="1";c.dataset.ini=1}
  const al=document.getElementById("rAl");if(al)al.onclick=()=>{const b=document.querySelector('[data-v="hoy"]')||document.querySelector('[data-tab="hoy"]');if(b)b.click()}}
function pinta(){
  if(!D)return;
  let F=filas();const q=document.getElementById("q").value.toLowerCase();
  const tot=F.length,ctrl=F.filter(f=>f.s.ctrl).length,al=F.filter(f=>f.niv).length,traf=F.reduce((a,f)=>a+f.traf,0);
  let tg=tickProx();
  window.TG=tg;   // v1.39: para la cinta del parte
  pintaResumen(F,tot,ctrl,traf);try{botonCro()}catch(e){}
  const tm=document.getElementById("tickmini");if(tm){tm.textContent=" · ⏭ "+(tg?hora(tg):"…");tm.title=tg?"Próximo tick, aproximado":"Próximo tick: el escucha aún lo está aprendiendo"}
  const ej=document.getElementById("expJ"),et=expResto(F);ej.hidden=!et;ej.classList.toggle("on",VER_EXP);
  ej.innerHTML=`🛸 ${esc(et)} <span class="sub">· ${VER_EXP?"toca para juntarlos":"toca para verlos"}</span>`;
  if(q)F=F.filter(f=>f.sys.toLowerCase().includes(q));
  if(document.getElementById("fc").checked)F=F.filter(f=>f.s.ctrl);
  if(document.getElementById("fa").checked)F=F.filter(f=>f.niv);
  if(document.getElementById("ff").checked)F=F.filter(f=>FAV.has(f.sys));
  F.sort((x,y)=>{const fv=FAV.has(y.sys)-FAV.has(x.sys);if(fv)return fv;let a=x[orden],b=y[orden];if(orden=="conf"){a=x.niv;b=y.niv}
    if(a==null)a=-1e9;if(b==null)b=-1e9;const r=typeof a=="string"?a.localeCompare(b):a-b;return asc?r:-r});
  document.getElementById("cnt").textContent=`${F.length} de ${tot}`;
  document.getElementById("cab").innerHTML=COLS.map(([k,n])=>`<th data-k="${k}" class="${k==orden?"o"+(asc?" as":""):""}">${n}</th>`).join("");
  let h="";
  for(const f of F){const s=f.s;
    h+=`<tr class="s ${FILA(f.junta&&!VER_EXP?[0,"","","no"]:f.a)}" data-s="${esc(s.sys)}"><td><span class="fav${FAV.has(s.sys)?" on":""}" data-fav="${esc(s.sys)}">${FAV.has(s.sys)?"★":"☆"}</span><span class="${s.ctrl?"ctrl":""}">${s.ctrl?"■ ":"· "}${esc(s.sys)}</span>${CP(s.sys)}</td>
    <td class="num">${c1(s.inf)} %</td><td class="num ${f.d>0?"up":f.d<0?"dn":""}">${f.d==null?"—":(f.d>0?"+":"")+c1(f.d)}</td><td class="num ${f.sem>0?"up":f.sem<0?"dn":""}" title="Puntos ganados o perdidos en 7 días">${f.sem==null?"—":(f.sem>0?"▲ +":f.sem<0?"▼ ":"")+c1(f.sem)}</td>
    <td class="num ${f.vent<7?"dn":f.vent<15?"":"up"}">${c1(f.vent)}</td><td class="sub">${esc(f.est)||"—"}</td>
    <td>${f.niv?`${TAG(f.a)} <span class="sub">${esc(f.a[2])}</span>`:""}</td>
    <td class="num az">${f.traf||"—"}</td><td class="num sub">${pob(f.pob||null)}</td><td class="sub">${esc(f.pp)||"—"}</td><td class="num sub">${hace(f.t)}</td><td class="num pk">${f.tick?"~"+hora(f.tick):"—"}</td></tr>`;
    if(abiertos.has(s.sys))h+=`<tr class="det"><td colspan="12"><div style="max-width:520px">${arqCard(s.sys)}</div>${detalle(s)}</td></tr>`;}
  document.getElementById("tb").innerHTML=h;
  radarDatos();
  if(!document.getElementById("vHoy").hidden)pintaHoy();if(!document.getElementById("vPP").hidden)pintaPP();if(!document.getElementById("vVis").hidden)pintaVis();if(!document.getElementById("vEvo").hidden)pintaEvo();if(!document.getElementById("vGra").hidden)pintaGra();if(!document.getElementById("vCro").hidden)pintaCro();if(!document.getElementById("vCon").hidden)pintaCon();if(!document.getElementById("vArq").hidden)pintaArq();if(!document.getElementById("vMie").hidden)pintaMie();if(!document.getElementById("vAnq").hidden)pintaAnq();
}
function grafica(h){
  if(!h||h.length<2)return'<span class="sub">histórico: aprendiendo...</span>';
  const W=320,H=90,t0=h[0][0],t1=Math.max(h[h.length-1][0]+3600,now());
  let mn=Math.min(...h.map(p=>p[1])),mx=Math.max(...h.map(p=>p[1]));if(mx-mn<2){const m=(mx+mn)/2;mn=m-1;mx=m+1}mn-=.5;mx+=.5;
  const X=t=>30+(t-t0)/(t1-t0)*(W-36),Y=v=>6+(1-(v-mn)/(mx-mn))*(H-20);
  let d="";h.forEach((p,i)=>{const x=X(p[0]),y=Y(p[1]),xn=i+1<h.length?X(h[i+1][0]):W-6;d+=(i?"L":"M")+x+","+y+"L"+xn+","+y});
  const f=t=>new Date(t*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"});
  return`<svg width="${W}" height="${H}"><path d="${d}" fill="none" stroke="#ff8c00" stroke-width="2"/>
  <text x="2" y="12" fill="#b06a10" font-size="10">${c1(mx)}</text><text x="2" y="${H-14}" fill="#b06a10" font-size="10">${c1(mn)}</text>
  <text x="30" y="${H-2}" fill="#b06a10" font-size="10">${f(t0)}</text><text x="${W-40}" y="${H-2}" fill="#b06a10" font-size="10">${f(t1)}</text></svg>`;
}
function detalle(s){
  const fac=(s.todas||[]).map(x=>{const m=x.n==FAC;
    return`<span class="${m?"ctrl":""}">${esc(x.n)}${x.jug?" <span class='sub'>(jugadores)</span>":""}${FEL[x.fel]?` <span title="felicidad: ${FEL[x.fel][1]}">${FEL[x.fel][0]}</span>`:""}<br><span class="sub">${esc(x.gov)} · ${esc(x.alg)}${(x.act||[]).length?" · "+esc(x.act.map(es).join(", ")):""}${(x.pend||[]).length?" · pend.: "+esc(x.pend.map(es).join(", ")):""}</span></span>
    <div class="bar"><i class="${m?"m":""}" style="width:${Math.min(100,x.inf)}%"></i></div><span class="num">${c1(x.inf)} %</span>`}).join("");
  const con=(s.conflictos||[]).map(c=>`${esc(TIPO[(c.tipo||"").toLowerCase()]||c.tipo)} (${c.estado=="active"?"activo":c.estado=="pending"?"pendiente":"terminado"}) contra <b>${esc(c.contra)}</b>: ${"<span class=up>■</span>".repeat(c.ganados||0)}${"<span class=dn>■</span>".repeat(c.perdidos||0)} ${c.ganados||0}-${c.perdidos||0}`).join("<br>")||"ninguno";
  const tr=Object.entries(s.trafico||{}).sort().slice(-8).map(([d,n])=>`${d.slice(8)}/${d.slice(5,7)}: <b class=az>${n}</b>`).join(" · ")||"—";
  const k=s.tk||{},vent=(k.vent||[]).map(v=>`${new Date(v[0]*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"})} ${hora(v[0])}–${hora(v[1])}`).join("<br>");
  const tk=`último: ${s.tick_ult?hora(s.tick_ult)+(s.tick_marg!=null?" (±"+s.tick_marg+" min)":""):"aún no visto"}<br>
    próximo: <span class=pk>${tickFiable(s)?"~"+hora(proxTick(s))+" (±"+s.tick_disp+" min)":tickProx()?"~"+hora(tickProx())+" (galaxia)":"—"}</span><br>
    aprendidos: ${s.tick_n||0} bien acotados · ${(k.vent||[]).length} ventanas${vent?"<br><span class=sub>"+vent+"</span>":""}`;
  const si=s.sis||{},pp=s.pp||{};
  const sis=`población: ${pob(si.pob)}<br>economía: ${esc(limpia(si.eco))}${si.eco2&&si.eco2!="$economy_None;"?" / "+esc(limpia(si.eco2)):""}<br>
    seguridad: ${esc(SEG[si.seg]||limpia(si.seg))} · gobierno: ${esc(limpia(si.gov))} · alianza: ${esc(si.alg||"—")}<br>
    felicidad de CDSN: ${felTxt(s.fel)}${(s.hsis||[]).length>1?"<br><span class=sub>cambios: "+s.hsis.slice(-4).map(h=>`${new Date(h[0]*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"})} ${pob(h[1])} · seg. ${esc(SEGT[SEGN[h[2]]]??limpia(h[2]))}`).join(" → ")+"</span>":""}<br>
    coordenadas: ${(s.pos||[]).map(v=>v==null?"?":(+v).toFixed(1)).join(" / ")||"—"}${s.ctrl_n?"<br>controla: "+esc(s.ctrl_n):""}`;
  const pw=pp.pot||(pp.pots||[]).length?`potencia: <b>${esc(pp.pot||"ninguna")}</b>${pp.est?" ("+esc(PPE[pp.est]||pp.est)+")":""}<br>
    progreso: ${pct(pp.prog)} · refuerzo: ${pp.ref??"—"} · socavamiento: ${pp.soc??"—"}${(pp.pots||[]).length?"<br><span class=sub>presentes: "+pp.pots.map(esc).join(", ")+"</span>":""}`:"sin Powerplay";
  const zc=(s.zc||[]).map(z=>`${esc(ZC[z.i]||z.i)} <span class=sub>(${hace(z.t)})</span>`).join(" · ")||"no vistas en 24 h";
  const pn=Object.entries(s.pn||{}).map(([c,v])=>`<b>${esc(c)}</b> ${esc(v.n||"")} <span class=sub>(${hace(v.t)})</span> <a target="_blank" rel="noopener" style="color:#ff8c00" href="https://inara.cz/elite/station/?search=${encodeURIComponent(c)}">dueño en Inara ↗</a>`).join("<br>")+(Object.keys(s.pn||{}).length?`<br><span class=sub>El dueño no llega por EDDN; Inara lo muestra si el dueño usa Inara o EDMC.</span>`:"")||"no vistos en 7 días";
  const hz=Object.entries((HIS.zonas||{})[s.sys]||{}).sort().reverse(),hp=Object.entries((HIS.portanaves||{})[s.sys]||{}).sort((a,b)=>b[1].u-a[1].u);
  const hzT=hz.length?`${hz.length} días con zonas: `+hz.slice(0,10).map(([d,L])=>`${fdm(d)} ${L.map(k=>`<span style="color:${ZCC[k][1]}">${ZCC[k][0]}</span>`).join("/")}`).join(" · ")+(hz.length>10?" …":""):"ninguna en 60 días";
  const hpT=hp.length?hp.slice(0,12).map(([c,v])=>`<b>${esc(c)}</b> ${esc(v.n||"")} <span class=sub>${fdm(diaI(v.d))}${diaI(v.u)!=diaI(v.d)?" → "+fdm(diaI(v.u)):""}</span>`).join("<br>")+(hp.length>12?`<br><span class=sub>y ${hp.length-12} más</span>`:""):"ninguno en 60 días";
  const ay=s.prev!=null?`${c1(s.prev)} % → ${c1(s.inf)} % (${(s.inf-s.prev>0?"+":"")+c1(s.inf-s.prev)}) · cambio visto hace ${hace(s.t)}${s.prev_t?" · dato anterior hace "+hace(s.prev_t):""}`:"—";
  const B=(t,c)=>`<h3 style="margin-top:10px">${t}</h3>${c}`;
  const ob=obras(s),obS=new Set(ob.map(o=>o.sitio));
  const obh=ob.map(o=>`🏗️ <b>${esc(o.n)}</b> <span class=sub>${o.pl?"planetaria":"orbital"} · vista hace ${hace(o.t)}</span>`).join("<br>");
  const ests=Object.entries(s.estaciones||{}).filter(([n,e])=>(e.f||e.tipo)&&!/ConstructionDepot/.test(e.tipo||"")&&!/Construction Site/.test(n)).sort((a,b)=>(a[1].ls??1e9)-(b[1].ls??1e9)).slice(0,10)
    .map(([n,e])=>`<span class="${e.f==FAC?"ctrl":""}">${esc(n)}</span> <span class=sub>${esc(e.tipo||"")}${e.ls!=null?" · "+e.ls+" ls":""} · ${esc(e.f||"?")}</span>${e.estado&&EST_ES[e.estado]?` <span class="tag k-av">${esc(EST_ES[e.estado])}</span>`:""}`).join("<br>")||"<span class=sub>aún no vistas (salen al atracar)</span>";
  const asn=Object.entries(s.asent||{}).sort((a,b)=>(b[1].f==FAC)-(a[1].f==FAC)||a[0].localeCompare(b[0])).slice(0,12)
    .map(([n,a])=>`<span class="${a.f==FAC?"ctrl":""}">${esc(n)}</span> <span class=sub>${esc(a.cuerpo||"")} · ${esc(a.f)}</span>`).join("<br>");
  const amz=(AMZ[s.sys]||[]).map(a=>`🛸 <b>${esc(a.n)}</b> desde ${esc(a.desde)} <span class=sub>(${c1(a.ly)} al · ${a.est=="pend"?"pendiente":"en curso"})</span>`).join("<br>");
  return`<div class="dg"><div><h3>Facciones</h3><div class="fac">${fac}</div>${B("Sistema",sis)}${B("Powerplay",pw)}</div>
  <div><h3>Influencia</h3>${grafica(s.hinf)}${B("Desde ayer",ay)}${B("Conflictos",con)}
  ${B("Estados de CDSN","activos: "+esc((s.activos||[]).map(es).join(", ")||"—")+"<br>pendientes: "+esc((s.pendientes||[]).map(es).join(", ")||"—")+"<br>recuperando: "+esc((s.recuperando||[]).map(es).join(", ")||"—"))}</div>
  <div>${B("Tick",tk)}${B("Visitas (pilotos distintos por día)",tr)}${B("Zonas de conflicto",zc)}${B("Zonas de conflicto · 60 días",hzT)}${B("Portanaves vistos",pn)}${B("Portanaves · 60 días",hpT)}${B("Estaciones",ests)}${ob.length?B(`Obras (${ob.length})`,obh+`<br><a target="_blank" rel="noopener" style="color:#ff8c00" href="${inaraSis(s.sys)}">Ver el arquitecto en Inara ↗</a>`):""}${asn?B("Asentamientos (Odyssey)",asn):""}${amz?B("Expansiones que pueden llegar aquí",amz):""}
  ${B("Dato","fuente "+esc(s.src||"")+" · hace "+hace(s.t))}</div></div>`;
}
function zona(){
  const Z=Object.entries(D.zona||{}).filter(([n,z])=>!PPF||z.pot==PPF||(z.pots||[]).includes(PPF));if(!Z.length)return"";
  Z.sort((a,b)=>(a[1].pot||"~").localeCompare(b[1].pot||"~")||a[0].localeCompare(b[0]));
  return`<details><summary class="pps">Powerplay alrededor: ${Z.length} sistemas a menos de 20 ly de los nuestros (toca para ver)</summary><div class="tw" style="padding:6px 0 20px"><table style="min-width:600px"><tr><th>Sistema</th><th>Potencia</th><th>Estado</th><th class=num>Progreso</th><th>Presentes</th><th class=num>Dato</th></tr>`+
   Z.map(([n,z])=>`<tr><td>${esc(n)}${CP(n)}</td><td>${z.pot?ppNom(z.pot):"—"}</td><td>${esc(PPE[z.est]||z.est||"—")}</td><td class=num>${pct(z.prog)}</td><td class=sub>${(z.pots||[]).map(esc).join(", ")}</td><td class="num sub">${hace(z.t)}</td></tr>`).join("")+"</table></div</details>";
}
// v2.09: los datos se piden con «no-cache»: GitHub solo manda el fichero si ha cambiado (si no, responde «sin cambios» y se usa la copia).
//        Antes se ponía ?hora en la dirección y se bajaba entero cada vez (faccion.json ≈ 1,25 MB).
const fresco=u=>fetch(u,{cache:"no-cache"});
let CARGANDO=null,CARGA_T=0;
function carga(){if(CARGANDO)return CARGANDO;CARGANDO=carga2().finally(()=>{CARGANDO=null;CARGA_T=Date.now()});return CARGANDO}   // v2.09: nunca dos cargas a la vez
async function carga2(){
  await null;   // v2.09.2: espera a que se lea todo app.js (el parte y las anarquías se declaran más abajo)
  try{
    // v2.09: todo se pide a la vez (antes, uno detrás de otro)
    const pD=fresco(DATOS).then(r=>r.json());
    const T=(u,f)=>fresco(u).then(r=>r.ok?r.text():"").then(f).catch(()=>{});   // fichero de texto -> f(texto); si falla, se deja lo de antes
    const J=(u,f)=>fresco(u).then(r=>r.ok?r.json():null).then(j=>{if(j!=null)f(j)}).catch(()=>{});
    const resto=Promise.all([
      cargaAnq().catch(()=>{}),   // v1.27: overlaps para la resistencia
      cargaParte().catch(()=>{}),  // v1.28: parte del dia (IA)
      T(DAT_RAW+"excursiones.txt",t=>{EXC=excLee(t)}),   // v2.55
      T(DAT_RAW+"nave_semana.txt",t=>{NVS=nvsLee(t)}),   // v2.60
      T(RAXEX_URL,t=>{RAXEX=t.split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("#")).map(l=>new RegExp("^"+l.replace(/[.+?^${}()|[\]\\]/g,"\\$&").replace(/\*/g,".*")+"$","i"))}),
      T("https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/raxxla_red.txt",t=>{RED=redLee(t)}),   // v2.25
      J("https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/raxxla_parte.json",j=>{SONDA=(j&&j.partes)||[]}),   // v2.33
      ...PAD_SEC.map(([k,,f])=>T("https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/"+f,t=>{PADRINO[k]=padLee(t)})),
      T(FIJA_URL,t=>{   // las lineas con # no salen; --- separa noticias
        FIJA=t.split(/^---\s*$/m).filter(b=>!/^\s*\[off\]\s*$/mi.test(b)).map(b=>b.split("\n").filter(l=>!l.trim().startsWith("#")).join("\n").trim()).filter(Boolean)
          .map(b=>{const[tx,I,fj,ci]=fijSep(b),[a,...r]=tx.split("\n");return[a.trim(),r.join("\n").trim(),I,fj,ci]}).filter(x=>x[0]||x[2].length)}),
      fresco(AJ_URL).then(r=>r.ok?r.json():{}).then(j=>{AJ=j||{};navPon()}).catch(()=>{}),   // v1.71
      T(ANUN_URL,t=>{ANUN=leeAnuncios(t)}),   // v1.68
      ...["des","enl"].map(k=>T(REC_URL[k],t=>{REC[k]=recLee(t);if(VACT==k)pintaRec(k)})),   // v2.31
      T(BIT_URL,t=>{BIT=leeBitacora(t).E.filter(e=>!e.off)}),   // v1.70; v1.71: sin las apagadas
      J(HIST_URL,j=>{if(j.rivales)HIS=j}),
      T(ARQ_URL,t=>{const A={};
        for(const l of t.split("\n")){if(l.trim().startsWith("#"))continue;const i=l.indexOf("=");if(i<1)continue;const k=l.slice(0,i).trim(),v=l.slice(i+1).trim();if(k&&v)A[k.toLowerCase()]=v}
        ARQ=A}),
      T(IMP_URL,t=>{   // v1.31: un sistema por linea; # = comentario
        const M=new Map();let nv=1;for(const l of t.split("\n")){const x=l.trim();if(!x||x.startsWith("#"))continue;
          const m=x.match(/^\[\s*nivel\s*(\d+)\s*\]$/i);if(m){nv=+m[1];continue}M.set(x.toLowerCase(),nv)}
        IMP=M}),
      J(ALR_URL,j=>{ALR=j}),   // v1.43
      J(DAT_RAW+"evolucion.json",j=>{EVO=j.dias||{}}),   // v2.82
      J(EXTRA_URL,j=>{EXTRA=j.noticias||[]}),   // v1.45
      T(CARGOS_URL,t=>{const C=[];for(const b of t.split("\n")){const l=b.trim();if(!l||l[0]=="#")continue;const m=l.match(/^cargo:\s*(.+)$/i),[a,u]=(m?m[1]:l).split("|").map(x=>x.trim());
        if(m)C.push({p:a,u:u||a,g:[]});else if(C.length&&a)C[C.length-1].g.push(a)}CARGOS=C.filter(c=>c.g.length)}),   // v2.79
      T("miembros.txt",t=>{const M=new Map();
        for(const l of t.split("\n")){const n=l.trim();if(n&&!n.startsWith("#"))M.set(n.toLowerCase(),n)}
        if(M.size)MIEM=M})]);
    D=await pD;AMZ=amenazas();
    await resto;
    revisaFija();
    
    document.getElementById("est").innerHTML=estCab()+servCab()+`<span id="tickmini" style="color:#ffb43c"></span>`;
    document.getElementById("pie").textContent=`Escucha EDDN de CDSN · ${Object.keys(D.sistemas||{}).length} sistemas · página actualizada ${new Date().toLocaleTimeString("es-ES")} (se refresca sola cada 5 min)`;
    pinta();sinRed();revisaAtaques();revisaPrincipales();revisaInusual();barLectura();rsRevisa();revisaDefensa();
  }catch(x){if(D){sinRed(true)}else document.getElementById("est").textContent="no se pudieron leer los datos: "+x}
}
document.getElementById("cab").onclick=e=>{const k=e.target.dataset.k;if(!k)return;if(k==orden)asc=!asc;else{orden=k;asc=k=="sys"}pinta()};
document.getElementById("tb").onclick=e=>{if(e.target.dataset.fav!=null){cambiaFav(e.target.dataset.fav);return}const tr=e.target.closest("tr.s");if(!tr)return;const n=tr.dataset.s;abiertos.has(n)?abiertos.delete(n):abiertos.add(n);pinta()};
document.getElementById("expJ").onclick=()=>{VER_EXP=!VER_EXP;pinta()};
for(const id of["q","fc","fa","ff"])document.getElementById(id).oninput=pinta;
const t0=Date.now();
function quitaArranque(){const a=document.getElementById("arranque");if(!a||a.dataset.va)return;a.dataset.va=1;   // v2.17: el escudo avanza hacia la pantalla
  setTimeout(()=>{a.classList.add("zoom");setTimeout(()=>a.remove(),1150)},Math.max(0,3500-(Date.now()-t0)))}
carga().finally(quitaArranque);setTimeout(quitaArranque,8000);setInterval(()=>{if(!document.hidden)carga()},300000);   // v2.09: con la web en segundo plano no descarga

// ---------- RADAR (igual que el de la pantalla del ESP32) ----------
// leyenda del radar: abierta la primera vez, luego recuerda si la cerraste
{const l=document.getElementById("rley");let a="1";try{a=localStorage.getItem("cdsn_ley")??"1"}catch(e){}l.open=a=="1";
 l.addEventListener("toggle",()=>{try{localStorage.setItem("cdsn_ley",l.open?"1":"0")}catch(e){}})}
const R_={verExp:false,cv:document.getElementById("rad"),S:[],cx:0,cz:0,k:1,def:null,ang:0,pausa:false,sel:null,t0:0,on:false,pt:new Map(),mov:0};
const COL={fondo:"#120b02",rej:"#4a2c08",verde:"#5adc78",amar:"#ffd228",nar:"#ff8c00",rojo:"#ff4632",blanco:"#fff",nmed:"#aa5f0a",ilum:"#ffebb4",
  gr:"#ff4632",di:"#ffeb00",av:"#ff6400",fa:"#5adc78",pu:"#af5fff"};   // colores de los avisos (tono)
const parp=()=>Math.floor(Date.now()/500)%2==0;   // fase del parpadeo de los conflictos en marcha
const med=v=>{v=[...v].sort((a,b)=>a-b);return v.length?v[v.length>>1]:0};
function radarDatos(){
  const ant=R_.S.length;
  R_.S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&s.pos).map(s=>{const a=alerta(s);const exp=a[1]=="EXPANSIÓN PEND.";return{s,x:s.pos[0],z:s.pos[2],niv:exp&&!R_.verExp?0:a[0],exp,al:a,luz:0}});
  if(!ant||!R_.def)vistaDef();
  pintaAlertas();
  if(R_.sel){const n=R_.S.find(o=>o.s.sys==R_.sel);if(n)ficha(n)}
}
function vistaDef(){
  const C=R_.S.filter(o=>o.s.ctrl),B=C.length?C:R_.S;
  const cx=med(B.map(o=>o.x)),cz=med(B.map(o=>o.z));
  const ds=R_.S.map(o=>Math.hypot(o.x-cx,o.z-cz)).sort((a,b)=>a-b);
  const d80=ds.length?ds[Math.floor(ds.length*.8)]:50;
  R_.def={cx,cz,d80:Math.max(d80,1)};R_.cx=cx;R_.cz=cz;R_.k=0;   // k se calcula al conocer el tamaño
}
function tam(){
  const cv=R_.cv,w=cv.clientWidth,h=Math.min(w,Math.round(innerHeight*.72)),dpr=devicePixelRatio||1;
  if(cv.width!=Math.round(w*dpr)||cv.height!=Math.round(h*dpr)){cv.style.height=h+"px";cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  return{w,h,dpr,R:Math.min(w,h)/2-6};
}
function aPantalla(o,T){const dx=(o.x-R_.cx)*R_.k,dz=(o.z-R_.cz)*R_.k;return[T.w/2+dx,T.h/2-dz,dx,dz]}
function dibuja(t){
  if(!R_.on)return;requestAnimationFrame(dibuja);
  const T=tam(),g=R_.cv.getContext("2d"),{w,h,R}=T,cx=w/2,cy=h/2;
  if(!R_.k&&R_.def)R_.k=.9*R/R_.def.d80;
  const dt=R_.t0?Math.min(100,t-R_.t0):16;R_.t0=t;
  const antes=R_.ang;if(!R_.pausa)R_.ang=(R_.ang+dt*360/4000)%360;     // una vuelta cada 4 s
  g.setTransform(T.dpr,0,0,T.dpr,0,0);g.fillStyle=COL.fondo;g.fillRect(0,0,w,h);
  // estela del barrido
  const A=a=>(a-90)*Math.PI/180;
  for(let i=28;i>=0;i--){const a1=R_.ang-(i+1)*2,a2=R_.ang-i*2+.5;
    g.fillStyle=`rgba(200,110,0,${(.42*(1-i/29)**1.6).toFixed(3)})`;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,R,A(a1),A(a2));g.closePath();g.fill()}
  // rejilla
  g.strokeStyle=COL.rej;g.lineWidth=1;g.beginPath();
  for(let i=1;i<=3;i++){g.moveTo(cx+R*i/3,cy);g.arc(cx,cy,R*i/3,0,2*Math.PI)}
  g.moveTo(cx-R,cy);g.lineTo(cx+R,cy);g.moveTo(cx,cy-R);g.lineTo(cx,cy+R);g.stroke();
  g.strokeStyle="rgba(255,200,90,.9)";g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+R*Math.cos(A(R_.ang)),cy+R*Math.sin(A(R_.ang)));g.stroke();
  // sistemas
  const pulso=(Math.sin(t/160)+1)/2,lab=[];
  const pasa=a=>{let d=(R_.ang-a+360)%360,b=(R_.ang-antes+360)%360;return d<=b+.01};
  const L=R_.S.map(o=>{const[x,y,dx,dz]=aPantalla(o,T);o.sx=x;o.sy=y;
    let a=Math.atan2(dx,dz)*180/Math.PI;if(a<0)a+=360;
    if(Math.hypot(dx,dz)<=R&&!R_.pausa&&pasa(a))o.luz=1;else o.luz=Math.max(0,o.luz-dt/900);
    return o});
  const color=o=>o.s.inf>50?COL.verde:o.s.inf>20?COL.amar:COL.nar;
  for(const o of L){const{sx:x,sy:y}=o;if(x<-30||y<-30||x>w+30||y>h+30)continue;
    const ca=COL[o.al[3]]||COL.rojo;g.globalAlpha=o.al[5]&&!parp()?.3:1;   // al parpadear se atenua, no se apaga
    if(o.niv==2){const r=9+pulso*5;g.strokeStyle=ca;g.lineWidth=2.5;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
      if(o.luz>0){g.fillStyle=`rgba(255,70,50,${(o.luz*.35).toFixed(2)})`;g.beginPath();g.arc(x,y,r+8*o.luz,0,7);g.fill()}}
    else if(o.niv==1){g.globalAlpha=.5;g.strokeStyle=ca;g.lineWidth=1;g.beginPath();g.arc(x,y,8,0,7);g.stroke()}   // aviso leve: fino y discreto
    g.globalAlpha=1;
    g.fillStyle=o.luz>.05?mezcla(color(o),COL.ilum,o.luz):color(o);
    if(o.s.ctrl)g.fillRect(x-4,y-4,8,8);else{g.beginPath();g.arc(x,y,3,0,7);g.fill()}
    if(FAV.has(o.s.sys)){g.fillStyle="#ffd228";g.font="11px system-ui,sans-serif";g.textBaseline="middle";g.textAlign="center";g.fillText("★",x,y-12);g.textAlign="left"}
    if(R_.sel==o.s.sys){g.strokeStyle="#fff";g.lineWidth=1.5;g.strokeRect(x-8,y-8,16,16)}}
  // nombres: primero alertas, luego controlados, luego el resto (sin solaparse)
  g.font="12px system-ui,sans-serif";g.textBaseline="middle";const kz=R_.def?R_.k*R_.def.d80/(.9*R):1;
  for(const pas of[0,1,2]){if(pas==1&&kz<1.4)break;if(pas==2&&kz<3)break;
    for(const o of L){const ok=pas==0?o.niv>1:pas==1?(o.s.ctrl&&!o.niv)||o.niv==1:!o.s.ctrl&&!o.niv;if(!ok&&!(pas==0&&(R_.sel==o.s.sys||FAV.has(o.s.sys))))continue;
      const x=o.sx+(o.niv?17:9),y=o.sy,n=o.s.sys,wd=g.measureText(n).width;
      if(x>w||y<0||y>h||x+wd<0)continue;
      if(lab.some(r=>x<r[0]+r[2]+4&&r[0]<x+wd+4&&Math.abs(y-r[1])<13))continue;
      lab.push([x,y,wd]);g.fillStyle=o.niv?COL[o.al[3]]||COL.rojo:o.s.ctrl?COL.blanco:COL.nmed;g.fillText(n,x,y)}}
  g.fillStyle=COL.rej;g.font="11px system-ui,sans-serif";g.textBaseline="alphabetic";g.textAlign="right";
  g.fillText(`anillo ${Math.round(R/3/R_.k)} ly`,w-6,h-6);g.textAlign="left";
}
function mezcla(a,b,f){const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*f)).join(",")})`}
function tocaEn(x,y){
  let m=null,dm=28*28;for(const o of R_.S){if(!o.niv)continue;const d=(o.sx-x)**2+(o.sy-y)**2;if(d<dm){dm=d;m=o}}
  if(m)return m;dm=22*22;for(const o of R_.S){const d=(o.sx-x)**2+(o.sy-y)**2;if(d<dm){dm=d;m=o}}return m;
}
function fichaHTML(o){const s=o.s,v=s.inf-(s.segunda_inf||0);
  return`<b style="font-size:17px;color:${s.ctrl?"#fff":"#ff8c00"}">${esc(s.sys)}</b>${CP(s.sys)} ${s.ctrl?"<span class='sub'>(controlado)</span>":""}
   ${o.niv?`<div style="margin:4px 0">${TAG(o.al)} <span class="sub">${esc(o.al[2])}</span></div>`:""}
   ${arqCard(s.sys)}${resistHTML(s)}
   <div class="sub" style="margin:4px 0">Influencia ${c1(s.inf)} % · ventaja ${c1(v)} · ${s.prev!=null?"ayer "+(s.inf-s.prev>0?"+":"")+c1(s.inf-s.prev)+" · ":""}dato de hace ${hace(s.t)}</div>
   <div style="margin:6px 0 4px"><a target="_blank" rel="noopener" style="color:#ff8c00" href="https://inara.cz/elite/starsystem/?search=${encodeURIComponent(s.sys)}">Inara ↗</a> &nbsp; <a target="_blank" rel="noopener" style="color:#ff8c00" href="https://spansh.co.uk/search/${encodeURIComponent(s.sys)}">Spansh ↗</a> <span class="sub">(arquitecto, estaciones…)</span></div>`}
function ficha(o){   // un toque: linea corta bajo el radar
  R_.sel=o.s.sys;document.getElementById("rficha").innerHTML=fichaHTML(o)+`<div class="sub">Toca dos veces el sistema para ver la ficha completa</div>`;
  if(!document.getElementById("rfull").hidden)fichaEntera(o,true);
}
function fichaEntera(o,solo){   // dos toques: ficha a pantalla completa
  R_.sel=o.s.sys;const f=document.getElementById("rfull");
  document.getElementById("rfullc").innerHTML=fichaHTML(o)+detalle(o.s);
  const fb=document.getElementById("rfav");fb.textContent=FAV.has(o.s.sys)?"★ Favorito":"☆ Favorito";fb.onclick=()=>{cambiaFav(o.s.sys);fb.textContent=FAV.has(o.s.sys)?"★ Favorito":"☆ Favorito"};
  if(solo)return;
  if(f.hidden){f.hidden=false;f.scrollTop=0;document.body.style.overflow="hidden";history.pushState({ficha:1},"")}
}
function cierraFicha(){const f=document.getElementById("rfull");if(f.hidden)return;f.hidden=true;document.body.style.overflow=""}
document.getElementById("rvolver").onclick=()=>history.back();
addEventListener("popstate",cierraFicha);
function franjaExp(){   // la expansion es de toda la faccion: una sola franja; al tocarla se ven u ocultan sus aros
  const n=R_.S.filter(o=>o.exp).length,f=document.getElementById("rexp");f.hidden=!n;
  f.innerHTML=`⬆ EXPANSIÓN PENDIENTE · toda la facción <span class="sub">· ${R_.verExp?"toca para ocultar":"toca para ver"} ${n} sistemas</span>`;f.classList.toggle("on",R_.verExp)}
document.getElementById("rexp").onclick=()=>{R_.verExp=!R_.verExp;for(const o of R_.S)if(o.exp)o.niv=R_.verExp?o.al[0]:0;pintaAlertas()};
function pintaAlertas(){franjaExp();
  const CR=/DECISIVO|EN DERROTA|RETIRADA INMINENTE|^RETIRADA$|POSIBLE ATAQUE|^HUECO/;
  const A=R_.S.filter(o=>o.niv).sort((a,b)=>CR.test(b.al[1])-CR.test(a.al[1])||prImp(a.s.sys)-prImp(b.s.sys)||b.niv-a.niv||a.s.inf-b.s.inf);
  document.getElementById("ral").innerHTML=A.map(o=>`<button data-s="${esc(o.s.sys)}">${TAG(o.al)} ${esc(o.s.sys)}</button>`).join("");
  document.getElementById("rInfo").textContent=`${R_.S.length} sistemas · ${A.length} alertas`;
}
document.getElementById("ral").onclick=e=>{const b=e.target.closest("button");if(!b)return;const o=R_.S.find(o=>o.s.sys==b.dataset.s);if(!o)return;
  R_.cx=o.x;R_.cz=o.z;ficha(o);document.getElementById("rficha").scrollIntoView({behavior:"smooth",block:"nearest"})};
function zoomEn(f,px,py){const T=tam();px??=T.w/2;py??=T.h/2;
  const nk=Math.min(60,Math.max(.02,R_.k*f));const wx=R_.cx+(px-T.w/2)/R_.k,wz=R_.cz-(py-T.h/2)/R_.k;
  R_.k=nk;R_.cx=wx-(px-T.w/2)/nk;R_.cz=wz+(py-T.h/2)/nk}
document.getElementById("rMas").onclick=()=>zoomEn(1.5);document.getElementById("rMenos").onclick=()=>zoomEn(1/1.5);
document.getElementById("rCen").onclick=()=>{if(R_.def){R_.cx=R_.def.cx;R_.cz=R_.def.cz;R_.k=0}};
document.getElementById("rPausa").onclick=e=>{R_.pausa=!R_.pausa;e.target.textContent=R_.pausa?"▶":"❚❚"};
const cv=R_.cv,pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);R_.pt.set(e.pointerId,pos(e));R_.mov=0});
cv.addEventListener("pointermove",e=>{if(!R_.pt.has(e.pointerId))return;const p=pos(e),q=R_.pt.get(e.pointerId);
  if(R_.pt.size==1){R_.cx-=(p[0]-q[0])/R_.k;R_.cz+=(p[1]-q[1])/R_.k;R_.mov+=Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])}
  else if(R_.pt.size==2){const o=[...R_.pt.entries()].find(([id])=>id!=e.pointerId)[1];
    const d0=Math.hypot(q[0]-o[0],q[1]-o[1]),d1=Math.hypot(p[0]-o[0],p[1]-o[1]);if(d0>0)zoomEn(d1/d0,(p[0]+o[0])/2,(p[1]+o[1])/2);R_.mov+=99}
  R_.pt.set(e.pointerId,p)});
const suelta=e=>{if(!R_.pt.has(e.pointerId))return;const p=pos(e);R_.pt.delete(e.pointerId);
  if(e.type=="pointerup"&&R_.mov<8&&!R_.pt.size){const o=tocaEn(p[0],p[1]),t=performance.now(),u=R_.ult;
    const doble=u&&t-u.t<400&&Math.hypot(p[0]-u.x,p[1]-u.y)<30;R_.ult=doble?null:{t,x:p[0],y:p[1]};
    if(doble){if(o)fichaEntera(o);else document.getElementById("rCen").click();return}
    if(o)ficha(o);else{R_.sel=null;document.getElementById("rficha").innerHTML=""}}};
cv.addEventListener("pointerup",suelta);cv.addEventListener("pointercancel",suelta);
cv.addEventListener("wheel",e=>{e.preventDefault();const p=pos(e);zoomEn(e.deltaY<0?1.2:1/1.2,p[0],p[1])},{passive:false});
cv.addEventListener("dblclick",e=>e.preventDefault());
const VISTAS={tabla:"vTabla",radar:"vRadar",hoy:"vHoy",pp:"vPP",vis:"vVis",evo:"vEvo",gra:"vGra",cro:"vCro",con:"vCon",arq:"vArq",mie:"vMie",anq:"vAnq",ctb:"vCtb",des:"vDes",enl:"vEnl"};
// ---------- contador de visitas anonimo (GoatCounter, cdsngoatcountercom.goatcounter.com) ----------
// Sin cookies ni scripts de fuera: una imagen de 1 pixel por pagina y por pestaña vista (una vez por pestaña y carga).
const CONTADOR="https://cdsngoatcountercom.goatcounter.com/count",CONTADAS=new Set();
function contarVisita(v){if(CONTADAS.has(v)||!/github\.io$/.test(location.hostname))return;CONTADAS.add(v);
  try{const q=new URLSearchParams({p:"/"+(v=="tabla"?"":v),t:"CDSN · "+v,r:CONTADAS.size==1?document.referrer:"",s:screen.width,rnd:Math.random().toString(36).slice(2)});
    new Image().src=CONTADOR+"?"+q}catch(e){}}
// v1.38: cabecera de una linea en modo lectura; ☰ despliega las pestanas; ⚠ si hay algo critico
function barLectura(){const b=document.getElementById("barLect");if(!b)return;
  const n=(typeof ATK!="undefined"&&ATK)?ATK.length:0,w=document.getElementById("blAtk");
  w.hidden=!n;w.textContent="⚠ "+n;w.title=n?`${n} alerta${n==1?"":"s"} crítica${n==1?"":"s"}: toca para verla${n==1?"":"s"}`:""}
// v2.16: menú desplegable único, agrupado (páginas de la web y secciones de La Crónica)
const MENU=[["📰 LA CRÓNICA",[["c:","Portada"],["c:cronica","📌 Almirante"],["c:resumen","📊 Resúmenes"],["c:bitacora","📖 Bitácora"],["c:tablon","🗒 Tablón de anuncios"],["c:raxxla","🌀 ¿Dónde está RAXXLA?"]]],
 ["🎯 QUÉ HACER",[["v:hoy","Hoy"],["c:naves","🚀 El concesionario"],["c:ingenieros","🔧 Ingenieros"],["v:con","Consejos"]]],
 ["⚔ ESCUADRÓN",[["v:mie","Miembros"],["v:arq","Arquitectos"],["v:ctb","Contribuciones"]]],
 ["🗞 NOTICIAS POR TEMA",[["c:conflictos","⚔ Conflictos"],["c:expansion","🛸 Expansión"],["c:vecindario","🔭 Vecindario"],["c:oportunidad","🎯 Oportunidades"],["c:obras","🏗 Obras"],["c:estaciones","🏢 Estaciones"],["c:poblacion","👥 Población"],["c:actividad","📈 Actividad"],["c:thargoides","👾 Thargoides"]],1],
 ["🗺 NUESTROS SISTEMAS",[["v:tabla","Tabla"],["v:radar","Radar"],["v:vis","Visitas"],["v:evo","Evolución"],["v:gra","Gráficos"]]],
 ["🌌 GALAXIA",[["v:pp","Powerplay"],["v:anq","Anarquías"],["c:campo","🌿 Cuaderno de campo"],["c:excursion","🔭 La excursión de la semana"]]],
 ["📦 RECURSOS",[["v:des","⬇ Descargas"],["v:enl","🔗 Enlaces"]]]];
let VACT="cro";
function pintaMenu(){const m=document.getElementById("menuG");if(!m)return;
  const ok=k=>k=="c:bitacora"?(typeof ON!="function"||ON("bitacora")):k=="c:tablon"?(typeof tablonA!="function"||tablonA().length>0):true;
  const on=k=>k[0]=="v"?VACT==k.slice(2):VACT=="cro"&&CS==k.slice(2);
  m.innerHTML=`<div class="mgG">${MENU.map(([t,L,ancho])=>`<div class="mgB${ancho?" mgT":""}"><h3>${t}</h3>${ancho?"<div>":""}${L.filter(([k])=>ok(k)).map(([k,n])=>`<button data-m="${k}" class="${on(k)?"on":""}">${n}</button>`).join("")}${ancho?"</div>":""}</div>`).join("")}</div>`}
function menuAbre(si){const m=document.getElementById("menuG");if(si==null)si=m.hidden;if(si)pintaMenu();m.hidden=!si;
  document.querySelectorAll(".bMenu").forEach(b=>b.setAttribute("aria-expanded",si?"true":"false"));
  if(si){const b=document.body.classList.contains("lectura")?document.getElementById("barLect"):document.getElementById("hdMenu");const r=b.getBoundingClientRect();m.style.top=Math.max(8,r.bottom+6)+"px"}}
document.getElementById("blMenu").onclick=e=>{e.stopPropagation();menuAbre()};
document.getElementById("hdMenu").onclick=e=>{e.stopPropagation();menuAbre()};
document.getElementById("menuG").onclick=e=>{e.stopPropagation();const b=e.target.closest("[data-m]");if(!b)return;const k=b.dataset.m;menuAbre(false);
  if(k[0]=="v")vista(k.slice(2));else{CS=k.slice(2);if(VACT!="cro")vista("cro");else pintaCro()}scrollTo(0,0)};
document.addEventListener("click",e=>{const m=document.getElementById("menuG");if(m&&!m.hidden&&!e.target.closest("#menuG"))menuAbre(false)});
document.addEventListener("keydown",e=>{if(e.key=="Escape")menuAbre(false)});
document.getElementById("blAtk").onclick=()=>{const b=document.getElementById("ataque");if(b&&b.onclick)b.onclick();else if(typeof abreAtaque=="function")abreAtaque()};
document.querySelector(".tabs").addEventListener("click",()=>document.body.classList.remove("menuAb"));
function vista(v){
  if(!VISTAS[v])v="tabla";VACT=v;contarVisita(v);try{localStorage.setItem("cdsn_vista",v)}catch(e){}
  for(const[k,id]of Object.entries(VISTAS))document.getElementById(id).hidden=k!=v;
  document.querySelectorAll(".tabs button").forEach(b=>b.classList.toggle("on",b.dataset.v==v));
  if(v=="cro")leidaCro();document.body.classList.toggle("lectura",v=="cro");document.body.classList.toggle("enHoy",v=="hoy");document.body.classList.toggle("enRadar",v=="radar");   // v1.76: tarjetas y franjas solo donde hacen falta
document.body.classList.remove("menuAb");try{menuAbre(false)}catch(e){}barLectura();   // v1.38: modo lectura en La Cronica
  if(v=="radar"&&!R_.on){R_.on=true;R_.t0=0;requestAnimationFrame(dibuja)}if(v!="radar")R_.on=false;
  if(v=="hoy")pintaHoy();if(v=="pp")pintaPP();if(v=="vis")pintaVis();if(v=="evo")pintaEvo();if(v=="gra")pintaGra();if(v=="cro")pintaCro();if(v=="con")pintaCon();if(v=="arq")pintaArq();if(v=="mie")pintaMie();if(v=="anq")pintaAnq();if(v=="ctb")pintaCtb();if(v=="des"||v=="enl")pintaRec(v);
}
document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>vista(b.dataset.v));
try{vista("cro")}catch(e){}   // v1.29: siempre abre en La Crónica
document.getElementById("acerca").onclick=e=>{e.preventDefault();const a=document.getElementById("acd");a.hidden=!a.hidden;if(!a.hidden)a.scrollIntoView({behavior:"smooth"})};
// v2.63: los enlaces legales del pie abren «Acerca de» en su apartado
document.querySelectorAll("#legal a").forEach(b=>b.onclick=e=>{e.preventDefault();document.getElementById("acd").hidden=false;document.querySelector(b.getAttribute("href")).scrollIntoView()});
const vl=document.getElementById("verl");vl.textContent=VERSION+" · novedades";vl.onclick=e=>{e.preventDefault();novedades()};
document.getElementById("verA").textContent=VERSION+(NOVEDADES[0]?" · "+NOVEDADES[0][1]:"");
// ---------- sin conexion ----------
function sinRed(fallo){const b=document.getElementById("sinred"),off=fallo||!navigator.onLine;b.hidden=!off;
  if(off)b.textContent=`📡 Sin conexión · mostrando los datos guardados${D&&D.t?" de hace "+hace(D.t):""}`}
addEventListener("offline",()=>sinRed());addEventListener("online",()=>{sinRed();carga()});
// ---------- pestaña Hoy: que sistemas necesitan ayuda y que hacer ----------
const ACC={war:"Combate: zonas de conflicto y misiones de combate a favor de CDSN",civilwar:"Combate: zonas de conflicto y misiones de combate a favor de CDSN",
 election:"Sin violencia: misiones, comercio con beneficio y datos de exploración en estaciones de CDSN"};
const SUBIR="Subir influencia: misiones de CDSN, comercio con beneficio, bonos y datos de exploración en sus estaciones";
function tareas(){
  const L=[];
  for(const s of Object.values(D.sistemas||{})){if(s.fuera||s.inf==null)continue;
    const v=s.inf-(s.segunda_inf||0),act=s.activos||[],pen=s.pendientes||[],add=(p,tag,k,por,acc,ico,parp)=>L.push({s,p:p+(FAV.has(s.sys)?5:0),tag,k,por,acc,ico,parp});
    let hecho=false;const SUB=subir(s);
    for(const c of s.conflictos||[]){const t=(c.tipo||"").toLowerCase(),nom=TIPO[t]||"Conflicto";
      if(confViejo(s,c)){add(54,"CONFLICTO SIN CONFIRMAR","av",`${nom} contra ${c.contra} · ${txtViejo(s,c)}`,"Saltar al sistema con EDMC encendido para saber "+(pendViejo(s,c)?"si ha empezado y cómo va":"cómo acabó"));hecho=true}
      else if(c.estado=="active"){const k=conflicto(c),pr={decisivo:104,sin_remedio:103,derrota:102,igualado:100,disputado:99,defensa:97,a_un_dia:96,victoria:60}[k.fase];
        add(pr,k.tit,k.tono,`${nom} contra ${c.contra} · ${k.diaTxt} · ${k.g}-${k.p} (gana quien llegue a 4)`+(k.juego?` · ${k.juego}`:"")+(c.en_juego?` · en juego: ${c.en_juego}`:""),ACC[t]||SUBIR,k.ico,k.parp);hecho=true}
      else if(c.estado=="pending"){add(90,nom.toUpperCase()+" PEND.","pu",`contra ${c.contra} · empieza en el próximo tick`,"Prepararse: "+(ACC[t]||SUBIR).toLowerCase());hecho=true}
      else if(terminado(c)&&edadD(s)<=VIEJO){const f=finConf(c);add(f.r=="P"?95:f.r=="E"?55:35,f.tit,f.tono,f.txt,f.r=="G"?"Ya ha terminado: no hace falta combatir ahí. Mantener la influencia alta":f.r=="P"?SUB:"Ya ha terminado: "+SUB.toLowerCase(),f.ico);hecho=true}}
    if(hecho)continue;
    if(act.includes("Retreat")||pen.includes("Retreat"))add(95,"RETIRADA","gr",`influencia ${c1(s.inf)} %, CDSN puede salir del sistema`,SUB);
    else if(s.inf>0&&s.inf<2.5)add(99,"RETIRADA INMINENTE","gr",`${c1(s.inf)} %, ${dBajo(s)} por debajo del 2,5 %: si sigue así 5–6 días, CDSN sale del sistema`,SUB,"",true);
    else if(s.inf<5)add(85,"RIESGO RETIRADA","gr",`influencia ${c1(s.inf)} %, por debajo del 5 %`,SUB);
    else if(ataque(s)?.baja&&alerta(s)[1]=="PROBABLE POWERPLAY")add(58,"PROBABLE POWERPLAY","av",alerta(s)[2],"Seguramente son pilotos de Powerplay y no un ataque al BGS. Vigilar la influencia en el próximo tick; si sigue bajando, "+SUB.toLowerCase());
    else if(ataque(s)?.baja&&alerta(s)[1]=="POSIBLE ATAQUE")add(88,"POSIBLE ATAQUE","gr",alerta(s)[2]+": puede que alguien esté trabajando contra CDSN",SUB);
    else if(ataque(s)?.baja&&alerta(s)[1]=="ACTIVIDAD INUSUAL")add(52,"ACTIVIDAD INUSUAL","av",alerta(s)[2],"Vigilar la influencia en el próximo tick");
    else if(s.ctrl&&v<7)add(80,"VENTAJA BAJA","gr",`${v<0?txtVent(v,s):`solo ${c1(v)} puntos sobre ${s.segunda}`}: puede haber conflicto por el control`,SUB);
    else if(s.prev!=null&&s.prev-s.inf>=3&&edadD(s)<=FRESCO)add(60,"BAJADA","av",`${c1(s.inf-s.prev)} puntos desde ayer`,SUB);
    else if(ataque(s)?.sube&&!opDe(s.sys))add(45,"ACTIVIDAD A FAVOR","fa",ataque(s).txt+": alguien trabaja a favor de CDSN (gente propia o ayuda externa)","Seguir así; si no es nuestra gente, averiguar quién nos ayuda");
    else if(ataque(s)&&!opDe(s.sys))add(55,"ACTIVIDAD INUSUAL","av",ataque(s).txt+": vigilar la influencia en el próximo tick","Pasar por el sistema y ver qué misiones se están haciendo; si baja la influencia, "+SUB.toLowerCase());
    else if(estMal(s).length){const[n,e]=estMal(s)[0];add(57,estTit(e),"av",`${n} está ${EST_ES[e.estado]}${e.f==FAC?" (es nuestra)":""}`,e.estado=="UnderAttack"?"Defender la estación: misiones y combate contra los atacantes":"Ayudar a repararla: misiones de reparación y entregar materiales en la estación")}
    else if(AMZ[s.sys]){const a=AMZ[s.sys][0];add(56,"EXPANSIÓN ENEMIGA","av",`${a.n} prepara una expansión desde ${a.desde} (a ${c1(a.ly)} al) y este sistema tiene hueco (${(s.todas||[]).length} facciones)`,"Mantener la influencia de CDSN alta para que la facción nueva entre lo más baja posible","🛸")}
    else if(segBaja(s)){const b=segBaja(s);add(52,"SEGURIDAD BAJADA","av",`la seguridad ha bajado de ${b.de} a ${b.a} hace ${hace(b.t)}: puede haber piratería o misiones en contra`,"Cazar recompensas y entregar los bonos en estaciones de CDSN")}
    else if(s.ctrl&&v<10)add(50,"VENTAJA AJUSTADA","av",`${c1(v)} puntos sobre ${s.segunda}`,SUB);
    else if(pen.includes("Expansion")||act.includes("Expansion"))add(40,"EXPANSIÓN","av",(pen.includes("Expansion")?"expansión pendiente":"expansión en curso")+(origenExp().length?` · lo más probable es que salga de ${origenExp()[0].sys} (el sistema más feliz)`:""),"Mantener la influencia alta mientras dura");
    else if(s.ctrl&&s.inf>=70)add(30,"CERCA DE EXPANSIÓN","fa",`${c1(s.inf)} %, la expansión salta al 75 %`,SUB);
    else if(retAjena(s).length){const r=retAjena(s)[0];add(35,"OPORTUNIDAD","fa",`${r.n} está en retirada (${c1(r.inf)} %): si sale, queda un hueco`,"Trabajar para CDSN mientras dura: su influencia se reparte entre las demás")}
  }
  // v1.36: primero la gravedad (la de la alerta del sistema, que ya sube a los bastiones), luego el nivel y luego la urgencia
  // gravedad por niveles: 4 se pierde ya · 3 grave · 2 conflicto en marcha · 1 aviso · 0 buenas noticias
  const CRIT=/DECISIVO|EN DERROTA|RETIRADA INMINENTE|^RETIRADA$|POSIBLE ATAQUE|^HUECO/,CONF=/DISPUTADO|PEND\.|DEFENSA|UN DÍA DE GANAR|IGUALADO/;
  for(const t of L)if(t.k=="gr"&&edadD(t.s)>VIEJO){t.k="av";t.parp=false;t.p=Math.min(t.p,59);t.viejo=1;t.por+=` · ${haceDias(t.s)}: hay que visitarlo`}   // v2.46
  for(const t of L){const a=alerta(t.s);
    if(a[0]==2&&t.k!="gr"&&!CONF.test(t.tag)){t.tag=a[1];t.k="gr";t.por=a[2];t.ico=a[4]||t.ico}   // la alerta del sistema (p. ej. un hueco en un bastión) manda
    t.sev=t.viejo&&t.k!="gr"?1:CRIT.test(t.tag)?4:CONF.test(t.tag)?2:t.k=="gr"?3:t.k=="fa"?0:1}
  for(const t of L){const c=cmdrDe(t.s.sys);if(c&&!String(t.por).includes("👤"))t.por+=` · 👤 ${c} · avísale`}
  return L.sort((a,b)=>(b.sev==4)-(a.sev==4)||prImp(a.s.sys)-prImp(b.s.sys)||b.sev-a.sev||b.p-a.p||a.s.inf-b.s.inf);
}
// v1.50: a quién avisar hoy (CMDRs de CDSN arquitectos de un sistema con alerta). Sale de las tareas, sin tokens.
function avisarMapa(L0){const M=new Map();
  for(const t of L0){if(t.sev<2&&t.tag!="BAJADA")continue;const c=arqDe(t.s.sys);if(!cmdrDe(t.s.sys))continue;if(!c)continue;if(!M.has(c))M.set(c,[]);M.get(c).push(t)}
  return M}
function avisarHoy(L0){const M=avisarMapa(L0);
  if(!M.size)return"";AVISO_TXT="📣 **A avisar hoy (CDSN)**\n"+[...M].map(([c,T])=>"- CMDR "+c+": "+T.slice(0,3).map(t=>t.s.sys+" — "+t.tag.toLowerCase()).join("; ")+(T.length>3?"; +"+(T.length-3)+" más":"")).join("\n");
  return`<div class="avisar"><div class="avt">📣 A AVISAR HOY</div><div class="avC">`+[...M].map(([c,T])=>`<span class="avl">${esc(c)} <span class="sub">${T.slice(0,3).map(t=>`<span data-s="${esc(t.s.sys)}" class="avs">${esc(t.s.sys)}</span> · ${t.ico?t.ico+" ":""}${esc(t.tag.toLowerCase())}`).join(", ")}${T.length>3?` · +${T.length-3} más`:""}</span></span>`).join('<span class="avSep"> — </span>')+`</div><button id="avCopia" class="favb" style="margin:6px 0 0">📋 Copiar para Discord</button></div>`}
let AVISO_TXT="";
// v1.54: cartel LLAMADA A FILAS en La Crónica (mismos CMDR que «A avisar hoy»)
function queHacer(T){const C=T.flatMap(t=>t.s.conflictos||[]).map(c=>(c.tipo||"").toLowerCase());
  if(C.includes("election"))return"misiones y comercio, sin violencia";
  if(C.some(x=>x=="war"||x=="civilwar"))return"zonas de conflicto y misiones de combate";
  return"misiones para CDSN, comercio con beneficio y datos de exploración"}
const LLAMADA=["llamada.jpg","llamada2.jpg","llamada3.jpg","llamada4.jpg","llamada5.jpg","llamada6.jpg","llamada7.jpg"];   // v1.89: 3 viñetas más   // v1.64; v1.70: cambia cada 5 min
// v1.70: rotación cada 5 min «al azar» pero igual para todos durante el tramo, y sin repetir el del tramo anterior
const SLOT=()=>Math.floor(now()/300);
function rot(n,sal,sl){if(!n)return 0;sl=sl==null?SLOT():sl;const h=k=>{let x=Math.imul((k^0x9e3779b9)+sal.length*7919,2654435761);x^=x>>>15;x=Math.imul(x,2246822507);x^=x>>>13;return(x>>>0)%n};
  let i=h(sl);if(n>1&&i==h(sl-1)){i=(i+1)%n}return i}
function llamadaFilas(){if(!D||!ON("llamada"))return"";const M=avisarMapa(tareas());if(!M.size)return"";
  const tk=(t_=>t_?Math.max(0,Math.round((t_-now())/3600)):null)(tickProx()),ed=edicion(),d=new Date();
  const f=`${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()+1286}`;
  // v2.44: el consejo que comparten varios comandantes se dice una sola vez, arriba; debajo solo los distintos
  const Q={};for(const T of M.values()){const q=queHacer(T.slice(0,3));Q[q]=(Q[q]||0)+1}
  const com=(Object.entries(Q).sort((a,b)=>b[1]-a[1]).find(([,n])=>n>1)||[""])[0],unico=com&&Object.keys(Q).length==1;
  return`<div class="cart"><div class="cH">LLAMADA A FILAS</div><div class="cS">SE CONVOCA A LOS SIGUIENTES COMANDANTES</div><img src="${LLAMADA[rot(LLAMADA.length,"llamada")]}" alt="">
<div class="cI">Sus sistemas necesitan presencia${tk!=null?` antes del próximo tick (~${tk} h)`:""}.${com?` <b>Qué hacer${unico?"":", salvo que se indique otra cosa"}:</b> ${esc(com)}.`:""}</div>`+
  [...M].map(([c,T])=>{const S=T.slice(0,3);return`<div class="cL"><b>CMDR ${esc(c)}</b> — ${S.map(t=>`<span class="s" data-s="${esc(t.s.sys)}">${esc(t.s.sys)}</span>`).join(" · ")}${T.length>3?` · +${T.length-3}`:""}<i>${esc((x=>x.charAt(0).toUpperCase()+x.slice(1))([...new Set(S.map(t=>t.tag.toLowerCase()))].join(" y ")))}${(q=>q==com?"":" · "+esc(q))(queHacer(S))}</i></div>`}).join("")+
  `<div class="cA">✦ ACUDID A VUESTROS SISTEMAS ✦</div><div class="cP">LA CRÓNICA DE SION${ed?` · AÑO ${ed[0]} · EDICIÓN ${ed[1]}`:""} · ${f}</div></div>`}
// ---------- v1.72: BASTIONES, grupos de «qué hacer hoy» y ruleta ----------
const GRUPOS=[["bas","◆ BASTIONES","#ffd228","#7a5a08"],["def","🛡 DEFENDER","#ff6a60","#a3150b"],["gan","⚔ GANAR","#ffb347","#8a4a08"],["cre","📈 CRECER","#7fe08f","#2f6a2a"],["man","👁 MANTENER LA VISTA","#66cbff","#1d3f8a"],["otr","· OTRAS","#c9b48a","#5a4630"]];
function tipoConf(s){const C=s.conflictos||[],c=C.find(c=>c.estado=="active")||C.find(c=>c.estado=="pending");return c?(c.tipo||"").toLowerCase():""}
function grupoTarea(t){const s=t.s,c=(s.conflictos||[]).find(c=>c.estado=="active");if(nivImp(s.sys))return"bas";   // v1.74: los bastiones, siempre primero
  if(c){const k=conflicto(c);return k.fase=="derrota"||k.fase=="sin_remedio"?"def":"gan"}
  if((s.conflictos||[]).some(c=>c.estado=="pending"))return"gan";
  if(t.k=="fa"||t.tag=="EXPANSIÓN")return"cre";
  return"def"}
function iconosTarea(t){const ty=tipoConf(t.s);if(ty=="war"||ty=="civilwar")return"⚔";if(t.tag=="SEGURIDAD BAJADA")return"⚔";if(/ATAQUE A LA ESTACI|BAJO ATAQUE/.test(t.tag))return"⚔📜";return"📦📜🔭"}
// v2.10: lista «Por visitar» del escucha v12.12 (D.por_visitar = [sistema, nivel, horas, cmdr, hist]), ya ordenada
function porVisitar(){return(D.por_visitar||[]).filter(x=>{const s=(D.sistemas||{})[x[0]];return s&&!s.fuera&&s.inf})}
const pvHace=h=>h==null?"nunca visto":h>=48?Math.floor(h/24)+" d":Math.round(h)+" h";
// v2.83: RUTA DE VISITAS. Junta los sistemas de «Por visitar» que están a menos de RV_SALTO al, los ordena por cercanía y los parte en tramos de RV_MAX como mucho
const RV_SALTO=40,RV_MAX=10;
const rvLargo=T=>T.reduce((a,x,i)=>i?a+lej(posDe(T[i-1]),posDe(x)):0,0);
function rvOrdena(N){   // camino abierto más corto: vecino más cercano desde varios comienzos y luego darle la vuelta a trozos mientras mejore
  if(N.length<2)return N.slice();const P=N.map(posDe),n=N.length,d=(a,b)=>lej(P[a],P[b]);let mejor=null,ml=Infinity;
  for(let k=0;k<Math.min(n,12);k++){const q=new Set(N.keys()),R=[Math.floor(k*n/Math.min(n,12))];q.delete(R[0]);
    while(q.size){const u=R[R.length-1];let m=-1;for(const j of q)if(m<0||d(u,j)<d(u,m))m=j;R.push(m);q.delete(m)}
    for(let mej=true;mej;){mej=false;for(let i=0;i<n-1;i++)for(let j=i+1;j<n;j++){
      const g=(i?d(R[i-1],R[i])-d(R[i-1],R[j]):0)+(j<n-1?d(R[j],R[j+1])-d(R[i],R[j+1]):0);
      if(g>1e-6){for(let a=i,b=j;a<b;a++,b--)[R[a],R[b]]=[R[b],R[a]];mej=true}}}
    let l=0;for(let i=1;i<n;i++)l+=d(R[i-1],R[i]);if(l<ml-1e-6){ml=l;mejor=R}}
  const c=posDe("Catun");if(c&&lej(c,P[mejor[n-1]])<lej(c,P[mejor[0]]))mejor.reverse();   // empieza por el extremo más cercano a Catun
  return mejor.map(i=>N[i])}
function rvParte(C){   // corta por los saltos más largos, en el menor número de tramos posible y sin dejar un sistema solo
  const n=C.length,k=Math.ceil(n/RV_MAX);if(k<2)return[C];const memo=new Map();
  const f=(i,q)=>{if(!q)return i==n?{v:0,L:[]}:null;const id=i+"|"+q;if(memo.has(id))return memo.get(id);let m=null;
    for(let t=2;t<=RV_MAX&&i+t<=n;t++){const r=f(i+t,q-1);if(!r)continue;const v=rvLargo(C.slice(i,i+t))+r.v;if(!m||v<m.v)m={v,L:[C.slice(i,i+t),...r.L]}}
    memo.set(id,m);return m};
  return f(0,k).L.map(rvOrdena)}
let RV_C={k:"",r:null};
function rvTramos(N){const k=N.join("|");if(RV_C.k==k)return RV_C.r;
  const q=new Set(N.filter(posDe)),T=[],solos=N.filter(n=>!posDe(n));
  while(q.size){const G=[q.values().next().value];q.delete(G[0]);
    for(let i=0;i<G.length;i++)for(const x of[...q])if(lej(posDe(G[i]),posDe(x))<=RV_SALTO){G.push(x);q.delete(x)}
    if(G.length<2)solos.push(G[0]);else T.push(...rvParte(rvOrdena(G)))}
  const o=new Map(N.map((n,i)=>[n,i])),pr=t=>Math.min(...t.map(n=>o.get(n)));   // primero, el tramo con el sistema más urgente
  T.sort((a,b)=>pr(a)-pr(b));solos.sort((a,b)=>o.get(a)-o.get(b));RV_C={k,r:{T,solos}};return RV_C.r}
// el tramo elegido se guarda en este dispositivo: {n:[sistemas],t:cuándo}. Un sistema está hecho si sus datos son posteriores
let RV_MIO=null;try{const x=JSON.parse(localStorage.getItem("cdsn_tramo"));if(x&&Array.isArray(x.n)&&x.n.length&&x.t)RV_MIO=x}catch(e){}
function rvGuarda(x){RV_MIO=x;try{x?localStorage.setItem("cdsn_tramo",JSON.stringify(x)):localStorage.removeItem("cdsn_tramo")}catch(e){}}
const rvSis=n=>(D.sistemas||{})[n],rvHecho=n=>(rvSis(n).t||0)>RV_MIO.t;
const rvCab=T=>`${T.length} sistemas · ${al(rvLargo(T))}`;
const rvCerca=n=>posDe("Catun")&&posDe(n)?`a ${al(lej(posDe("Catun"),posDe(n)))} de Catun`:"";
const rvTexto=T=>`🧭 Tramo de visitas CDSN: ${rvCab(T)}\n`+T.map((n,i)=>`${i+1}. ${n}${i?` (+${al(lej(posDe(T[i-1]),posDe(n)))})`:""}`).join("\n")+"\nSaltar a cada uno con EDMC encendido y hacer el escáner.";
const rvFila=(T,n,i,ex)=>`<li${ex&&ex.h?' class="rvH"':""}><span class="bsN" data-s="${esc(n)}">${ex&&ex.h?"✓ ":""}${esc(n)}</span>${CP(n)} <span class="sub">${i?"+"+al(lej(posDe(T[i-1]),posDe(n))):"salida"}</span>${ex&&ex.x||""}</li>`;
function rvMioHTML(){if(!RV_MIO||!D)return"";const T=RV_MIO.n.filter(n=>rvSis(n)&&posDe(n));if(!T.length)return"";
  const h=T.filter(rvHecho).length,sig=T.find(n=>!rvHecho(n));
  return`<div class="bast ${sig?"bA":"bV"} rvMio"><div>🚀 <b>Tu tramo: ${h} de ${T.length} al día</b>${sig?` · siguiente: <span class="bsN" data-s="${esc(sig)}">${esc(sig)}</span>${CP(sig)}`:" · ¡completo, gracias!"}</div>
<ol class="rvL">${T.map((n,i)=>rvFila(T,n,i,{h:rvHecho(n)})).join("")}</ol><div class="sub">Salta con EDMC encendido y haz el escáner. Se tacha cuando llegan los datos, que suben cada 15 minutos.</div>
<button class="favb rvB" data-rv="fin">${sig?"Dejar el tramo":"Cerrar"}</button></div>`}
function porVisitarHTML(){const P=porVisitar(),mio=rvMioHTML();if(!P.length)return mio;
  const I=new Map(P.map(x=>[x[0],x])),{T,solos}=rvTramos(P.map(x=>x[0])),ab=k=>R_.rvAb&&R_.rvAb.has(k)?" open":"";
  const marca=([,,h,c])=>` <span class="rvD">(${pvHace(h)})</span>${c?` <span class="sub">· CMDR ${esc(c)}</span>`:""}`;
  return mio+`<details class="bast bA" data-rva="todo"${ab("todo")}><summary>🧭 <b>Por visitar: ${P.length}</b> sistema${P.length==1?"":"s"} con más de 3 días y medio sin datos${T.length?` · ${T.length==1?"un tramo":T.length+" tramos"} por cercanía`:""} · basta con saltar y hacer el escáner con EDMC <span class="bTog">▾</span></summary><div class="bLis">`+
   T.map((t,i)=>`<details class="rvT" data-rva="${esc(t[0])}"${ab(t[0])}><summary><b>TRAMO ${i+1}</b> ${rvCab(t)} <span class="sub">· sale de ${esc(t[0])}${rvCerca(t[0])?", "+rvCerca(t[0]):""}</span></summary><ol class="rvL">${t.map((n,j)=>rvFila(t,n,j,{x:marca(I.get(n))})).join("")}</ol><button class="favb rvB" data-rv="${i}">🚀 Hacer este tramo</button> <button class="favb rvB" data-rvc="${i}">📋 Copiar tramo</button></details>`).join("")+
   (solos.length?`<details class="rvT" data-rva="solos"${ab("solos")}><summary><b>SUELTOS</b> ${solos.length} lejos de los demás</summary><ul class="rvL">${solos.map(n=>`<li><span class="bsN" data-s="${esc(n)}">${esc(n)}</span>${CP(n)} <span class="sub">${rvCerca(n)}</span>${marca(I.get(n))}</li>`).join("")}</ul></details>`:"")+
   `<details class="rvT" data-rva="urg"${ab("urg")}><summary><b>POR URGENCIA</b> los ${P.length}, en el orden del escucha</summary><ul class="rvL">${P.map(x=>`<li><span class="bsN" data-s="${esc(x[0])}">${esc(x[0])}</span>${CP(x[0])}${marca(x)}</li>`).join("")}</ul></details></div></details>`}
// los desplegables abiertos siguen abiertos cuando la hoja se repinta
document.addEventListener("toggle",e=>{const k=e.target.dataset&&e.target.dataset.rva;if(!k||!e.target.isConnected)return;R_.rvAb=R_.rvAb||new Set();e.target.open?R_.rvAb.add(k):R_.rvAb.delete(k)},true);
function rvClic(b){if(b.dataset.rv=="fin"){rvGuarda(null);pintaHoy();return}
  const t=rvTramos(porVisitar().map(x=>x[0])).T[+(b.dataset.rv??b.dataset.rvc)];if(!t)return;
  if(b.dataset.rvc!=null){Promise.resolve(copia(rvTexto(t))).then(()=>tostada("Tramo copiado")).catch(()=>tostada("No se pudo copiar"));return}
  rvGuarda({n:t,t:Math.floor(now())});R_.rvAb&&R_.rvAb.delete("todo");pintaHoy();const m=document.querySelector("#vHoy .rvMio");if(m)m.scrollIntoView({block:"center"})}
function mantener(excl){if(D&&D.por_visitar){const S=D.sistemas||{};return porVisitar().map(x=>S[x[0]]).filter(s=>!excl.has(s.sys)&&(nivImp(s.sys)||s.ctrl)).slice(0,5)}   // v2.10: orden del escucha
  return mantenerViejo(excl)}
function mantenerViejo(excl){return Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&!excl.has(s.sys)&&(nivImp(s.sys)||s.ctrl)&&now()-(s.t||0)>84*3600)   // v1.82: 84 h (3 días y medio)
  .sort((a,b)=>prImp(a.sys)-prImp(b.sys)||(a.t||0)-(b.t||0)).slice(0,5)}
function bastLinea(ahora){if(!D)return"";const BT=ahora?"◆ Bastiones ahora":"◆ Bastiones";const B=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&nivImp(s.sys)).map(s=>({s,n:nivImp(s.sys),a:alerta(s)}));if(!B.length)return"";
  const n1=B.filter(x=>x.n==1).length,n2=B.filter(x=>x.n==2).length,mal=B.filter(x=>x.a[0]>0),cnt=`los ${n1} de nivel 1${n2?` y ${n2==1?"el":"los "+n2} de nivel 2`:""}`;
  const gr=mal.filter(x=>x.a[0]==2),av=mal.filter(x=>x.a[0]==1);
  const head=!mal.length?`${BT}: <b>sin novedad</b> en ${cnt}`:`${BT}: `+[gr.length?`<b>${gr.length} con alerta grave</b> (${gr.slice(0,3).map(x=>esc(x.s.sys)).join(", ")}${gr.length>3?"…":""})`:"",av.length?`${gr.length?"":"<b>"}${av.length} con aviso${gr.length?"":"</b>"}`:""].filter(Boolean).join(" · ")+` · el resto sin novedad`;
  const obs=B.filter(x=>now()-(x.s.t||0)>84*3600);   // v1.82: bastiones sin datos desde hace más de 3 días y medio
  const fila=n=>B.filter(x=>x.n==n).sort((a,b)=>a.s.sys.localeCompare(b.s.sys)).map(x=>{const ob=now()-(x.s.t||0)>84*3600;return`<span class="bsN${ob?" bsOb":""}" data-s="${esc(x.s.sys)}"${ob?` title="Sin datos desde hace ${Math.floor((now()-(x.s.t||0))/86400)} días"`:""}>${x.a[0]==2?"🔴":x.a[0]==1?"🟠":"🟢"} ${esc(x.s.sys)}${ob?` <span style="color:#c08aff">(${Math.floor((now()-(x.s.t||0))/86400)} d)</span>`:""}</span>`}).join(" ");
  return`<details class="bast ${mal.some(x=>x.a[0]==2)?"bR":mal.length?"bA":"bV"}"><summary>${head}${obs.length?` · <span style="color:#c08aff">${obs.length} sin datos desde hace más de 3 días y medio (${obs.map(x=>esc(x.s.sys)).join(", ")})</span>`:""} <span class="bTog">▾</span></summary><div class="bLis"><div><b>NIVEL 1</b> ${fila(1)}</div>${n2?`<div><b>NIVEL 2</b> ${fila(2)}</div>`:""}</div></details>`}
const RUL=[["⚔","COMBATE","#c0392b"],["📦","COMERCIO","#2e7ab8"],["🔭","EXPLORACIÓN","#2f9a56"],["📜","MISIONES","#b8901f"],["🎲","SORPRÉNDEME","#7a4ab8"]];
const RUL_ACC={"⚔":"zonas de conflicto y misiones de combate a favor de CDSN","📦":"comercia con beneficio y vende en estaciones de CDSN","🔭":"vende datos de exploración en estaciones de CDSN","📜":"haz misiones para CDSN en sus estaciones"};
let RUL_ANG=0,RUL_RES="";
function ruletaHTML(){return`<div class="rul"><div class="rT">🎡 ¿QUÉ TE APETECE HACER HOY?</div><div class="rw"><div class="wheel" id="rWh"><div class="ptr"></div><div class="disc" id="rDisc" style="transform:rotate(${RUL_ANG}deg)">${RUL.map((r,i)=>`<span style="transform:rotate(${i*72+36}deg) translate(-11px,-56px)">${r[0]}</span>`).join("")}</div><div class="hub"></div></div>
<div class="rR"><div id="rRes">${RUL_RES||'<span class="sub">Toca la ruleta y te propongo algo para hoy.</span>'}</div><button class="rBtn" id="rGo">🎡 ${RUL_RES?"Girar otra vez":"Girar"}</button></div></div></div>`}
function resRul([ic,nom,col]){const L=tareas().filter(t=>!(t.tag=="EXPANSIÓN ENEMIGA"&&t.sev<3&&!nivImp(t.s.sys)));
  const C=ic=="🎲"?L.slice(0,8):ic=="⚔"?L.filter(t=>iconosTarea(t).includes("⚔")):L.filter(t=>iconosTarea(t).includes("📦"));
  const k=`<div class="rK" style="color:${col}">${ic} ${nom}</div>`;
  if(ic=="📦"){try{const R=rutas().R.slice(0,5);if(R.length)return k+rutaLinea(R[Math.floor(Math.random()*R.length)])+`<div class="acc">➜ Compra, lleva y vende allí: sube a CDSN</div>`}catch(x){}}   // v1.84
  if(!C.length)return k+`<div>Hoy ${ic=="⚔"?"el combate":"esto"} no mueve nada importante en nuestros sistemas. Prueba otra vez.</div>`;
  const t=C[Math.floor(Math.random()*Math.min(3,C.length))];
  return k+`<b class="rS" data-s="${esc(t.s.sys)}">${esc(t.s.sys)}</b> · ${esc(t.tag.toLowerCase())}<div class="sub">${esc(String(t.por).split(" · ")[0])}</div><div class="acc">➜ ${esc(ic=="🎲"?t.acc:RUL_ACC[ic])}</div>`}
function gira(){const b=document.getElementById("rGo"),d=document.getElementById("rDisc");if(!d||b.disabled)return;
  const i=Math.floor(Math.random()*RUL.length),c=i*72+36;RUL_ANG=RUL_ANG-(RUL_ANG%360)+360*5+((360-c)%360);
  d.style.transition="transform 2.6s cubic-bezier(.17,.67,.2,1)";d.style.transform=`rotate(${RUL_ANG}deg)`;b.disabled=true;
  setTimeout(()=>{RUL_RES=resRul(RUL[i]);const r=document.getElementById("rRes");if(r)r.innerHTML=RUL_RES;const g=document.getElementById("rGo");if(g){g.disabled=false;g.textContent="🎡 Girar otra vez"}},2700)}
// v1.93: iconos detrás del sistema; si el texto propone algo concreto, ese icono resaltado y los demás atenuados
function icoRec(ic,txt){if(!ic)return"";const t=String(txt||"").toLowerCase();
  const rec=/comerci|compra|vende|ruta|minar|miner|lepidol|monac|musgrav|painit|platino/.test(t)?"📦":/explorac|cartograf/.test(t)&&!/misiones/.test(t)?"🔭":/misiones/.test(t)&&!/comerci/.test(t)?"📜":/combate|zonas de conflicto/.test(t)?"⚔":"";
  const L=[...ic.matchAll(/📦|📜|🔭|⚔|🚀/gu)].map(m=>m[0]);if(!rec||!L.includes(rec)||L.length<2)return`<span class="qic2">${ic}</span>`;
  return`<span class="qic2">${L.map(x=>x==rec?`<b class="icR">${x}</b>`:`<span class="icA">${x}</span>`).join("")}</span>`}
function hacerHTML(p,d){const T=D?tareas():[],por={};for(const t of T)if(!por[t.s.sys])por[t.s.sys]=t;
  const G={bas:[],def:[],gan:[],cre:[],man:[],otr:[]};
  for(const x of p.hacer||[]){const m=String(x).match(/\[\[(.+?)\]\]/),sys=m?m[1]:"",t=por[sys],s=D&&(D.sistemas||{})[sys];let g="otr",ic="";
    if(t){g=grupoTarea(t);ic=iconosTarea(t)}else if(s&&nivImp(sys)){g="bas";ic=now()-(s.t||0)>3*86400?"🚀":"📦📜🔭"}else if(s&&now()-(s.t||0)>3*86400){g="man";ic="🚀"}else if(s){const ty=tipoConf(s);ic=ty=="war"||ty=="civilwar"?"⚔":"📦📜🔭";g=ty?"gan":"otr"}
    G[g].push([x,ic])}
  let n=0,h=bastLinea(true)+`<div style="margin-top:8px"><b style="color:#4cd964">QUÉ HACER HOY</b>`;
  for(const[k,tit,,c2]of GRUPOS){if(!G[k].length)continue;h+=`<div class="qgr" style="color:${c2}">${tit}</div><ol class="qol" start="${n+1}">`+G[k].map(([x,ic])=>{const i=String(x).indexOf("]]");return`<li class="porE" style="font-size:14px;margin:3px 0">${i>0?marcaSis(String(x).slice(0,i+2),d)+icoRec(ic,x)+marcaSis(String(x).slice(i+2),d):icoRec(ic,x)+marcaSis(x,d)}</li>`}).join("")+"</ol>";n+=G[k].length}
  return h+"</div>"}
function pintaHoy(){
  if(!D)return;const L0=tareas();
  // v1.36: las expansiones leves van juntas en una linea al final (no saturan); v2.74: menos las de bastiones y CMDRs de CDSN
  const EE=L0.filter(t=>/^EXPANSIÓN( ENEMIGA)?$/.test(t.tag)&&t.sev<3&&delResto(t.s.sys)),L=R_.hoyEE?L0:L0.filter(t=>!EE.includes(t));
  // v1.72: arriba avisos, bastiones y ruleta; luego las tareas por objetivo
  const G={bas:[],def:[],gan:[],cre:[],man:[],otr:[]};for(const t of L)G[grupoTarea(t)].push(t);
  for(const s of mantener(new Set(L0.map(t=>t.s.sys))))G[nivImp(s.sys)?"bas":"man"].push({s,tag:"DATO OBSOLETO",k:"pu",por:`dato de hace ${Math.floor((now()-(s.t||0))/86400)} días · basta con saltar al sistema y hacer el escáner de exploración con EDMC (no hace falta atracar)`,acc:"Saltar al sistema con EDMC encendido y hacer el escáner",ico:"",man:1});
  const tar=t=>`<div class="hoy" data-s="${esc(t.s.sys)}"><span class="hic">${t.man?"🚀":iconosTarea(t)}</span><b style="color:${t.s.ctrl?"#fff":"#ff8c00"}">${FAV.has(t.s.sys)?"⭐ ":""}${esc(t.s.sys)}</b>${CP(t.s.sys)} <span class="tag k-${t.k}${t.parp?" parp":""}">${t.ico?t.ico+" ":""}${esc(t.tag)}</span>
   <div class="sub">${esc(t.por)}${!t.man&&mover(t.s)?" · "+mover(t.s):""}</div><div class="acc">➜ ${esc(t.acc)}</div></div>`;
  let mas=false;const grp=GRUPOS.map(([k,tit,c1])=>{if(!G[k].length)return"";const V=R_.hoyTodo?G[k]:G[k].slice(0,5);if(V.length<G[k].length)mas=true;
    return`<div class="hgr" style="color:${c1}">${tit} <span class="sub">(${G[k].length})</span></div>`+V.map(tar).join("")}).join("");
  document.getElementById("vHoy").innerHTML=flashHTML()+parteFranja()+`${(h=>h.lab?`<div class="hudHoy">${h.lab}</div>${h.panel}`:"")(desdeParte("hud"))}<div class="dpHoy"><div class="dpIzq">${servBanda()+avisarHoy(L0)+bastLinea()+porVisitarHTML()+ruletaHTML()}</div></div>`+(L.length||G.man.length?grp:"<p>Todo tranquilo: ningún sistema necesita ayuda ahora mismo.</p>")+
   (EE.length?`<button id="hoyEE" class="favb" style="margin:0 0 8px">${R_.hoyEE?"Ocultar":"🛸 Ver"} ${EE.length} sistema${EE.length==1?"":"s"} más: ${(e=>[e?`${e} con expansión enemiga cerca`:"",EE.length>e?`${EE.length-e} con expansión nuestra`:""].filter(Boolean).join(" · "))(EE.filter(t=>t.tag=="EXPANSIÓN ENEMIGA").length)}</button>`:"")+(mas&&!R_.hoyTodo?`<button id="hoyTodo" class="favb" style="margin:0">Ver todas las tareas</button>`:"")+rutasHTML()+alrededor();
}
document.getElementById("vHoy").onclick=e=>{const rv=e.target.closest(".rvB");if(rv){rvClic(rv);return}if(e.target.id=="avCopia"){Promise.resolve(copia(AVISO_TXT)).then(()=>{e.target.textContent="✓ Copiado";setTimeout(()=>e.target.textContent="📋 Copiar para Discord",2000)}).catch(()=>{});return}const av=e.target.closest(".avs");if(av){abreFicha(av.dataset.s);return}if(e.target.id=="hoyTodo"){R_.hoyTodo=true;pintaHoy();return}if(e.target.id=="hoyEE"){R_.hoyEE=!R_.hoyEE;pintaHoy();return}if(e.target.id=="hoyAlr"){R_.hoyAlr=true;pintaHoy();return}if(e.target.id=="rutTodo"){R_.rutTodo=true;pintaHoy();return}if(e.target.id=="hotTodo"){R_.hotTodo=true;pintaHoy();const n=document.querySelector("#vHoy details.rutas");if(n)n.open=true;return}const hm=e.target.closest("[data-hm]");if(hm){HOT_M=hm.dataset.hm;pintaHoy();const n=document.querySelector("#vHoy details.rutas");if(n)n.open=true;return}if(e.target.id=="anTodo"){R_.anTodo=true;pintaHoy();const n=document.querySelector("#vHoy details.rutas");if(n)n.open=true;return}const rt=e.target.closest("[data-rt]");if(rt){RUT_TAB=rt.dataset.rt;const dd=document.querySelector("#vHoy details.rutas");const op=dd&&dd.open;pintaHoy();const n=document.querySelector("#vHoy details.rutas");if(n&&op)n.open=true;return}if(e.target.closest(".pfr")){vista("cro");return}if(e.target.id=="rGo"||e.target.closest("#rWh")){gira();return}const bn=e.target.closest(".bsN,.rS");if(bn){abreFicha(bn.dataset.s);return}const d=e.target.closest(".hoy");if(d)abreFicha(d.dataset.s)};
// expansiones y retiradas de otras facciones (escucha v11: D.vecinos)
function alrededor(){
  const V=Object.entries(D.vecinos||{});
  // v1.76: solo importan las expansiones que alcanzan algún sistema nuestro; agrupadas por ese sistema (el juego no dice a cuál irá: «pueden llegar»)
  const VIEJO=now()-7*86400,G=new Map();let fuera=0,tot=0;
  for(const[n,v]of V){if(v.t&&v.t<VIEJO)continue;for(const e of v.exp||[]){tot++;if(!(e.obj||[]).length){fuera++;continue}
    for(const[o,l]of e.obj){if(!G.has(o))G.set(o,new Map());const m=G.get(o),p=m.get(e.n);if(!p||l<p.l)m.set(e.n,{f:e.n,desde:n,l,est:e.est,inf:e.inf})}}}
  const GS=[...G].map(([o,m])=>({o,L:[...m.values()].sort((a,b)=>(b.est=="pend")-(a.est=="pend")||a.l-b.l),niv:nivImp(o)||9})).map(x=>({...x,np:x.L.filter(f=>f.est=="pend").length}))
    .sort((a,b)=>a.niv-b.niv||b.np-a.np||b.L.length-a.L.length||a.o.localeCompare(b.o));
  const GV=R_.hoyAlr?GS:GS.slice(0,10);
  const re=V.filter(([n,v])=>!(v.t&&v.t<VIEJO)).flatMap(([n,v])=>(v.ret||[]).filter(e=>(e.inf||0)<2.5).map(e=>({n,v,e}))).sort((a,b)=>(b.v.propio-a.v.propio)||a.v.ly-b.v.ly);
  const reV=R_.hoyAlr?re:re.slice(0,30);
  let h="";if(D.vecinos){h=`<h3 style="margin-top:16px">Alrededor: sistemas nuestros al alcance de expansiones (${GS.length})</h3>`;
  h+=GV.length?GV.map(x=>`<details class="hoy exG"><summary><b>🛸 ${x.niv<9?(x.niv==1?"◆ ":"◇ "):""}<span class="avs" data-s="${esc(x.o)}">${esc(x.o)}</span></b> <span class="sub">— ${x.L.length} facci${x.L.length==1?"ón":"ones"} en expansión pueden llegar${x.np?` · <span style="color:#ff9a2e">${x.np} a punto de empezar</span>`:""}</span></summary>
    <div class="sub">${x.L.map(f=>`<div${f.est=="pend"?' style="color:#ff9a2e"':""}>${esc(f.f)} · desde ${esc(f.desde)} a ${c1(f.l)} al · ${c1(f.inf)} %${f.est=="pend"?" · pendiente":""}</div>`).join("")}</div></details>`).join(""):`<p class="sub">Ninguna expansión alcanza nuestros sistemas.</p>`;
  if(GS.length>GV.length)h+=`<button id="hoyAlr" class="favb" style="margin:0 0 8px">Ver los ${GS.length} sistemas</button>`;
  h+=`<div class="sub" style="margin-bottom:12px">El juego no dice a qué sistema irá cada expansión: solo cuáles pueden llegar. No se muestran ${fuera} expansiones que no alcanzan ninguno nuestro ni los datos de más de 7 días.</div>`;}
  const OB=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).map(s=>({s,o:obras(s)})).filter(x=>x.o.length).sort((a,b)=>b.o.length-a.o.length||a.s.sys.localeCompare(b.s.sys));
  if(OB.length)h+=`<h3>Obras en nuestros sistemas (${OB.reduce((a,x)=>a+x.o.length,0)} en ${OB.length})</h3>`+OB.map(x=>`<div class="hoy" data-s="${esc(x.s.sys)}"><b style="color:${x.s.ctrl?"#fff":"#ff8c00"}">🏗️ ${esc(x.s.sys)}</b>${CP(x.s.sys)} <span class="sub">${x.o.length} obra${x.o.length>1?"s":""}</span>
    <div class="sub">${x.o.map(o=>esc(o.n)+(o.pl?" (planetaria)":" (orbital)")).join(" · ")}</div></div>`).join("")+`<div class="sub" style="margin-bottom:12px">Salen cuando alguien atraca en la obra. El arquitecto y el avance no llegan por EDDN: se ven en Inara (enlace en la ficha).</div>`;
  if(re.length)h+=`<h3>Retiradas de otras facciones (${re.length})</h3><div class="sub" style="margin-bottom:12px">`+reV.map(o=>`${esc(o.e.n)} en ${esc(o.n)}${o.v.propio?" <span class=up>(nuestro: hueco si sale)</span>":` (${c1(o.v.ly)} al)`}`).join(" · ")+"</div>";
  return h}
function abreFicha(n){const s=(D.sistemas||{})[n];if(!s)return;const a=alerta(s);fichaEntera(R_.S.find(o=>o.s.sys==n)||{s,niv:a[0],al:a})}
// ---------- pestaña Evolucion ----------
// v2.82: histórico común, un apunte por día (tools/evolucion.py de cdsn-datos -> evolucion.json). Antes lo apuntaba cada móvil.
let EVO={};   // "2026-12-31" -> {n: sistemas, c: controlados, a: alertas}
try{localStorage.removeItem("cdsn_hist")}catch(e){}   // el de cada móvil ya no se usa
function lineas(series,titulo,unidad){   // series: [{n,color,p:[[t,v]...]}]
  const P=series.flatMap(x=>x.p);if(P.length<2)return`<h3>${titulo}</h3><p class="sub">Aún no hay bastantes días guardados.</p>`;
  const W=360,H=170,t0=Math.min(...P.map(p=>p[0])),t1=Math.max(...P.map(p=>p[0]),t0+86400);
  let mn=Math.min(...P.map(p=>p[1])),mx=Math.max(...P.map(p=>p[1]));const m=(mx-mn)*.15||1;mn=Math.max(0,mn-m);mx+=m;
  const X=t=>34+(t-t0)/(t1-t0)*(W-44),Y=v=>10+(1-(v-mn)/(mx-mn))*(H-34),f=t=>new Date(t*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"});
  const fm=v=>unidad=="%"?c1(v):Math.round(v);
  return`<h3>${titulo}</h3><div class="evo"><svg viewBox="0 0 ${W} ${H}">`+
   [0,.5,1].map(k=>{const v=mn+(mx-mn)*k;return`<line x1="34" x2="${W-6}" y1="${Y(v)}" y2="${Y(v)}" stroke="#2a1a06"/><text x="2" y="${Y(v)+4}" fill="#b06a10" font-size="10">${fm(v)}</text>`}).join("")+
   series.map(x=>`<polyline points="${x.p.map(p=>X(p[0])+","+Y(p[1])).join(" ")}" fill="none" stroke="${x.color}" stroke-width="2.2"/>`+x.p.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="2.5" fill="${x.color}"/>`).join("")).join("")+
   `<text x="34" y="${H-6}" fill="#b06a10" font-size="10">${f(t0)}</text><text x="${W-6}" y="${H-6}" fill="#b06a10" font-size="10" text-anchor="end">${f(t1)}</text></svg></div>
   <div class="sub" style="margin:4px 0 14px">${series.map(x=>`<span style="color:${x.color}">━</span> ${x.n}`).join(" &nbsp; ")}</div>`;
}
function pintaEvo(){
  if(!D)return;const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null);
  // influencia media por dia sacada del historico de cada sistema (hinf)
  const dia=t=>Math.floor(t/86400)*86400,dias=new Set();
  for(const s of S)for(const[t]of s.hinf||[])dias.add(dia(t));
  const D_=[...dias].sort((a,b)=>a-b).slice(-21);
  const media=sub=>D_.map(d=>{let v=[];const minimo=Math.max(3,sub.length/2);for(const s of sub){const h=(s.hinf||[]).filter(p=>p[0]<d+86400);if(h.length)v.push(h[h.length-1][1])}return[d+43200,v.length>=minimo?v.reduce((a,b)=>a+b,0)/v.length:null]}).filter(p=>p[1]!=null);
  const hk=Object.keys(EVO).sort().slice(-120),tt=k=>Date.parse(k+"T12:00:00Z")/1000,serie=c=>hk.filter(k=>EVO[k][c]!=null).map(k=>[tt(k),EVO[k][c]]);
  document.getElementById("vEvo").innerHTML=
    lineas([{n:"todos los sistemas",color:"#ff8c00",p:media(S)},{n:"controlados",color:"#5adc78",p:media(S.filter(s=>s.ctrl))}],"Influencia media de CDSN","%")+
    lineas([{n:"sistemas",color:"#ff8c00",p:serie("n")},{n:"controlados",color:"#5adc78",p:serie("c")},{n:"alertas",color:"#ff4632",p:serie("a")}],"Sistemas, controlados y alertas","n")+
    `<p class="sub">La influencia sale del histórico de cada sistema. El número de sistemas, controlados y alertas se apunta una vez al día y es el mismo para todos (últimos 120 días).</p>`;
}
// --- app instalable (PWA) ---
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
let aviso=null;const bi=document.getElementById("instalar");
addEventListener("beforeinstallprompt",e=>{e.preventDefault();aviso=e;bi.style.display="inline-block"});
bi.onclick=async()=>{if(!aviso)return;aviso.prompt();await aviso.userChoice;aviso=null;bi.style.display="none"};
addEventListener("appinstalled",()=>{bi.style.display="none"});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-CARGA_T>60e3)carga()});   // v2.09: no repite si acaba de cargar (menos de 1 min)   // al volver a la app, datos nuevos
// ---------- pestaña Powerplay ----------
const PPE={Exploited:"Explotado",Fortified:"Fortificado",Stronghold:"Bastión",Unoccupied:"Sin ocupar"};
const PPC={"Jerome Archer":"#d0402a","Li Yong-Rui":"#3fb6e0","Edmund Mahon":"#5adc78","Aisling Duval":"#5aaaff","Zemina Torval":"#3a7bd5",
 "Pranav Antal":"#ffd228","Felicia Winters":"#ff9b3d","Archon Delaine":"#c0392b","Yuri Grom":"#e67e22","Denton Patreus":"#9fb0c8",
 "A. Lavigny-Duval":"#a070e0","Nakato Kaine":"#c6e05a"};
const ppCol=n=>PPC[n]||"#c9a36a";
const ppNom=n=>`<span style="color:${ppCol(n)};font-weight:600">${esc(n)}</span>`;
let PPF="";   // filtro por potencia
function ppBarra(v){if(v==null)return'<span class="sub">—</span>';const w=Math.max(0,Math.min(100,v*100));
  return`<div class="bar" style="width:90px;display:inline-block;vertical-align:middle"><i style="width:${w}%;background:${v>=1?"#5adc78":"#ff8c00"}"></i></div> <span class="num sub">${pct(v)}</span>`}
function pintaPP(){
  if(!D)return;const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null);
  const con=S.filter(s=>(s.pp||{}).pot),sin=S.filter(s=>!(s.pp||{}).pot);
  const P={};for(const s of con){const p=s.pp,o=P[p.pot]??={n:p.pot,t:0,c:0,e:{},ref:0,soc:0};o.t++;if(s.ctrl)o.c++;o.e[p.est]=(o.e[p.est]||0)+1;o.ref+=p.ref||0;o.soc+=p.soc||0}
  const PL=Object.values(P).sort((a,b)=>b.t-a.t);
  let h=`<div class="sub" style="margin-bottom:8px">${con.length} de nuestros ${S.length} sistemas tienen potencia · ${sin.length} sin ocupar. Toca una potencia para filtrar.</div><div class="ppc">`+
   PL.map(o=>`<div class="ppk${PPF==o.n?" on":""}" data-p="${esc(o.n)}" style="border-left:4px solid ${ppCol(o.n)}"><b style="color:${ppCol(o.n)}">${esc(o.n)}</b>
    <div><b style="font-size:20px">${o.t}</b> <span class="sub">sistemas (${o.c} controlados)</span></div>
    <div class="sub">${["Stronghold","Fortified","Exploited"].filter(k=>o.e[k]).map(k=>`${PPE[k]} ${o.e[k]}`).join(" · ")}</div>
    <div class="sub">refuerzo <span class="up">${o.ref.toLocaleString("es-ES")}</span> · socav. <span class="dn">${o.soc.toLocaleString("es-ES")}</span></div></div>`).join("")+`</div>`;
  const F=con.filter(s=>!PPF||s.pp.pot==PPF);
  // atencion: socavados y listos para subir
  const peligro=F.filter(s=>(s.pp.soc||0)>(s.pp.ref||0)&&(s.pp.soc||0)>=50).sort((a,b)=>(b.pp.soc-(b.pp.ref||0))-(a.pp.soc-(a.pp.ref||0)));
  const sube=F.filter(s=>(s.pp.prog||0)>=1);
  const fila=(s,extra)=>`<div class="hoy" data-s="${esc(s.sys)}"><b style="color:${s.ctrl?"#fff":"#ff8c00"}">${FAV.has(s.sys)?"⭐ ":""}${esc(s.sys)}</b>${CP(s.sys)} ${ppNom(s.pp.pot)} <span class="sub">${esc(PPE[s.pp.est]||s.pp.est||"")}</span><div class="sub">${extra}</div></div>`;
  if(peligro.length)h+=`<h3>Más socavados que reforzados (${peligro.length})</h3>`+peligro.slice(0,10).map(s=>fila(s,`socavamiento <span class="dn">${s.pp.soc}</span> · refuerzo <span class="up">${s.pp.ref||0}</span> · progreso ${pct(s.pp.prog)}`)).join("");
  if(sube.length)h+=`<h3>Listos para subir de nivel (${sube.length})</h3>`+sube.map(s=>fila(s,`progreso <span class="up">${pct(s.pp.prog)}</span> · refuerzo ${s.pp.ref||0} · socav. ${s.pp.soc||0}`)).join("");
  // tabla de nuestros sistemas
  const O={Stronghold:3,Fortified:2,Exploited:1};
  F.sort((a,b)=>(FAV.has(b.sys)-FAV.has(a.sys))||a.pp.pot.localeCompare(b.pp.pot)||(O[b.pp.est]||0)-(O[a.pp.est]||0)||(b.pp.prog||0)-(a.pp.prog||0));
  h+=`<h3>Nuestros sistemas con potencia${PPF?" · "+esc(PPF)+` <a href="#" id="ppTodas" style="color:#ff8c00">(ver todas)</a>`:""}</h3><div class="tw" style="padding:0 0 12px"><table style="min-width:640px"><tr><th>Sistema</th><th>Potencia</th><th>Estado</th><th>Progreso</th><th class=num>Refuerzo</th><th class=num>Socav.</th><th>Presentes</th></tr>`+
   F.map(s=>`<tr class="s" data-s="${esc(s.sys)}"><td class="${s.ctrl?"ctrl":""}">${FAV.has(s.sys)?"⭐ ":""}${esc(s.sys)}${CP(s.sys)}</td><td>${ppNom(s.pp.pot)}</td><td>${esc(PPE[s.pp.est]||s.pp.est||"—")}</td><td style="white-space:nowrap">${ppBarra(s.pp.prog)}</td>
    <td class="num up">${s.pp.ref??"—"}</td><td class="num ${(s.pp.soc||0)>(s.pp.ref||0)?"dn":"sub"}">${s.pp.soc??"—"}</td><td class="sub">${esc((s.pp.pots||[]).filter(x=>x!=s.pp.pot).join(", "))}</td></tr>`).join("")+`</table></div>`;
  // sin ocupar: quien esta presente
  if(!PPF&&sin.length){const Q={};for(const s of sin)for(const p of(s.pp||{}).pots||[])Q[p]=(Q[p]||0)+1;
    h+=`<h3>Sin ocupar (${sin.length})</h3><div class="sub" style="margin-bottom:12px">Potencias presentes que podrían adquirirlos: ${Object.entries(Q).sort((a,b)=>b[1]-a[1]).map(([p,n])=>ppNom(p)+" "+n).join(" · ")||"ninguna"}</div>`}
  h+=zona();
  document.getElementById("vPP").innerHTML=h;
}
document.getElementById("vPP").onclick=e=>{
  if(e.target.id=="ppTodas"){e.preventDefault();PPF="";pintaPP();return}
  const k=e.target.closest(".ppk");if(k){PPF=PPF==k.dataset.p?"":k.dataset.p;pintaPP();return}
  const d=e.target.closest("[data-s]");if(d)abreFicha(d.dataset.s)};
// ---------- pestaña Visitas: sistemas ordenados por comandantes ----------
let VP=1;   // dias del periodo: 1 hoy, -1 ayer, 7, 30
const VPS=[[1,"Hoy"],[-1,"Ayer"],[5,"5 días"],[30,"30 días"],[60,"60 días"]];
function diasAtras(n){const d=new Date();d.setUTCDate(d.getUTCDate()-n);return d.toISOString().slice(0,10)}
function pintaVis(){
  if(!D)return;
  const dias=VP==-1?[diasAtras(1)]:[...Array(VP).keys()].map(diasAtras),ult5=[...Array(5).keys()].map(diasAtras).reverse();
  const L=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).map(s=>{const t=s.trafico||{};const t1=alerta(s)[1];return{s,at:t1=="POSIBLE ATAQUE"?3:t1=="ACTIVIDAD INUSUAL"||t1=="PROBABLE POWERPLAY"?2:t1=="ACTIVIDAD A FAVOR"?1:0,n:dias.reduce((a,d)=>a+(t[d]||0),0),serie:ult5.map(d=>t[d]||0)}});
  const tot=L.reduce((a,o)=>a+o.n,0),con=L.filter(o=>o.n>0||o.at).sort((a,b)=>b.at-a.at||b.n-a.n||b.s.inf-a.s.inf),mx=con.length?con[0].n:1;
  const sp=v=>{const m=Math.max(1,...v);return`<span class="spk">${v.map(x=>`<i style="height:${x?Math.max(2,Math.round(x/m*18)):1}px;${x?"":"background:#3a2a12"}"></i>`).join("")}</span>`};
  document.getElementById("vVis").innerHTML=`<div class="vper">${VPS.map(([d,n])=>`<button data-d="${d}" class="${d==VP?"on":""}">${n}</button>`).join("")}</div>
   <div class="sub" style="margin:6px 0 10px">${tot} visitas en ${con.length} sistemas · ${L.length-con.length} sin visitas. Cuenta pilotos distintos por día que envían datos a EDDN (con EDMC u otras herramientas), así que los reales son más.</div>`+
   (con.length?`<div class="tw" style="padding:0 0 12px"><table style="min-width:0"><tr><th>#</th><th>Sistema</th><th>Visitas</th><th>5 días</th></tr>`+
   con.map((o,i)=>{const s=o.s,a=alerta(s);return`<tr class="s ${FILA(a)}" data-s="${esc(s.sys)}"><td class="sub num">${i+1}</td><td><span class="${s.ctrl?"ctrl":""}">${FAV.has(s.sys)?"⭐ ":""}${esc(s.sys)}</span>${CP(s.sys)}${a[0]?" "+TAG(a):""}<div class="sub">infl. ${c1(s.inf)} %</div></td>
    <td style="white-space:nowrap"><div class="bar" style="width:min(18vw,160px);display:inline-block;vertical-align:middle"><i style="width:${o.n/mx*100}%;background:#5aaaff"></i></div> <b class="az">${o.n}</b></td><td>${sp(o.serie)}</td></tr>`}).join("")+"</table></div>":"<p>Nadie ha pasado por nuestros sistemas en este periodo (o el escucha aún no lo ha visto).</p>")+histAtaques();
}
// historial de posibles ataques (lo guarda el escucha v9 en faccion.json: ataques.act y ataques.hist)
function histAtaques(){
  const A=D.ataques||{},act=Object.entries(A.act||{}),H=A.hist||[];
  const f=t=>new Date(t*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"})+" "+hora(t);   // dd/mm hh:mm
  let h=`<h3 style="margin-top:16px">Historial de posibles ataques</h3>`;
  if(!A.act&&!A.hist)return h+`<p class="sub">Aún no hay historial: lo empieza a guardar el escucha v9.</p>`;
  if(!act.length&&!H.length)return h+`<p class="sub">Ningún posible ataque registrado.</p>`;
  h+=`<div class="tw" style="padding:0 0 12px"><table style="min-width:0"><tr><th>Sistema</th><th>Desde</th><th class=num>Pilotos</th><th class=num>Influencia</th></tr>`;
  for(const[n,a]of act)h+=`<tr class="s g2" data-s="${esc(n)}"><td>${esc(n)}${CP(n)}</td><td class=sub>${f(a.ini)}</td><td class="num az">${a.v} <span class=sub>(media ${c1(a.m)})</span></td><td class=num>${c1(a.antes)} → ${c1(a.inf)}<br><span class="tag t2">EN CURSO</span></td></tr>`;
  for(const a of H)h+=`<tr class="s g${a.res=="recuperada"?0:1}" data-s="${esc(a.sys)}"><td>${esc(a.sys)}</td><td class=sub>${f(a.ini)}<br>a ${f(a.fin)}</td><td class="num az">${a.v} <span class=sub>(media ${c1(a.m)})</span></td><td class=num>${c1(a.antes)} → ${c1(a.inf)}<br><span class="${a.res=="recuperada"?"up":"dn"}">${a.res=="recuperada"?"recuperada":"perdida"} (${a.dif>0?"+":""}${c1(a.dif)})</span></td></tr>`;
  return h+"</table></div>";
}
document.getElementById("vVis").onclick=e=>{const b=e.target.closest(".vper button");if(b){VP=+b.dataset.d;pintaVis();return}
  const tr=e.target.closest("[data-s]");if(tr)abreFicha(tr.dataset.s)};

// ---------- alerta grande: POSIBLE ATAQUE, DÍA DECISIVO o SISTEMA EN DERROTA (franja fija y tarjeta una vez al dia o si empeora) ----------
let ATK=[],atkI=0;
function diaLocal(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function listaAtaques(){const R={"DÍA DECISIVO":3,"RETIRADA INMINENTE":2.5,"SISTEMA EN DERROTA":2,"POSIBLE ATAQUE":1};
  return Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).map(s=>({s,al:alerta(s),a:ataque(s)})).filter(o=>o.al[6])
  .sort((x,y)=>prImp(x.s.sys)-prImp(y.s.sys)||(R[y.al[1]]||0)-(R[x.al[1]]||0)||(y.a?y.a.v/Math.max(y.a.m,1):0)-(x.a?x.a.v/Math.max(x.a.m,1):0))}
function vistos(){try{return JSON.parse(localStorage.getItem("cdsn_atk")||"{}")}catch(e){return{}}}
function marcaVistos(){const V={},h=diaLocal();for(const o of ATK)V[o.s.sys]={dia:h,v:o.a?o.a.v:0,baja:o.s.prev-o.s.inf,tit:o.al[1]+o.al[2]};try{localStorage.setItem("cdsn_atk",JSON.stringify(V))}catch(e){}}
function revisaAtaques(){
  ATK=listaAtaques();
  const b=document.getElementById("ataque");
  if(!ATK.length){b.hidden=true;cierraAtaque(false);return}
  b.innerHTML=`⚠ <b>${ATK[0].al[4]?ATK[0].al[4]+" ":""}${esc(ATK[0].al[1])}</b> en ${esc(ATK[0].s.sys)}${ATK.length>1?` y ${ATK.length-1} alerta${ATK.length>2?"s":""} más`:""} · toca para ver`;b.hidden=false;
  const V=vistos(),h=diaLocal();
  const nuevo=ATK.findIndex(o=>{const r=V[o.s.sys];return!r||r.dia!=h||r.tit!=o.al[1]+o.al[2]||(o.a&&o.a.v>r.v)||(!o.al[4]&&(o.s.prev-o.s.inf)>r.baja+.05)});   // no visto hoy o ha cambiado / empeorado
  if(nuevo>=0&&document.getElementById("atk").hidden)abreAtaque(nuevo);
  else if(!document.getElementById("atk").hidden)pintaAtaque();
}
function abreAtaque(i){atkI=i||0;pintaAtaque();document.getElementById("atk").hidden=false}
function cierraAtaque(marca){const m=document.getElementById("atk");if(m.hidden)return;m.hidden=true;if(marca)marcaVistos()}
function pintaAtaque(){
  if(!ATK.length)return;if(atkI>=ATK.length)atkI=0;
  const{s,a,al}=ATK[atkI],v=s.inf-(s.segunda_inf||0),c=(s.conflictos||[]).find(x=>x.estado=="active"),k=c&&conflicto(c);
  const tk=tickProx()||proxTick(s);   // v2.44: la misma hora que la portada
  const falta=tk?Math.max(0,tk-now()):0,fx=Math.floor(falta/3600)+" h "+String(Math.floor(falta%3600/60)).padStart(2,"0");
  const cuad=k?"<span class=up>■</span>".repeat(k.g)+"<span class=dn>■</span>".repeat(k.p):"";
  document.getElementById("atkc").innerHTML=`<div class="atkt">${al[4]?al[4]+" ":""}${esc(al[1])}</div><div style="padding:12px 14px">
   <div style="text-align:center;font-size:21px;font-weight:700">${esc(s.sys).toUpperCase()}${CP(s.sys)}</div>
   <div style="text-align:center;font-size:13px;color:${s.ctrl?"#5adc78":"#b06a10"}">${s.ctrl?`controlado · ventaja ${c1(v)} sobre ${esc(s.segunda||"?")}`:`no controlado · manda ${esc(s.ctrl_n||s.segunda||"?")}`}</div>
   ${k?`<div class="atkg"><div><span>${esc(k.tipo)} contra</span><b style="font-size:15px">${esc(c.contra)}</b></div>
   <div><span>Marcador · ${k.diaTxt}</span><b>${k.g}-${k.p}</b> ${cuad}</div></div>
   ${k.juego?`<div style="font-size:15px;font-weight:700;color:#ffeb00;margin-bottom:6px">Hoy: ${esc(k.juego)}</div>`:""}
   ${c.en_juego?`<div style="font-size:13px;margin-bottom:6px">En juego: <b>${esc(c.en_juego)}</b>${c.en_juego_rival?` · si ganamos: <b>${esc(c.en_juego_rival)}</b>`:""}</div>`:""}`
   :!a?`<div class="atkg"><div><span>Influencia</span><b class="dn">${c1(s.inf)} %</b><span>retirada por debajo del 2,5 %</span></div>
   <div><span>Por debajo desde hace</span><b style="font-size:17px">${dBajo(s)}</b><span>se va a los 5–6 días</span></div></div>`
   :`<div class="atkg"><div><span>Pilotos ${a.dia}</span><b class="az">${a.v}</b> <span style="display:inline;font-size:13px;color:#5aaaff">x${c1(a.v/Math.max(a.m,1))}</span><span>media ${c1(a.m)}</span></div>
   <div><span>Influencia</span><b class="dn">${c1(s.inf-s.prev)}</b><span>desde ayer · ahora ${c1(s.inf)} %</span></div></div>`}
   <div class="pk" style="font-size:13px">${tk?`Próximo tick ~${hora(tk)} · en ${fx}`:"Próximo tick: aprendiendo..."}</div>
   <div style="font-size:13px;margin-top:6px">Qué hacer: ${k?esc(ACC[(c.tipo||"").toLowerCase()]||SUBIR):`${a?`pasar por ${esc(s.sys)}, ver qué misiones se están haciendo y `:""}${esc(subir(s).charAt(0).toLowerCase()+subir(s).slice(1))}`}.</div>
   <div class="sub" style="margin-top:6px">dato de hace ${hace(s.t)} · alerta ${atkI+1} de ${ATK.length}</div>
   <div class="atkb"><button data-a="f">Ver ficha</button>${ATK.length>1?'<button data-a="s">Siguiente</button>':""}<button data-a="v" class="v">Visto</button></div></div>`;
}
document.getElementById("ataque").onclick=()=>abreAtaque(0);
document.getElementById("atk").onclick=e=>{
  const b=e.target.closest("button[data-a]");if(!b)return;
  if(b.dataset.a=="s"){atkI=(atkI+1)%ATK.length;pintaAtaque();return}
  const n=ATK[atkI]?.s.sys;cierraAtaque(true);
  if(b.dataset.a=="f"&&n)abreFicha(n);
};
addEventListener("keydown",e=>{if(e.key=="Escape")cierraAtaque(true)});

// ---------- franja de ACTIVIDAD INUSUAL (pico de visitas sin bajada de influencia) ----------
// v1.37: franja fija de sistemas principales (bastiones): fija si cabe, teletipo si no; al tocar se para y salen los sistemas
let PRIN_ABIERTA=false;
function revisaPrincipales(){
  const b=document.getElementById("princ");if(!b||!D)return;
  const P=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&nivImp(s.sys)).map(s=>({s,a:alerta(s)}))
    .sort((x,y)=>y.a[0]-x.a[0]||nivImp(x.s.sys)-nivImp(y.s.sys)||x.s.sys.localeCompare(y.s.sys));
  if(!P.length){b.hidden=true;return}
  const mal=P.filter(o=>o.a[0]&&o.a[3]!="fa"),ok=P.length-mal.length,col=o=>o.a[0]==2?"#ff4632":"#ff9a2e",nom=o=>(nivImp(o.s.sys)==2?"◇ ":"")+o.s.sys;   // lo bueno (actividad a favor) cuenta como sin novedad
  const corto=t=>t.replace(/ EN (BASTIÓN|HISTÓRICO)$/,"").toLowerCase();
  const G={};mal.filter(o=>o.a[0]==1).forEach(o=>(G[o.a[1]]=G[o.a[1]]||[]).push(o));   // los avisos leves, juntos por tipo
  const txt=mal.length?`<b style="color:#ffd228">◆ BASTIONES</b> · `+[...mal.filter(o=>o.a[0]==2).map(o=>`<b style="color:${col(o)}">${esc(nom(o))}</b>: ${esc(corto(o.a[1]))}`),
      ...Object.entries(G).map(([k,L])=>`<span style="color:#ff9a2e">${esc(corto(k))}</span>: ${L.map(o=>`<b>${esc(nom(o))}</b>`).join(", ")}`)].join(" · ")+(ok?` · <span style="color:#5adc78">${ok} sin novedad</span>`:"")
    :`<b style="color:#5adc78">◆ BASTIONES · sin novedad en los ${P.length} sistemas</b>`;
  b.className=mal.some(o=>o.a[0]==2)?"prR":mal.length?"prA":"prV";
  b.innerHTML=`<div class="prL"><span class="prT">${txt}</span></div>`+(PRIN_ABIERTA?`<div class="prC">`+P.map(o=>{const m=mal.includes(o),c=m?col(o):"#7fe08f";return`<button data-s="${esc(o.s.sys)}" style="color:${c};border-color:${m?c:"#2fae55"}">${esc(nom(o))}${o.a[0]?" · "+esc(corto(o.a[1])):""}</button>`}).join("")+`</div>`:"");
  b.hidden=false;
  const L=b.querySelector(".prL"),T=b.querySelector(".prT");
  if(!PRIN_ABIERTA&&T.scrollWidth>L.clientWidth+2){T.classList.add("corre");T.style.animationDuration=Math.max(10,T.scrollWidth/45)+"s"}}
document.getElementById("princ").onclick=e=>{const c=e.target.closest("button[data-s]");if(c){abreFicha(c.dataset.s);return}PRIN_ABIERTA=!PRIN_ABIERTA;revisaPrincipales()};
function revisaInusual(){
  const b=document.getElementById("inusual");if(!b||!D)return;
  const L=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&!nivImp(s.sys)).map(s=>({s,a:ataque(s)})).filter(o=>o.a&&alerta(o.s)[1]=="ACTIVIDAD INUSUAL")   // v1.37: los principales van en su franja
    .sort((x,y)=>prImp(x.s.sys)-prImp(y.s.sys)||(y.a.v/Math.max(y.a.m,1))-(x.a.v/Math.max(x.a.m,1)));
  if(!L.length){b.hidden=true;return}
  const o=L[0];
  b.innerHTML=`👁 <b>ACTIVIDAD INUSUAL</b> en ${esc(o.s.sys)} (${o.a.v} pilotos ${o.a.dia})${L.length>1?` y ${L.length-1} más`:""} · toca para ver`;
  b.hidden=false;
}
document.getElementById("inusual").onclick=()=>vista("vis");

// ---------- franja de DEFENSA EN CURSO (conflictos que vamos ganando: defensa, a un dia de ganar, victoria segura) ----------
let DEF=[];
function revisaDefensa(){
  const b=document.getElementById("defensa");if(!b||!D)return;
  DEF=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).flatMap(s=>(s.conflictos||[]).filter(c=>c.estado=="active"&&!confViejo(s,c))
    .map(c=>({s,c,k:conflicto(c)}))).filter(o=>o.k.tono=="fa").sort((x,y)=>(y.k.g-y.k.p)-(x.k.g-x.k.p));
  if(!DEF.length){b.hidden=true;return}
  const o=DEF[0],t=o.k.fase=="victoria"?"VICTORIA SEGURA":o.k.fase=="a_un_dia"?"A UN DÍA DE GANAR":"DEFENSA EN CURSO";
  b.innerHTML=`🛡 ${o.k.ico} <b>${t}</b> en ${esc(o.s.sys)} (${esc(o.k.tipo.toLowerCase())} contra ${esc(o.c.contra)} · ${o.k.g}-${o.k.p} · ${o.k.diaTxt})`+
    `${DEF.length>1?` y ${DEF.length-1} más`:""} · vamos ganando, ¡ayuda a mantenerlo! · toca para ver`;
  b.hidden=false;
}
document.getElementById("defensa").onclick=()=>{if(DEF.length==1)abreFicha(DEF[0].s.sys);else vista("hoy")};

// ---------- pestaña Gráficos (para toda la facción o para un sistema) ----------
let GS="";   // sistema elegido ("" = toda la facción)
let GT="inf";try{GT=localStorage.getItem("cdsn_gtab")||"inf"}catch(e){}   // pestaña de gráficos
const AZ="#5aaaff",SUP="#0f0a04";
const fdm=d=>d.slice(8)+"/"+d.slice(5,7);   // AAAA-MM-DD -> dd/mm
// barras: items [{l etiqueta, v valor, tip, c color}]; una sola serie -> sin leyenda, el título la nombra
function barras(items,titulo,o={}){
  if(!items.length||!items.some(x=>x.v||x.v2))return`<h3>${titulo}</h3><p class="sub">${o.vacio||"Aún no hay datos."}</p>`;
  const W=360,H=o.alto||150,L=30,B=22,n=items.length,mx=Math.max(...items.map(x=>Math.max(x.v,x.v2||0)),1),bw=(W-L-6)/n,cada=Math.ceil(n/(o.etiquetas||10));
  const Y=v=>8+(1-v/mx)*(H-B-8);
  let g=[0,.5,1].map(k=>`<line x1="${L}" x2="${W-6}" y1="${Y(mx*k)}" y2="${Y(mx*k)}" stroke="#2a1a06"/><text x="${L-4}" y="${Y(mx*k)+4}" fill="#b06a10" font-size="10" text-anchor="end">${Math.round(mx*k)}</text>`).join("");
  const barra=(x0,w,v,c)=>{const y=Y(v),h=H-B-y;return v?`<path d="M${x0},${H-B}V${y+Math.min(3,h)}q0,-3 3,-3h${Math.max(0,w-6)}q3,0 3,3V${H-B}Z" fill="${c}"/>`:""};
  if(o.dos){items.forEach((x,i)=>{const w=Math.max(1,(bw-4)/2);g+=`<g data-tip="${esc(x.tip||"")}"><rect x="${L+i*bw}" y="8" width="${bw}" height="${H-B-8}" fill="transparent"/>`+barra(L+i*bw+1,w,x.v,o.color||AZ)+barra(L+i*bw+3+w,w,x.v2||0,o.color2||"#ff4632")+`</g>`;
    if(i%cada==0||o.todas)g+=`<text x="${L+i*bw+bw/2}" y="${H-7}" fill="#b06a10" font-size="10" text-anchor="middle">${esc(x.l)}</text>`});items=[]}
  items.forEach((x,i)=>{const x0=L+i*bw+1,w=Math.max(1,bw-2),y=Y(x.v),h=H-B-y;
    g+=`<g data-tip="${esc(x.tip||x.l+": "+x.v)}"><rect x="${L+i*bw}" y="8" width="${bw}" height="${H-B-8}" fill="transparent"/>`+
      (x.v?`<path d="M${x0},${H-B}V${y+Math.min(3,h)}q0,-3 3,-3h${Math.max(0,w-6)}q3,0 3,3V${H-B}Z" fill="${x.c||o.color||AZ}"/>`:"")+`</g>`;
    if(i%cada==0||o.todas)g+=`<text x="${L+i*bw+bw/2}" y="${H-7}" fill="#b06a10" font-size="10" text-anchor="middle">${esc(x.l)}</text>`});
  return`<h3>${titulo}</h3><div class="evo gr"><svg viewBox="0 0 ${W} ${H}">${g}<line x1="${L}" x2="${W-6}" y1="${H-B}" y2="${H-B}" stroke="#4a2c08"/></svg></div>${o.pie?`<div class="sub" style="margin:4px 0 14px">${o.pie}</div>`:'<div style="height:12px"></div>'}`;
}
// mapa de horas: dia de la semana x hora (hora de tu móvil), una escala de azul de menos a más
function mapaHoras(S){
  const M=[...Array(7)].map(()=>Array(24).fill(0)),dias=new Set();
  for(const s of S)for(const[d,L]of Object.entries(s.hdia||{})){dias.add(d);const[y,m,dd]=d.split("-").map(Number);
    L.forEach((v,h)=>{if(!v)return;const t=new Date(Date.UTC(y,m-1,dd,h));M[(t.getDay()+6)%7][t.getHours()]+=v})}
  if(!dias.size)return`<h3>Mapa de horas</h3><p class="sub">Aún no hay datos: lo empieza a guardar el escucha v11 (14 días de saltos por hora).</p>`;
  const W=360,H=176,L=26,T=4,cw=(W-L-4)/24,ch=20,mx=Math.max(1,...M.flat()),DS=["L","M","X","J","V","S","D"],DL=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"];
  let g="";M.forEach((fila,r)=>{g+=`<text x="${L-6}" y="${T+r*ch+ch/2+4}" fill="#b06a10" font-size="10" text-anchor="end">${DS[r]}</text>`;
    fila.forEach((v,h)=>{g+=`<rect data-tip="${DL[r]} ${String(h).padStart(2,"0")}:00–${String(h+1).padStart(2,"0")}:00 · ${v} saltos" x="${L+h*cw+1}" y="${T+r*ch+1}" width="${cw-2}" height="${ch-2}" rx="2" fill="${v?mezcla("#1c2a3a",AZ,Math.sqrt(v/mx)):"#1a1208"}"/>`})});
  for(const h of[0,6,12,18,23])g+=`<text x="${L+h*cw+cw/2}" y="${T+7*ch+14}" fill="#b06a10" font-size="10" text-anchor="middle">${h}h</text>`;
  let pk=[0,0,0];M.forEach((f,r)=>f.forEach((v,h)=>{if(v>pk[2])pk=[r,h,v]}));
  const tot=M.flat().reduce((a,b)=>a+b,0);
  return`<h3>Mapa de horas · saltos de los últimos ${dias.size} días</h3><div class="evo gr"><svg viewBox="0 0 ${W} ${H}">${g}</svg></div>
   <div class="sub" style="margin:4px 0 14px">Más oscuro = menos saltos · más claro = más (${tot} en total). Hora de tu móvil. Lo más movido: <b style="color:var(--b)">${DL[pk[0]]} de ${pk[1]}:00 a ${pk[1]+1}:00</b> (${pk[2]} saltos).</div>`;
}
// barras horizontales con nombre (para listas: sistemas, facciones, estados...). items [{l,v,sub,c,s sistema,tip,txt}]
function hbarras(items,titulo,o={}){
  items=items.filter(x=>x.v>0);if(!items.length)return`<h3>${titulo}</h3><p class="sub">${o.vacio||"Aún no hay datos."}</p>`;
  const L=items.slice(0,o.max||10),mx=Math.max(...L.map(x=>x.v));
  return`<h3>${titulo}</h3><div class="hb">`+L.map(x=>`<div class="hbr"${x.s?` data-s="${esc(x.s)}"`:""} data-tip="${esc(x.tip||x.l+": "+(x.txt??x.v))}"><div class="hbl">${esc(x.l)}${x.sub?`<div class="sub">${x.sub}</div>`:""}</div>
    <div class="bar"><i style="width:${Math.max(2,x.v/mx*100)}%;background:${x.c||o.color||AZ}"></i></div><b class="num">${x.txt??x.v}</b></div>`).join("")+
   `</div>${items.length>L.length?`<div class="sub">y ${items.length-L.length} más</div>`:""}${o.pie?`<div class="sub" style="margin:4px 0 14px">${o.pie}</div>`:'<div style="height:12px"></div>'}`}
const cuenta=(arr,f)=>{const C={};for(const x of arr){const k=f(x);if(k!=null&&k!=="")C[k]=(C[k]||0)+1}return Object.entries(C).sort((a,b)=>b[1]-a[1])};
// marcador dia a dia de un conflicto activo (casillas 1..7)
function casillas(c){const k=conflicto(c),R=c.res||[],d0=c.res_desde||1,col={G:"#5adc78",P:"#ff4632","=":"#c9a36a","?":"#3a2a12"};
  // dias anteriores a cuando lo vio el escucha: se rellenan con el marcador (orden desconocido)
  let g0=Math.max(0,k.g-R.filter(x=>x=="G").length),p0=Math.max(0,k.p-R.filter(x=>x=="P").length);const pre=[];
  for(let d=1;d<Math.min(d0,k.dia);d++){if(g0>0){g0--;pre.push("g")}else if(p0>0){p0--;pre.push("p")}else pre.push("?")}
  let h="";for(let d=1;d<=DIAS_CONF;d++){let r=d>=d0?R[d-d0]:d<k.dia?pre[d-1]:null;const hoy=d==k.dia,aprox=r&&r==r.toLowerCase()&&r!="="&&r!="?";
    if(aprox)r=r.toUpperCase();
    h+=`<span class="cas" data-tip="día ${d}: ${hoy?"se juega hoy":r=="G"?"ganado":r=="P"?"perdido":r=="="?"sin resultado":r=="?"?"sin datos":"por jugar"}${aprox?" (orden aproximado)":""}" style="background:${r?col[r]:"transparent"};${hoy?"outline:2px solid #ffeb00;":""}${!r&&!hoy?"border:1px solid #3a2a12;":""}${aprox?"opacity:.6;":""}">${r&&r!="?"?r:hoy?"·":""}</span>`}
  return h}
// v1.25: influencia de CDSN y de las otras facciones del sistema (historial.json), hasta ahora
function rivalesSeries(s,max=5){
  const desde=now()-60*86400,fin=p=>{const q=p.filter(x=>x[0]>=desde-86400).map(x=>[Math.max(x[0],desde),x[1]]);return q},
    hasta=(p,v)=>{if(v!=null&&p.length&&p[p.length-1][1]!==v)p.push([now(),v]);else if(p.length)p.push([now(),p[p.length-1][1]]);return p};
  const R=(HIS.rivales||{})[s.sys]||{},ahora=Object.fromEntries((s.todas||[]).map(x=>[x.n,x.inf]));
  const noms=Object.keys(R).filter(n=>ahora[n]!=null).sort((a,b)=>ahora[b]-ahora[a]).slice(0,max);
  const S=[{n:"CDSN",color:"#ff8c00",p:hasta(fin(s.hinf||[]),s.inf)}];
  noms.forEach((n,i)=>S.push({n:esc(n),color:COLR[i%COLR.length],p:hasta(fin(R[n]),ahora[n])}));
  return S.filter(x=>x.p.length)}
function zonasDias(sistemas){   // [{l,v,tip,c}] de los 60 dias: sistemas con zonas de conflicto cada dia
  const d60=[...Array(60).keys()].map(diasAtras).reverse();
  return d60.map(d=>{const L=sistemas.filter(n=>((HIS.zonas||{})[n]||{})[d]);const niv=new Set(L.flatMap(n=>HIS.zonas[n][d]));
    const top=niv.has("High")?"High":niv.has("Med")?"Med":"Low";
    return{l:fdm(d),v:L.length,c:ZCC[top][1],tip:L.length?`${fdm(d)}: ${L.length==1?esc(L[0])+" ("+HIS.zonas[L[0]][d].map(k=>ZCC[k][0]).join(", ")+")":L.length+" sistemas: "+L.slice(0,4).map(esc).join(", ")+(L.length>4?"…":"")}`:`${fdm(d)}: ninguna`}})}
function pintaGra(){
  if(!D)return;const T=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).sort((a,b)=>(FAV.has(b.sys)-FAV.has(a.sys))||a.sys.localeCompare(b.sys));
  if(GS&&!T.some(s=>s.sys==GS))GS="";
  const S=GS?T.filter(s=>s.sys==GS):T,uno=GS?S[0]:null;
  let h=`<div class="ctl" style="padding:0 0 10px"><label for="gSel" style="color:var(--v)">Ver:</label><select id="gSel"><option value="">Toda la facción (${T.length} sistemas)</option>${T.map(s=>`<option value="${esc(s.sys)}"${s.sys==GS?" selected":""}>${FAV.has(s.sys)?"⭐ ":""}${esc(s.sys)}</option>`).join("")}</select>
   ${uno?`<a href="#" id="gFicha" style="color:#ff8c00">ver ficha</a>`:""}</div>`;
  // 1) visitas por dia (31 dias)
  const d60=[...Array(60).keys()].map(diasAtras).reverse();
  const vis=d60.map(d=>({l:fdm(d),v:S.reduce((a,s)=>a+((s.trafico||{})[d]||0),0)}));vis.forEach(x=>x.tip=`${x.l}: ${x.v} visitas`);
  const conV=vis.filter(x=>x.v),med=conV.length?conV.reduce((a,x)=>a+x.v,0)/conV.length:0;
  h+="§act§";h+=`<div>${barras(vis,"Visitas por día · últimos 60 días",{etiquetas:6,pie:`Pilotos distintos por día${GS?"":", sumando todos los sistemas"}. Media de los días con visitas: <b style="color:var(--b)">${c1(med)}</b>.`+(()=>{const a=vis.slice(-30).reduce((x,y)=>x+y.v,0),b=vis.slice(0,30).reduce((x,y)=>x+y.v,0);return b?` Últimos 30 días: <b style="color:var(--b)">${a}</b> · 30 anteriores: ${b} (<span class="${a>=b?"up":"dn"}">${a>=b?"+":""}${Math.round((a-b)/b*100)} %</span>).`:` Últimos 30 días: <b style="color:var(--b)">${a}</b> (aún no hay 30 días anteriores para comparar).`})()})}</div>`;
  // 2) mapa de horas
  h+=`<div>${mapaHoras(S)}</div>`;
  // 3) influencia
  h+="§inf§";if(uno)h+=`<div>${lineas(rivalesSeries(uno),"Influencia en "+esc(uno.sys)+" · 60 días","%")}<div class="sub" style="margin:-8px 0 14px">CDSN y las facciones que hay ahora en el sistema (las 5 más fuertes). Cada punto es un cambio de influencia (normalmente uno por tick).</div></div>`;
  else{const tr=[[0,5],[5,10],[10,20],[20,30],[30,40],[40,50],[50,60],[60,70],[70,101]];
    h+=`<div>${barras(tr.map(([a,b])=>{const n=T.filter(s=>s.inf>=a&&s.inf<b).length;return{l:b>100?"70+":a+"",v:n,c:a<5?"#ff4632":b<=50?"#ffd228":"#5adc78",tip:`${a}–${b>100?100:b} %: ${n} sistemas`}}),"Sistemas según la influencia de CDSN",{todas:1,pie:'<span style="color:#ff4632">■</span> menos de 5 % (riesgo de retirada) · <span style="color:#ffd228">■</span> 5–50 % · <span style="color:#5adc78">■</span> más del 50 %'})}</div>`}
  // 4) saltos de las ultimas 48 h
  const h0=Math.floor(now()/3600)*3600;const sal=[...Array(48).keys()].reverse().map(k=>{const t=h0-k*3600;return{l:hora(t).slice(0,2)+"h",v:S.reduce((a,s)=>a+((s.saltos||{})[t]||0),0),tip:`${new Date(t*1000).toLocaleDateString("es-ES",{weekday:"short"})} ${hora(t)}: ${S.reduce((a,s)=>a+((s.saltos||{})[t]||0),0)} saltos`}});
  h+="§act§";h+=`<div>${barras(sal,"Saltos por hora · últimas 48 h",{etiquetas:8,color:"#ff8c00",pie:"Naves que llegan saltando al sistema (FSDJump) cada hora."})}</div>`;
  // 5) felicidad
  h+="§est§";if(!uno){const F=[1,2,3,4,5].map(k=>({l:FEL[k][0],v:T.filter(s=>s.fel==k).length,c:k<=2?"#5adc78":k==3?"#ffd228":"#ff4632",tip:`${FEL[k][1]}: ${T.filter(s=>s.fel==k).length} sistemas`}));
    h+=`<div>${barras(F,"Felicidad de la población de CDSN",{todas:1,alto:130,vacio:"Aún no hay datos: los guarda el escucha v11.",pie:(origenExp().length?`La próxima expansión de CDSN saldrá seguramente del sistema más feliz: <b style="color:var(--b)">${origenExp().map(x=>esc(x.sys)+" "+FEL[x.fel][0]).join(" · ")}</b>. `:"")+"Cuanto más descontenta, más cuesta mover la influencia. "+[1,2,3,4,5].map(k=>FEL[k].join(" ")).join(" · ")})}</div>`}
  // 6) conflictos terminados
  const CH=(D.conflictos_hist||[]).filter(c=>!GS||c.sys==GS);
  h+="§con§";if(D.conflictos_hist){const R=[["ganado","Ganados","#5adc78"],["perdido","Perdidos","#ff4632"],["empate","Empate","#c9a36a"],["desconocido","No se sabe","#6b4a1c"]];
    h+=`<div>${barras(R.map(([k,l,c])=>({l,v:CH.filter(x=>x.res==k).length,c,tip:`${l}: ${CH.filter(x=>x.res==k).length}${comoCuenta(CH.filter(x=>x.res==k))}`})),`Conflictos terminados (${CH.length})`,{todas:1,alto:130,vacio:"Ningún conflicto terminado todavía.",
      pie:(()=>{const Q={};for(const c of CH)if(c.res=="ganado"||c.res=="perdido")(Q[c.contra]??=[0,0])[c.res=="ganado"?0:1]++;const L=Object.entries(Q).sort((a,b)=>(b[1][0]+b[1][1])-(a[1][0]+a[1][1])).slice(0,5);
        return L.length?"Rivales más repetidos: "+L.map(([n,[g,p]])=>`${esc(n)} <span class=up>${g}</span>-<span class=dn>${p}</span>`).join(" · "):""})()})}</div>`}
  // ---------- ACTIVIDAD ----------
  h+="§act§";
  const d7=[...Array(7).keys()].map(diasAtras);
  if(!uno)h+=`<div>${hbarras(T.map(s=>({l:s.sys,s:s.sys,v:d7.reduce((a,d)=>a+((s.trafico||{})[d]||0),0),sub:`infl. ${c1(s.inf)} %`})).sort((a,b)=>b.v-a.v),"Sistemas más visitados · 7 días",{pie:"Pilotos distintos por día, sumados."})}</div>`;
  const d8=[...Array(8).keys()].map(diasAtras).reverse(),AT=S.flatMap(s=>Object.values(s.estaciones||{}));
  const atq=d8.map(d=>{let ok=0,no=0;for(const e of AT){const x=(e.atq||{})[d];if(x){ok+=x.ok||0;no+=x.no||0}}return{l:fdm(d),v:ok,v2:no,tip:`${fdm(d)}: ${ok} concedidos · ${no} denegados`}});
  const NEG={NoSpace:"sin sitio",TooLarge:"nave grande",Hostile:"hostil",Offences:"delitos",Distance:"lejos",ActiveFighter:"caza fuera",NoReason:"sin motivo",RestrictedAccess:"acceso restringido",DockOffline:"atraque cerrado",JumpImminent:"salto inminente"};
  const neg={};for(const e of AT)for(const[k,v]of Object.entries(e.neg||{}))neg[k]=(neg[k]||0)+v;
  h+=`<div>${barras(atq,"Atraques por día · 8 días",{dos:1,todas:1,alto:140,pie:`<span style="color:${AZ}">■</span> concedidos · <span style="color:#ff4632">■</span> denegados`+(Object.keys(neg).length?" · Motivos de denegación: "+Object.entries(neg).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${esc(NEG[k]||k)} <b style="color:var(--b)">${v}</b>`).join(" · "):"")})}</div>`;
  h+=`<div>${uno?hbarras(Object.entries(uno.pn||{}).map(([c,v])=>({l:c+" "+(v.n||""),v:Math.max(1,Math.round((now()-(v.d||v.t))/3600)),txt:hace(v.d||v.t),sub:"visto hace "+hace(v.t)})),"Portanaves en el sistema · 7 días",{vacio:"Ningún portanaves visto en 7 días.",pie:"La barra es el tiempo que lleva aparcado."})
    :hbarras(T.map(s=>({l:s.sys,s:s.sys,v:Object.keys(s.pn||{}).length})).sort((a,b)=>b.v-a.v),"Portanaves por sistema · 7 días",{color:"#c9a36a",vacio:"Ningún portanaves visto en 7 días.",pie:"Un portanaves aparcado mucho tiempo puede ser de alguien trabajando el sistema."})}</div>`;
  const ZCs=S.flatMap(s=>(s.zc||[]).filter(z=>now()-z.t<86400).map(z=>({s,z})));
  h+=`<div>${barras([["Low","baja","#ffd228"],["Med","media","#ff8c00"],["High","alta","#ff4632"]].map(([k,l,c])=>({l,c,v:ZCs.filter(x=>x.z.i==k).length,tip:`intensidad ${l}: ${ZCs.filter(x=>x.z.i==k).length}`})),"Zonas de conflicto vistas · 24 h",{todas:1,alto:120,vacio:"Ninguna zona de conflicto vista en 24 h.",
    pie:ZCs.length?"En: "+[...new Set(ZCs.map(x=>x.s.sys))].map(esc).join(" · "):""})}</div>`;
  // v1.25: historial de 60 dias (historial.json)
  const nomS=S.map(s=>s.sys);
  h+=`<div>${barras(zonasDias(nomS),uno?"Zonas de conflicto · 60 días":"Sistemas con zonas de conflicto · 60 días",{etiquetas:6,alto:130,vacio:"Ninguna zona de conflicto en 60 días.",
    pie:`El color es la zona más fuerte del día: <span style="color:#ff4632">■</span> alta · <span style="color:#ff8c00">■</span> media · <span style="color:#ffd228">■</span> baja.`+(uno?"":" Toca una barra para ver dónde.")})}</div>`;
  const PH=nomS.flatMap(n=>Object.entries((HIS.portanaves||{})[n]||{}).map(([c,v])=>({n,c,v})));
  h+=`<div>${uno?hbarras(PH.sort((a,b)=>b.v.u-a.v.u).map(({c,v})=>({l:c+" "+(v.n||""),v:Math.max(1,Math.round((v.u-v.d)/3600)),txt:v.u-v.d<3600?"de paso":dur(v.u-v.d),sub:`del ${fdm(diaI(v.d))} al ${fdm(diaI(v.u))}`})),`Portanaves que han pasado · 60 días (${PH.length})`,{max:15,color:"#c9a36a",vacio:"Ningún portanaves en 60 días.",pie:"La barra es cuánto tiempo estuvo (entre la primera y la última vez que se vio)."})
    :hbarras(T.map(s=>({l:s.sys,s:s.sys,v:Object.keys((HIS.portanaves||{})[s.sys]||{}).length})).sort((a,b)=>b.v-a.v),"Portanaves que han pasado por sistema · 60 días",{color:"#c9a36a",vacio:"Ningún portanaves en 60 días."})}</div>`;
  // ---------- CONFLICTOS ----------
  h+="§con§";
  const CA=S.flatMap(s=>(s.conflictos||[]).filter(c=>c.estado=="active").map(c=>({s,c})));
  h+=`<div><h3>Conflictos activos día a día (${CA.length})</h3>`+(CA.length?CA.map(({s,c})=>{const k=conflicto(c);return`<div class="hbr" data-s="${esc(s.sys)}" style="grid-template-columns:minmax(0,1fr) auto"><div class="hbl">${k.ico} ${esc(s.sys)}<div class="sub">contra ${esc(c.contra)} · ${k.g}-${k.p} · ${esc(k.tit.toLowerCase())}</div></div><div>${casillas(c)}</div></div>`}).join("")+
    `<div class="sub" style="margin:4px 0 14px"><span style="color:#5adc78">■</span> ganado · <span style="color:#ff4632">■</span> perdido · <span style="color:#c9a36a">■</span> sin resultado · recuadro amarillo = hoy · más tenue = días de antes de que lo viera el escucha (sale el marcador, no el orden). Gana quien llegue a 4.</div>`:`<p class="sub">Ningún conflicto activo.</p>`)+`</div>`;
  const RV=Object.entries(D.rivales||{}).filter(([n,r])=>!GS||(r.sis||[]).includes(GS));
  if(D.rivales)h+=`<div>${hbarras(RV.map(([n,r])=>({l:n,v:r.veces,c:"#ff4632",sub:`${esc(r.motivo||"")} · ${(r.sis||[]).length} sistema${(r.sis||[]).length==1?"":"s"}: ${(r.sis||[]).slice(0,3).map(esc).join(", ")}${(r.sis||[]).length>3?"…":""}`,tip:`${n}: ${r.veces} veces · última hace ${hace(r.ult)}`})).sort((a,b)=>b.v-a.v),"Rivales más peligrosos",{vacio:"Ningún rival vigilado.",pie:"Veces que nos han hecho daño: conflictos y subidas cuando bajamos."})}</div>`;
  // ---------- POBLACION Y ESTADOS ----------
  h+="§est§";
  const EB={Boom:"#5adc78",Investment:"#5adc78",CivilLiberty:"#5adc78",Expansion:"#5aaaff",PublicHoliday:"#5adc78"};
  h+=`<div>${hbarras(cuenta(S.flatMap(s=>(s.activos||[]).map(a=>({a}))),x=>x.a).map(([k,v])=>({l:es(k),v,c:EB[k]||(["War","CivilWar","Election","Retreat","Bust","Famine","Outbreak","CivilUnrest"].includes(k)?"#ff8c00":"#c9a36a"),tip:`${es(k)}: ${v} sistemas`})),"Estados activos de CDSN",{max:14,vacio:"Ningún estado activo.",pie:"Verde: favorables · naranja: malos o de conflicto · azul: expansión."})}</div>`;
  const SG=[[3,"alta","#5adc78"],[2,"media","#ffd228"],[1,"baja","#ff8c00"],[0,"sin ley","#ff4632"]];
  h+=`<div>${barras(SG.map(([k,l,c])=>{const n=S.filter(s=>SEGN[(s.sis||{}).seg]==k).length;return{l,c,v:n,tip:`seguridad ${l}: ${n} sistemas`}}),"Seguridad",{todas:1,alto:120})}</div>`;
  const PB=[[0,1e6,"<1 M","#5adc78"],[1e6,1e7,"1–10 M","#5adc78"],[1e7,1e8,"10–100 M","#ffd228"],[1e8,1e9,"100–1000 M","#ff8c00"],[1e9,1e15,">1000 M","#ff4632"]];
  h+=`<div>${barras(PB.map(([a,b,l,c])=>{const n=S.filter(s=>{const p=(s.sis||{}).pob;return p!=null&&p>=a&&p<b}).length;return{l,c,v:n,tip:`${l} habitantes: ${n} sistemas`}}),"Población",{todas:1,alto:130,pie:'<span style="color:#5adc78">■</span> fácil de mover · <span style="color:#ff4632">■</span> difícil (M = millones)'})}</div>`;
  h+=`<div>${hbarras(cuenta(S,s=>limpia((s.sis||{}).eco)).filter(([k])=>k!="—").map(([k,v])=>({l:k,v,c:"#c9a36a"})),"Economías (principal)",{max:12})}</div>`;
  const V=S.flatMap(s=>(s.todas||[]).filter(x=>x.n!=FAC));
  h+=`<div>${hbarras(cuenta(V,x=>limpia(x.gov)).map(([k,v])=>({l:k,v,c:"#c9a36a"})),"Gobiernos de las facciones vecinas",{max:8,pie:`${V.length} facciones conviven con CDSN. Con el mismo gobierno que CDSN, un empate da elecciones; con otro distinto, guerra.`})}
    ${hbarras(cuenta(V,x=>x.alg).map(([k,v])=>({l:k,v,c:k=="Federation"?"#ff4632":k=="Empire"?"#5aaaff":k=="Alliance"?"#5adc78":"#c9a36a"})),"Alianzas de las facciones vecinas",{max:6})}</div>`;
  // ---------- ALREDEDOR Y POWERPLAY ----------
  h+="§alr§";
  const PO={};for(const s of S){const p=(s.pp||{}).pot;if(p)(PO[p]??=[]).push(s)}
  h+=`<div>${hbarras(Object.entries(PO).map(([p,L])=>({l:p,v:L.length,c:ppCol(p),sub:["Stronghold","Fortified","Exploited"].map(k=>[k,L.filter(s=>s.pp.est==k).length]).filter(x=>x[1]).map(([k,n])=>`${PPE[k]} ${n}`).join(" · ")})).sort((a,b)=>b.v-a.v),"Potencias en nuestros sistemas",{vacio:"Ninguna potencia."+(uno?"":""),pie:`${S.filter(s=>!(s.pp||{}).pot).length} sin ocupar.`})}</div>`;
  const EX=Object.entries(D.vecinos||{}).flatMap(([n,v])=>(v.exp||[]).map(e=>({n,v,e}))).filter(x=>!GS||(x.e.obj||[]).some(o=>o[0]==GS));
  h+=`<div>${hbarras(EX.map(x=>({l:x.e.n,v:(x.e.obj||[]).length,c:"#ff8c00",s:(x.e.obj||[])[0]?.[0],sub:`desde ${esc(x.n)} · ${x.e.est=="pend"?"pendiente":"en curso"}`,txt:(x.e.obj||[]).length+" nuestros",tip:`${x.e.n} puede llegar a ${(x.e.obj||[]).map(o=>o[0]).join(", ")||"ninguno"}`})).sort((a,b)=>b.v-a.v),"Expansiones enemigas: a cuántos sistemas nuestros pueden llegar",{vacio:D.vecinos?"Ninguna expansión enemiga que pueda llegar a nuestros sistemas.":"Aún no hay datos: los guarda el escucha v11."})}</div>`;
  const CX=Object.entries(D.expansion||{}).filter(([n,x])=>!GS||x.junto==GS).sort((a,b)=>a[1].ly-b[1].ly);
  const lyMax=Math.max(20,...CX.map(([n,x])=>x.ly));
  h+=`<div>${hbarras(CX.map(([n,x])=>({l:n,v:lyMax+1-x.ly,txt:c1(x.ly)+" al",c:x.nfac<=4?"#5adc78":"#ffd228",sub:`junto a ${esc(x.junto)} · ${x.nfac} facciones · ${pob(x.pob)} hab.`,tip:`${n}: a ${c1(x.ly)} al de ${x.junto}, ${x.nfac} facciones`})),"Candidatos para expandirnos (los más cerca)",{vacio:"Sin candidatos a la vista.",pie:'Barra más larga = más cerca. <span style="color:#5adc78">■</span> 4 facciones o menos (más hueco) · <span style="color:#ffd228">■</span> 5–6.'})}</div>`;
  h+=`<div>${hbarras(S.map(s=>({l:s.sys,s:s.sys,v:obras(s).length,c:"#c9a36a",sub:obras(s).slice(0,3).map(o=>esc(o.n)).join(", ")+(obras(s).length>3?"…":"")})).sort((a,b)=>b.v-a.v),"Obras por sistema",{vacio:"Ninguna obra vista.",pie:"El arquitecto y el avance se ven en Inara (enlace en la ficha)."})}</div>`;
  // ---------- TICK ----------
  h+="§tick§";
  if(uno){const k=uno.tk||{};h+=`<div><h3>Tick de ${esc(uno.sys)}</h3><div class="atkg"><div><span>Último visto</span><b style="font-size:18px">${uno.tick_ult?hora(uno.tick_ult):"—"}</b><span>${uno.tick_marg!=null?"± "+uno.tick_marg+" min":""}</span></div>
    <div><span>Próximo previsto</span><b class="pk" style="font-size:18px">${proxTick(uno)?"~"+hora(proxTick(uno)):"—"}</b><span>${uno.tick_disp!=null?"± "+uno.tick_disp+" min":"aprendiendo"}</span></div></div>
    <div class="sub">${uno.tick_n||0} ticks bien acotados · ${(k.vent||[]).length} ventanas usadas para el cálculo</div></div>`}
  else{const P=T.filter(s=>proxTick(s));const hs=[...Array(24).keys()].map(hh=>{const n=P.filter(s=>new Date(proxTick(s)*1000).getHours()==hh).length;return{l:hh+"h",v:n,tip:`${hh}:00–${hh+1}:00: ${n} sistemas`}});
    h+=`<div>${barras(hs,"Hora prevista del tick (hora de tu móvil)",{etiquetas:8,color:"#ff6ec8",vacio:"Aún aprendiendo la hora del tick.",pie:`${P.length} de ${T.length} sistemas con previsión.`+(D.tick_global?` Último tick de la galaxia: <b style="color:var(--b)">${new Date(D.tick_global*1000).toLocaleString("es-ES",{weekday:"short",hour:"2-digit",minute:"2-digit"})}</b>.`:"")})}</div>`;
    const TD=[[0,15,"±15 min","#5adc78"],[15,60,"±1 h","#ffd228"],[60,180,"±3 h","#ff8c00"],[180,1e9,"más","#ff4632"]];
    h+=`<div>${barras([...TD.map(([a,b,l,c])=>{const n=T.filter(s=>s.tick_disp!=null&&s.tick_disp>=a&&s.tick_disp<b).length;return{l,c,v:n,tip:`${l}: ${n} sistemas`}}),{l:"sin datos",c:"#3a2a12",v:T.filter(s=>s.tick_disp==null).length,tip:"sin previsión todavía"}],"Lo seguro que es el cálculo del tick",{todas:1,alto:130,pie:"Cuantos más ticks ve el escucha en un sistema, más se estrecha el margen."})}</div>`}
  // ---------- montar la pestaña elegida ----------
  const GR=[["inf","Influencia"],["act","Actividad"],["con","Conflictos"],["est","Estados y población"],["alr","Alrededor y Powerplay"],["tick","Tick"]],B={};
  h.split("§").forEach((x,i,a)=>{if(i%2==1)B[x]=(B[x]||"")+(a[i+1]||"")});const cab=h.split("§")[0];
  if(!GR.some(([k])=>k==GT))GT="inf";
  h=cab+`<div class="vper gtab">${GR.map(([k,n])=>`<button data-g="${k}" class="${k==GT?"on":""}">${n}</button>`).join("")}</div><div class="grs">${B[GT]||'<p class="sub">Nada que enseñar aquí.</p>'}</div>`+
    `<p class="sub">Toca o pasa el ratón por una barra o una casilla para ver su valor. Toca una fila con un sistema para abrir su ficha.</p><div id="gtip" hidden></div>`;
  document.getElementById("vGra").innerHTML=h;
}
{const v=document.getElementById("vGra");
 v.addEventListener("change",e=>{if(e.target.id=="gSel"){GS=e.target.value;pintaGra()}});
 v.addEventListener("click",e=>{const gb=e.target.closest(".gtab button");if(gb){GT=gb.dataset.g;try{localStorage.setItem("cdsn_gtab",GT)}catch(x){}pintaGra();return}if(e.target.id=="gFicha"){e.preventDefault();abreFicha(GS);return}const r=e.target.closest(".hbr[data-s]");if(r&&(D.sistemas||{})[r.dataset.s])abreFicha(r.dataset.s)});
 const tip=e=>{const t=document.getElementById("gtip"),g=e.target.closest("[data-tip]");if(!t)return;if(!g){t.hidden=true;return}
   t.textContent=g.dataset.tip;t.hidden=false;const r=v.getBoundingClientRect();
   t.style.left=Math.min(e.clientX-r.left+12,r.width-t.offsetWidth-4)+"px";t.style.top=(e.clientY-r.top-34)+"px"};
 v.addEventListener("pointermove",tip);v.addEventListener("pointerdown",tip);v.addEventListener("pointerleave",()=>{const t=document.getElementById("gtip");if(t)t.hidden=true})}

// ---------- pestaña Crónica: La Crónica de Sion (los avisos del escucha v11.6 como periódico) ----------
// v1.80: obra terminada en un sistema de un arquitecto de CDSN: enhorabuena (siempre la misma para cada noticia)
const ENHORA=["¡Enhorabuena, @!","¡Gran trabajo, @!","¡Obra enorme, @!","¡Magnífico, @!","¡Bien hecho, @!","¡Espléndido, @!","¡Formidable, @!","¡Impresionante, @!","¡Chapó, @!","¡Honor a @, constructor de Sion!"];
// D.noticias = [[hora, texto, seccion, urgente, sistema], ...] (las 300 ultimas, la mas nueva al final)
const SECS=[["","Todas"],["cronica","📌 Almirante"],["conflictos","⚔ Conflictos"],["expansion","🛸 Expansión"],["vecindario","🔭 Vecindario"],["oportunidad","🎯 Oportunidades"],["obras","🏗 Obras"],["estaciones","🏢 Estaciones"],["poblacion","👥 Población"],["actividad","📈 Actividad"],["thargoides","👾 Thargoides"],["resumen","📊 Resúmenes"],["bitacora","📖 Bitácora"],["tablon","🗒 Tablón de anuncios"],["raxxla","🌀 ¿Dónde está RAXXLA?"],["naves","🚀 El concesionario"],["campo","🌿 Cuaderno de campo"],["excursion","🔭 La excursión de la semana"]];
let CS="";   // seccion elegida
const negritas=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")   // v1.99: y los enlaces https:// se pueden tocar
  .replace(/https:\/\/[^\s<]+[^\s<.,;:!?)]/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https:\/\//,"")}</a>`);
const sinMarcas=t=>String(t).replace(/\*\*/g,"").replace(/^[^\p{L}\p{N}]+/u,"").trim();   // sin negritas ni el icono del principio
const icono=t=>(String(t).match(/^[^\p{L}\p{N}*]+/u)||[""])[0].trim();
function fechaJuego(t){const d=new Date(t*1000);return d.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})+" de "+(d.getFullYear()+1286)}
function diaTit(t){const d=new Date(t*1000),h=new Date(),a=new Date(Date.now()-86400000),k=x=>x.toDateString();
  return k(d)==k(h)?"Hoy":k(d)==k(a)?"Ayer":d.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})}
// v1.31: «📣 X: Expansión activo» de cada sistema = una sola expansion de CDSN -> una noticia por dia con todos los sistemas;
// «📣 X: Elecciones/Guerra activo» sobra si ya hay la noticia del conflicto (✉/⚔) de ese sistema en 24 h
let NK=new Map(),NFILA=[];
function agrupaNot(L){const dia=t=>new Date(t*1000).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"}),G={},out=[];NK.clear();const es=(n,g)=>NK.set(n[0]+"|"+n[1],g);   // v2.46: en qué línea acaba cada noticia
  const conf=L.filter(n=>n[2]=="conflictos"&&/^(✉️|⚔️?)/.test(String(n[1])));
  const V={},OB={},PO={};
  for(let n of L){let t=String(n[1]).replace(/\*\*/g,"");const n0=n;
    {const m=t.match(/^(?:🚨|👁️?)\s*(?:POSIBLE ATAQUE|ACTIVIDAD INUSUAL) en (.+?):\s*(.*)$/),op=m&&opDe(n[4]||m[1]);   // v1.66: operación propia, no ataque
     if(op){n=[n[0],`🛡 **OPERACIÓN PROPIA** en ${m[1]}: ${op.txt} · (${m[2]})`,n[2],0,n[4]||m[1],n[5]];t=String(n[1]).replace(/\*\*/g,"")}}
    if(n[2]=="obras"&&/terminada la obra/.test(t)){const c=cmdrDe(n[4]);if(c)n=[n[0],n[1]+` · ${ENHORA[Math.abs((+n[0]||0)%ENHORA.length)].replace("@",`**${c}**`)}`,n[2],n[3],n[4],n[5]]}   // v1.80
    if(t.startsWith("🏃")){const sy=n[4]||(t.match(/^🏃 (.+?):/)||[])[1]||"",hs=D&&(D.sistemas||{})[sy],hu=hs&&hueco(hs);   // v1.32
      n=hu?[n[0],n[1]+` · ⚠ **hueco en ${hu.tit.slice(9).toLowerCase()}**: ${hu.E.length?`${hu.E.length} facciones en expansión pueden llegar (la más cercana ${hu.E[0].n}, a ${c1(hu.E[0].ly)} al)`:"ninguna expansión enemiga cerca, por ahora"}`,"conflictos",hu.grave?1:0,sy,n[5]]
        :[n[0],n[1],"oportunidad",n[3],n[4],n[5]]}   // retirada de otra faccion en un sistema nuestro: hueco para crecer
    {const mo=t.match(/^🏗️?\s*(.+?): nueva obra (.+?)(?: \((orbital|planetaria)\))?$/);   // v1.94: obras nuevas, una línea por sistema y día
     if(mo){const d=dia(n[0]),k="o|"+d;if(!OB[k]){OB[k]={n:[n[0],"","obras",0,"",""],m:{}};out.push(OB[k].n)}(OB[k].m[mo[1]]=OB[k].m[mo[1]]||[]).push(mo[2]);OB[k].n[0]=Math.max(OB[k].n[0],n[0]);es(n0,OB[k].n);continue}   // v1.95: todas las obras nuevas del día en una línea
     const mp=t.match(/^👥\s*(.+?): la población cambia un ([+−-]?[\d.,]+ ?%)/);   // v1.94: población, una línea al día
     if(mp){const d=dia(n[0]);if(!PO[d]){PO[d]={n:[n[0],"",n[2],0,"",""],s:[]};out.push(PO[d].n)}PO[d].s.push([mp[1],mp[2]]);PO[d].n[0]=Math.max(PO[d].n[0],n[0]);es(n0,PO[d].n);continue}}
    if(n[2]=="vecindario"){const d=dia(n[0]);if(!V[d]){V[d]={n:[n[0],"","vecindario",0,"",""],s:[]};out.push(V[d].n)}V[d].s.push(t);V[d].n[0]=Math.max(V[d].n[0],n[0]);es(n0,V[d].n);continue}
    let m=t.match(/^📣 (.+?): Expansión activo$/);
    if(m){const d=dia(n[0]);if(!G[d]){G[d]={n:[n[0],"","expansion",0,"",""],s:[]};out.push(G[d].n)}G[d].s.push(m[1]);G[d].n[0]=Math.max(G[d].n[0],n[0]);es(n0,G[d].n);continue}
    m=t.match(/^📣 (.+?): (Elecciones|Guerra|Guerra civil) activo$/);
    const cf=m&&conf.find(c=>String(c[1]).includes(m[1])&&Math.abs(c[0]-n[0])<86400);if(cf){es(n0,cf);continue}
    es(n0,n);out.push(n)}
  for(const g of Object.values(V)){const ex=g.s.filter(x=>/está en expansión|prepara una expansión/.test(x)).length,fin=g.s.filter(x=>/terminó su expansión/.test(x)).length,ot=g.s.length-ex-fin;
    g.n[1]=`🔭 **Vecindario**: ${ex?`${ex} facci${ex==1?"ón":"ones"} en expansión cerca`:""}${ex&&fin?" · ":""}${fin?`${fin} terminaron su expansión`:""}${ot?`${ex||fin?" · ":""}${ot} aviso${ot==1?"":"s"} más`:""}`;
    g.n[5]=g.s.join("\n")}
  for(const g of Object.values(OB)){const E=Object.entries(g.m),k=E.reduce((t,[,o])=>t+o.length,0);
    if(E.length==1){const[sy,o]=E[0];g.n[4]=sy;g.n[1]=`🏗️ **${sy}**: ${o.length==1?`nueva obra **${o[0]}**`:`**${o.length} obras nuevas**`}`;if(o.length>1)g.n[5]=o.join("\n")}
    else{g.n[1]=`🏗️ **${k} obras nuevas** en ${E.length} sistemas: ${E.sort((a,b)=>b[1].length-a[1].length).slice(0,4).map(([sy,o])=>`${sy} (${o.length})`).join(", ")}${E.length>4?` y ${E.length-4} más`:""}`;g.n[5]=E.map(([sy,o])=>sy+": "+o.join(", ")).join("\n")}}
  for(const g of Object.values(PO)){const k=g.s.length;g.n[1]=k==1?`👥 **${g.s[0][0]}**: la población cambia un ${g.s[0][1]}`:`👥 **Población**: cambios en ${k} sistemas (${g.s.slice(0,4).map(([a,b])=>a+" "+b).join(", ")}${k>4?` y ${k-4} más`:""})`;if(k==1)g.n[4]=g.s[0][0];else g.n[5]=g.s.map(([a,b])=>a+": "+b).join("\n")}
  for(const g of Object.values(G)){const S=[...new Set(g.s)];g.n[1]=`📣 **Expansión de CDSN activa** en ${S.length} sistema${S.length==1?"":"s"}: ${S.join(", ")}`;if(S.length==1)g.n[4]=S[0]}
  return out.sort((a,b)=>a[0]-b[0])}
// v2.78: franja «Edición en papel»: lleva al periódico del día (cdsn-papel). El grabado y el recuadro solo salen en pantallas anchas
function papelHTML(ed){const d=new Date().toLocaleDateString("es-ES",{timeZone:"Europe/Madrid",weekday:"long",day:"numeric",month:"long"}).replace(",","");
  return`<a class="edP" href="https://ortemedder.github.io/cdsn-papel/" target="_blank" rel="noopener"><span class="edH"><img src="papel-portada.jpg" alt=""></span><span class="edT"><b>Edición en papel</b><i>La Crónica de hoy, para leer, imprimir o guardar en PDF</i><u>ortemedder.github.io/cdsn-papel</u></span><span class="edM"><img src="papel-grabado.jpg" alt=""><span class="edN">${esc(d.charAt(0).toUpperCase()+d.slice(1))}${ed?`<em>N.º ${ed[1]}</em>`:"<br>"}Ejemplar gratuito</span></span><span class="edF">Abrir ↗</span></a>`}
// v2.84: al final de La Crónica, la hemeroteca de la edición en papel (carpeta de MEGA de Ortem, solo lectura; lo que va tras # es la clave del enlace)
const papelPDF=()=>`<a class="edP edA" href="https://mega.nz/folder/BO9kVLwZ#ahae4t_EZxDf5sBBwjwegQ" target="_blank" rel="noopener"><span class="edT"><b>Hemeroteca en PDF</b><i>Todos los números de la edición en papel, para leer, descargar o imprimir</i></span><span class="edF">Abrir ↗</span></a>`;
function pintaCro(){
  if(!D)return;const v=document.getElementById("vCro");
  const N=agrupaNot([...(D.noticias||[]),...EXTRA].filter(n=>n[2]!="escucha"&&raxNotVale(n)).map(n=>n[2]=="expansion"&&String(n[1]).startsWith("🛸")?[n[0],n[1],"vecindario",0,n[4],n[5]]:n)).reverse();   // la mas nueva primero; v1.20: 🛸 de otras facciones = vecindario
  // v1.29: cabecera con emblemas y banda HUD (AÑO · N.º · noticias de hoy), teletipo, ultima hora compacta, informe
  const hoyMad=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"}),diaMad=t=>new Date(t*1000).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"});
  const nHoy=N.filter(n=>diaMad(n[0])==hoyMad).length,ed=edicion(),tk=(t_=>t_?Math.max(0,Math.round((t_-now())/3600)):null)(tickProx());
  const ph=parteHoy(),pp=ph&&now()-(ph.sel.t||ph.sel.publicar_t||0)<86400?ph.sel:null,ojo=pp?(pp.roto||pp.perdido?"alto":(pp.riesgo||"medio")):"off";   // v1.41: ojos segun el riesgo del parte
  const dpH=desdeParte("hud");
  const emb=l=>`<span class="cabE ${l} ojos o-${ojo}"><img src="logo-azul.png" alt=""><i></i><i></i></span>`;
  let h=`<div class="cro deco"><div class="cab">${emb("i")}${emb("d")}
    <div class="cab1">LA CRÓNICA DE SION</div><div class="cab2">Diario del BGS de Caballeros de Sion</div>
    <div class="hud${(t_=>t_&&t_-now()>0&&t_-now()<=1800)(tickProx())?" hudTk":""}"><b>◆ ${esc(fechaJuego(now()).toUpperCase())}</b>${ed?`<b>AÑO ${ed[0]} · EDICIÓN ${ed[1]}</b>`:""}<span>${nHoy} NOTICIA${nHoy==1?"":"S"} HOY</span>${dpH.lab}<span>HORA GALÁCTICA ${hora(now())}</span><span class="hudE">${estCab()}</span>${servHud()}${tk!=null?`<span id="hudTick">${tickTxt()}</span>`:""}</div>${dpH.panel}</div>`;
  const TT=N.filter(n=>n[2]!="raxxla").slice(0,12).map(n=>sinMarcas(n[1]).split(" · ")[0]);
  if(TT.length)h+=`<div class="tele"><span>${TT.map(esc).join("<i>◆</i>")}</span></div>`;
  if(!CS)h+=papelHTML(ed);
  if(!D.noticias){v.innerHTML=h+(CS?"":fijas(true)+parteHTML()+fijas())+`<p class="sub" style="text-align:center;margin:20px">La Crónica empezará a publicarse en cuanto la Orange Pi tenga el escucha v11.6: desde entonces, cada aviso de Discord saldrá aquí.</p>`+hemeroteca()+papelPDF()+pieCro()+`</div>`;teleVel(v);return}
  if(!CS)h+=fijas(true);   // v2.49: el comunicado marcado, arriba del todo
  if(!CS){const U=N.filter(n=>n[3]&&n[2]!="vecindario"&&now()-n[0]<86400).slice(0,2);   // ÚLTIMA HORA: solo urgentes de 24 h, compacta
    for(const P of U){const tit=sinMarcas(P[1]).split(" · ")[0];
      h+=`<div class="ult"${P[4]?` data-s="${esc(P[4])}"`:""}><b>🚨 ÚLTIMA HORA</b> <span class="ultH">${hora(P[0])}</span> ${esc(tit)}${P[4]?` <span class="ultS">· ${esc(P[4])}</span>`:""}</div>`}
    h+=servBanda()+raxRojo()+flashHTML()+parteHTML()+padAviso()+sondaPortada()+excPortada()+llamadaFilas()+fijas()+`<div class="dpRow">${bitCard()}<div class="dpCol">${pilotosHTML()}</div></div>`+balanceSemana()}   // v1.30: el comunicado del almirante, justo debajo del informe
  if(CS)h+=`<div class="csecA csec">Sección: <b>${(SECS.find(([k])=>k==CS)||["",CS])[1]}</b><button data-c="">✕ volver a la portada</button></div>`;   // v2.16: los temas están en el menú ☰
  const L0=CS=="bitacora"||CS=="tablon"||CS=="raxxla"||HOJAS.has(CS)?[]:N.filter(n=>CS?n[2]==CS:n[2]!="vecindario");   // v1.20: «Todas» = lo nuestro; lo de otras facciones en Vecindario
  // v1.94/v1.95: a la vista solo los 3 últimos días (hoy y 2 más); lo anterior con «Ver días anteriores»
  const lim=(()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-2);return d.getTime()/1000})(),L=CRO_TODO?L0:L0.filter(n=>n[0]>=lim),viejas=L0.length-L.length;
  if(L0.length)h+=busLanza();   // v2.38/v2.42: buscador retro (se abre a pantalla completa)
  if(HOJAS.has(CS))h+=CS=="naves"?navesHTML():CS=="ingenieros"?ingHTML():CS=="campo"?campoHTML():excHTML();   // v2.55
  else if(CS=="raxxla")h+=raxxlaHTML();   // v2.12
  else if(CS=="tablon")h+=tablonHTML();   // v2.08
  else if(CS=="bitacora")h+=BIT.length?`<div class="bitL">${BIT.map(e=>bitPanel(e,false)).join("")}</div>`:sinNovedad("bitacora");   // v1.70
  else if(!L.length)h+=sinNovedad(CS);
  else{const masV=viejas>0?`<button class="favb" id="croTodo" style="display:block;margin:10px auto">Ver más días (${viejas} noticias)</button>`:"";
    let dia="",nd=0;NFILA=[];h+=`<div class="crol">`;
    // v2.44: en la portada, a la vista solo el día más nuevo; los anteriores, plegados
    const d0=diaTit(L[0][0]),ant=CS?0:L.filter(n=>diaTit(n[0])!=d0).length;
    for(const n of L){const d=diaTit(n[0]);if(d!=dia){dia=d;if(++nd==2&&anuncioN(2)!=null&&ON("anuncios"))h+=anuncioHTML(null,anuncioN(2),"b");
        if(nd==2&&ant)h+=`</div><details class="diasP"${DIAS_AB?" open":""}><summary>▸ Días anteriores (${ant} noticia${ant==1?"":"s"})</summary><div class="crol">`;
        h+=`<div class="crod"><img src="icon-192.png" alt="">${esc(d.charAt(0).toUpperCase()+d.slice(1))}</div>`}
      const k_=tipoNot(n),gr=["guerra","elecciones","retirada","llega","vecindario"].includes(k_),di=gr?datosImg(n,260):"",ac=gr||k_=="resumen"?accion(n):"";
      h+=`<div data-nf="${NFILA.push(n)-1}" class="cron${vzHay?" crV":""} s-${n[2]}${n[3]?" urg":""}"${n[4]?` data-s="${esc(n[4])}"`:""}><span class="croh">${hora(n[0])}${ilus(k_,40)}</span><span>${negritas(n[1])}${di?`<div class="crdat">${di}</div>`:""}${ac?`<div class="acc">${ac}</div>`:""}${n[5]?`<details><summary class="sub">ver resumen</summary><div class="porE">${negritas(n[5]).replace(/\n/g,"<br>")}</div></details>`:""}</span>${vzB("not|"+n[0]+"|"+n[1])}</div>`}
    h+=`</div>`;if(!ant)h+=masV;else h+=masV+`</details>`}
  if(!L.length&&viejas>0)h+=`<button class="favb" id="croTodo" style="display:block;margin:10px auto">Ver días anteriores (${viejas} noticias)</button>`;
  if(HOJAS.has(CS)){v.innerHTML=h+pieCro()+`</div>`;teleVel(v);return}   // v2.55
  h+=hemeroteca()+papelPDF();
  v.innerHTML=h+`<div class="sub" style="text-align:center;margin:14px 0 4px">Noticias de los 3 últimos días · toca una para abrir la ficha del sistema</div>`+(CS?"":vzTodoHTML())+pieCro()+`</div>`;teleVel(v);
}
// v2.30: el teletipo corre a velocidad fija (unos 70 px/s; antes, con 70 s fijos, iba a más de 180 px/s), sea cual sea el largo de los titulares
function teleVel(v){v.querySelectorAll(".tele span").forEach(s=>{const w=s.scrollWidth;if(w)s.style.animationDuration=Math.max(30,w/70)+"s"});vzMarca()}
let CRO_TODO=false;
// ---------- v2.38: BUSCADOR RETRO de La Crónica (pantalla azul «Amiga OS»): filtra las noticias y resalta la palabra ----------
let BUS_Q="",BUS_F="",BUS_AYUDA=false;
// v2.45: teclas de LISTADO (sacan todo lo que hay de una cosa, y la palabra escrita lo filtra):
// F2 Sistemas (eliges uno y sale su expediente), F4 SITREP, F6 Comunicados, F8 Anuncios (tablón), F9 RAXXLA (cuaderno del Padrino y partes de la sonda).
// Órdenes: «CMDR nombre» = expediente de un comandante; «21-12» (o 21/12, 21-12-2026) = todo lo de ese día.
let BUS_M="",BUS_X="";   // modo de listado y su dato (sistema, CMDR o día AAAA-MM-DD)
const BUS_FK=[["F1","Ayuda","ayuda"],["F2","Sistemas","sis"],["F3","Hoy","hoy"],["F4","SITREP","sit"],["F5","Semana","sem"],["F6","Comunicados","com"],["F7","Guerras","gue"],["F8","Anuncios","anu"],["F9","RAXXLA","rax"],["F10","Salir","salir"]];
const BUS_MODOS=["sis","sit","com","anu","rax"];
const busNorm=s=>String(s||"").replace(/\*\*/g,"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const busActivo=()=>!!(BUS_Q.trim()||BUS_F||BUS_M);
function busFiltra(L){const q=busNorm(BUS_Q.trim()),hoy=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"}),t7=now()-7*86400;
  return L.filter(n=>(!q||busNorm(n[1]+" "+(n[5]||"")).includes(q))&&(BUS_F!="hoy"||new Date(n[0]*1000).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"})==hoy)&&(BUS_F!="sem"||n[0]>=t7)&&(BUS_F!="gue"||n[2]=="conflictos"))}
// v2.40: también busca en los comunicados del almirante (fijados y hemeroteca) y en la bitácora, no solo en las noticias
// v2.41: también en los SITREP (un parte por día) y en el tablón de anuncios
const busTxt=o=>busNorm(JSON.stringify(o||"").replace(/\[\[|\]\]/g,""));
function busSit(){const q=busNorm(BUS_Q.trim());if(!q||typeof partesVisibles!="function")return[];const P=partesVisibles(),out=[];
  for(const f of [...new Set(P.map(p=>p.fecha))].sort().reverse()){const L=P.filter(p=>p.fecha==f),p=L.find(x=>x.modelo==(PARTE||{}).modelo)||L[0];
    if(p&&!p.perdido&&busTxt([p.titular,p.entradilla,p.puntos,p.hacer,p.oportunidad,p.raxxla]).includes(q))out.push(p)}return out}
function busTab(){const q=busNorm(BUS_Q.trim());if(!q)return[];return tablonA().filter(x=>busTxt({...x.a,img:""}).includes(q))}
function busBit(){const q=busNorm(BUS_Q.trim());return q?BIT.filter(e=>busNorm([e.titulo,e.texto,e.sistema,e.quien].join(" ")).includes(q)):[]}
function busCom(){const q=busNorm(BUS_Q.trim());if(!q)return 0;return FIJA.filter(([t])=>busNorm(t).includes(q)).length+hemLee().filter(x=>busNorm(x.tit+" "+(x.txt||"")).includes(q)).length}
// v2.42: el buscador se abre A PANTALLA COMPLETA (azul «Amiga OS»), y los resultados salen en la misma pantalla, por secciones.
// Tocar una línea la abre entera ahí mismo. F10, [X] o ESC cierran y la web queda como estaba.
const busLanza=()=>`<div class="busM busLz" role="button" tabindex="0" aria-label="Abrir el buscador de La Crónica"><div class="busP"><span class="busY">1.CRONICA:&gt; BUSCAR</span><span class="busCur">▌</span> <span class="busD">· toca para abrir la hemeroteca</span></div></div>`;
let BUS_R=[];   // resultados de la última búsqueda (para abrirlos al tocar)
// v2.43: al tocar una línea se ve SOLO esa, con «◄ VOLVER A LA LISTA» (también ESC y el botón atrás del móvil)
// y «▤ VER EN LA CRÓNICA», que cierra el azul y lleva a esa noticia en su sitio de la web, marcada un momento.
let BUS_V=null;
const BUS_ARCH={n:"NOTICIAS.NOT",s:"SITREP.LOG",c:"COMUNICA.TXT",t:"TABLON.DAT",b:"BITACORA.LOG"};
const bfBar=`<div class="bfBar"><button type="button" class="bfVol">◄ VOLVER A LA LISTA</button><button type="button" class="bfVer">▤ VER EN LA CRÓNICA</button></div>`;
function busVer(i){const r=BUS_R[i];if(!r)return;const R=document.getElementById("bfR"),V=document.getElementById("bfV");
  BUS_V={i,sc:R.scrollTop};V.innerHTML=bfBar+`<div class="bfDet">${busDet(r)}</div>`+bfBar;busMarca(V.querySelector(".bfDet"));
  R.hidden=true;V.hidden=false;V.scrollTop=0;document.querySelector("#busFS .bfTop span").textContent=`HEMEROTECA › ${BUS_ARCH[r.k]||""}${/\d/.test(r.f||"")?" › "+r.f:""}`;
  try{history.pushState({bfV:1},"")}catch(e){}V.querySelector(".bfVol").focus({preventScroll:true})}
function busVolver(){if(!BUS_V)return;const R=document.getElementById("bfR"),V=document.getElementById("bfV"),i=BUS_V.i;
  V.hidden=true;V.innerHTML="";R.hidden=false;R.scrollTop=BUS_V.sc;BUS_V=null;document.querySelector("#busFS .bfTop span").textContent="HEMEROTECA DE LA CRÓNICA";
  R.querySelector(`.bfL[data-bk="${i}"]`)?.focus({preventScroll:true})}
const busAtras=()=>{if(history.state&&history.state.bfV)history.back();else busVolver()};
addEventListener("popstate",()=>{if(BUS_V)busVolver()});
function busIr(r){const tx=s=>busNorm(sinMarcas(String(s||"")).replace(/\[\[|\]\]/g,"").replace(/\s+/g," ").trim()).slice(0,40);
  const busca=(sel,t)=>{const n=tx(t);return n?[...document.querySelectorAll(sel)].find(e=>busNorm(e.textContent.replace(/\s+/g," ")).includes(n)):null};
  let el=null;busCierra();
  if(r.k=="n"){CRO_TODO=true;irCro("");   // v2.46: la línea de la portada donde está, aunque vaya agrupada con otras
    const g=NK.get(r.n[0]+"|"+r.n[1]),sec=g?g[2]:r.n[2];if(sec!="raxxla"&&SECS.some(s=>s[0]==sec))irCro(sec);
    const g2=NK.get(r.n[0]+"|"+r.n[1]);el=g2&&document.querySelector(`#vCro .cron[data-nf="${NFILA.indexOf(g2)}"]`)||busca("#vCro .cron",r.n[1]);
    if(el&&g2&&g2[1]!=r.n[1])el.querySelector("details")?.setAttribute("open","")}
  else if(r.k=="s"){irCro("");const H=parteHoy();
    if(H&&H.f==r.p.fecha)el=busca("#vCro .fija.intel, #vCro .sitam",r.p.titular)||document.querySelector("#vCro .fija.intel");
    if(!el){const d=document.createElement("div");d.className="fija intel";d.innerHTML=`<div class="intelK"><span>🗄 SITREP DE ARCHIVO · ${esc(bfD(r.p.fecha))}</span></div>`+parteCuerpo(r.p);
      const a=document.querySelector("#vCro .fija.intel");a?a.before(d):document.getElementById("vCro").prepend(d);el=d}}
  else if(r.k=="c"){irCro("");el=busca("#vCro .bando, #vCro .hemeI",r.c.t);el?.querySelector("details")?.setAttribute("open","")}
  else if(r.k=="t"){irCro("tablon");el=busca("#vCro .anunc, #vCro .tabH, #vCro [data-an]",(ANUN[r.i]||{}).t)}
  else if(r.k=="b"){irCro("bitacora");el=busca("#vCro .bz",r.e.titulo||r.e.texto)}
  else if(r.k=="p"){irCro("raxxla");PAD_TAB=r.sk;padAbre();el=busca("#padLB article",r.e.t)}
  else if(r.k=="r"){SD_AB.add(r.p.n);irCro("raxxla");el=document.querySelector(`#vCro .sonda .sdX[data-n="${+r.p.n||0}"]`);let d=el&&el.closest("details");while(d){d.open=true;d=d.parentElement&&d.parentElement.closest("details")}}
  if(!el)return;if(r.k=="s")el.querySelector(".anaP")?.setAttribute("open","");el.closest(".diasP")?.setAttribute("open","");
  setTimeout(()=>{el.style.scrollMarginTop="70px";el.scrollIntoView({block:el.offsetHeight>innerHeight*.7?"start":"center"});el.classList.remove("busVisto");void el.offsetWidth;el.classList.add("busVisto");setTimeout(()=>el.classList.remove("busVisto"),3500)},60)}
function busNot(){return[...(D.noticias||[]),...EXTRA].filter(n=>n[2]!="escucha"&&raxNotVale(n)).sort((a,b)=>b[0]-a[0])}
function busMk(s){const q=busNorm(BUS_Q.trim()),t=sinMarcas(String(s||"")).replace(/\[\[|\]\]/g,"");if(!q)return esc(t);const n=busNorm(t);
  if(n.length!=t.length)return esc(t);let o="",a=0;for(let k=n.indexOf(q);k>=0;k=n.indexOf(q,a)){o+=esc(t.slice(a,k))+`<mark class="bfMk">${esc(t.slice(k,k+q.length))}</mark>`;a=k+q.length}return o+esc(t.slice(a))}
function busTrozo(s){const q=busNorm(BUS_Q.trim()),t=sinMarcas(String(s||"")).replace(/\[\[|\]\]/g,"").replace(/\s+/g," "),k=busNorm(t).indexOf(q);if(!q||k<0)return"";
  const a=Math.max(0,k-45),b=Math.min(t.length,k+q.length+60);return`<div class="bfS">${a?"…":""}${busMk(t.slice(a,b))}${b<t.length?"…":""}</div>`}
const bfF=t=>{const d=new Date(t*1000);return`${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`};
const bfD=f=>{const[a,m,d]=String(f||"").split("-");return d?`${d}.${m}`:esc(f||"")};
const busDia=t=>new Date(t*1000).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"});
function busFecha(v){const m=String(v||"").trim().match(/^(\d{1,2})[-\/.](\d{1,2})(?:[-\/.](\d{2,4}))?$/);if(!m)return"";const d=+m[1],me=+m[2];if(!d||d>31||!me||me>12)return"";
  const h=new Date(),a=m[3]?(m[3].length==2?2000+ +m[3]:+m[3]):h.getFullYear()-(me>h.getMonth()+1?1:0);return`${a}-${String(me).padStart(2,"0")}-${String(d).padStart(2,"0")}`}
function busSitTodos(){if(typeof partesVisibles!="function")return[];const P=partesVisibles(),out=[];
  for(const f of [...new Set(P.map(p=>p.fecha))].sort().reverse()){const L=P.filter(p=>p.fecha==f),p=L.find(x=>x.modelo==(PARTE||{}).modelo)||L[0];if(p&&!p.perdido)out.push(p)}return out}
function busPinta(){const o=document.getElementById("busFS");if(!o||o.hidden)return;
  const M=BUS_M,q=M=="sis"||M=="dia"?"":BUS_Q.trim(),qn=busNorm(q),on=busActivo(),hoy=busDia(now()),t7=now()-7*86400,dia=M=="dia"?BUS_X:"";
  const ve=k=>!BUS_MODOS.includes(M)||M=={s:"sit",c:"com",t:"anu",r:"rax"}[k];   // en un listado solo sale lo suyo
  const todo=k=>!!dia||M=={s:"sit",c:"com",t:"anu",r:"rax"}[k];                  // listado: sale todo aunque no haya palabra
  const okF=d=>!d||((BUS_F!="hoy"||d==hoy)&&(BUS_F!="sem"||d>=busDia(t7))&&(!dia||d==dia));
  const N=ve("n")&&M!="sis"&&(qn||BUS_F||dia)?busNot().filter(n=>(!qn||busNorm(n[1]+" "+(n[5]||"")).includes(qn))&&okF(busDia(n[0]))&&(BUS_F!="gue"||n[2]=="conflictos")):[];
  const S=ve("s")&&(qn||todo("s"))&&BUS_F!="gue"?busSitTodos().filter(p=>(!qn||busTxt([p.titular,p.entradilla,p.puntos,p.hacer,p.oportunidad,p.raxxla]).includes(qn))&&okF(p.fecha)):[];
  const C=ve("c")&&(qn||todo("c"))&&BUS_F!="gue"?[...FIJA.map(([t,,I])=>({t,x:"",I,f:"📌",d:""})),...hemLee().map(x=>({t:x.tit,x:x.txt,I:x.I,d:busDia(x.desde),f:new Date(x.desde*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"}).replace("/",".")}))]
      .filter(c=>(!qn||busNorm(c.t+" "+c.x).includes(qn))&&(c.d?okF(c.d):!dia&&BUS_F!="gue")):[];
  const T=ve("t")&&(qn||M=="anu")&&!dia&&!BUS_F?tablonA().filter(x=>!qn||busTxt({...x.a,img:""}).includes(qn)):[];
  const B=ve("b")&&!BUS_MODOS.includes(M)&&(qn||dia)&&BUS_F!="gue"?BIT.filter(e=>(!qn||busNorm([e.titulo,e.texto,e.sistema,e.quien].join(" ")).includes(qn))&&okF(e.fecha)):[];
  const P=ve("r")&&(qn||M=="rax")&&!dia&&!BUS_F?PAD_SEC.flatMap(([k,nom])=>(PADRINO[k]||[]).map(e=>({e,k,nom}))).filter(x=>!qn||busNorm(x.e.t+" "+x.e.x).includes(qn)):[];
  const R=ve("r")&&(qn||todo("r"))&&sondaVer()&&BUS_F!="gue"?SONDA.filter(p=>(!qn||busTxt([p.senal,p.abiertas,p.cerradas,p.nuevas,p.actualizadas,p.frase,p.frecuencias]).includes(qn))&&okF(p.fecha)):[];
  BUS_R=[];const ln=(fch,tit,extra,det)=>{det.f=String(fch).replace(/<[^>]*>/g,"").split(" ")[0];BUS_R.push(det);return`<div class="bfL" data-bk="${BUS_R.length-1}" role="button" tabindex="0"><span class="bfFe">${fch}</span><span>${tit}${extra||""}</span></div>`};
  const sec=(nom,L)=>L.length?`<div class="bfH">── ${nom} ${"─".repeat(Math.max(2,20-nom.length))} ${L.length}</div>`+L.join(""):"";
  // F2: lista de sistemas (nuestros y los que salen en las noticias); al tocar uno, su expediente
  let cab="",lista="";
  if(M=="sis"){const w=busNorm(BUS_Q.trim()),txt=[...busNot().map(n=>busNorm(n[1]+" "+(n[5]||""))),...busSitTodos().map(p=>busTxt([p.titular,p.entradilla,p.puntos,p.hacer,p.oportunidad])),...BIT.map(e=>busNorm([e.titulo,e.texto,e.sistema].join(" ")))];
    const Ls=Object.values((D&&D.sistemas)||{}).filter(x=>!x.fuera&&x.inf!=null&&(!w||busNorm(x.sys).includes(w))).map(x=>({x,c:txt.filter(t=>t.includes(busNorm(x.sys))).length}))
      .sort((a,b)=>b.c-a.c||a.x.sys.localeCompare(b.x.sys));
    lista=Ls.length?`<div class="bfH">── SISTEMAS.DIR ─────── ${Ls.length}</div>`+Ls.map(({x,c})=>`<div class="bfL bfSis" data-sis="${esc(x.sys)}" role="button" tabindex="0"><span class="bfFe">${(x.inf*1).toFixed(1).padStart(5," ")}%</span><span>${busMk(x.sys)}${x.ctrl?" ★":""} <span class="bfS" style="display:inline">· ${c} ${c==1?"registro":"registros"}${x.estado&&x.estado!="None"?" · "+esc(ES[x.estado]||x.estado):""}</span></span></div>`).join("")
      :`<div class="busNo">No hay ningún sistema con «${esc(BUS_Q.trim().toUpperCase())}».</div>`}
  if(M=="exp"){const x=(D&&D.sistemas||{})[BUS_X];cab=`<div class="bfExp"><div class="busY">EXPEDIENTE · ${esc(BUS_X.toUpperCase())}</div>${x&&x.inf!=null?`<div>Influencia <b>${pct(x.inf/100)}</b>${x.ctrl?" · ★ lo controlamos":""}${x.estado&&x.estado!="None"?" · "+esc(ES[x.estado]||x.estado):""}${x.segunda?` · 2.ª ${esc(x.segunda)} ${pct((x.segunda_inf||0)/100)}`:""}</div>`:""}</div>`}
  if(M=="cmdr")cab=`<div class="bfExp"><div class="busY">EXPEDIENTE CMDR · ${esc(BUS_X.toUpperCase())}</div>${esMiem(BUS_X)?`<div>${AV(MIEM.get(BUS_X.toLowerCase().trim()),26)} 🛡 Miembro de Caballeros de Sion</div>`:`<div class="busD">No figura en la lista de miembros.</div>`}</div>`;
  if(dia)cab=`<div class="bfExp"><div class="busY">DÍA ${esc(bfD(dia))}.${dia.slice(0,4)}</div></div>`;
  const tot=N.length+S.length+C.length+T.length+B.length+P.length+R.length,fn=[(BUS_FK.find(f=>f[2]==BUS_F)||[])[1],(BUS_FK.find(f=>f[2]==M)||[])[1]].filter(Boolean).join(" + ");
  document.getElementById("bfE").innerHTML=(!on?`<div class="busD">Escribe un sistema, una facción o un CMDR. Prueba también F2, F4, F6, F8 o F9, «CMDR nombre» o una fecha como 21-12.</div>`
    :`<div>Leyendo sector 300/300 ......... <b class="busOk">OK</b></div>`+(M=="sis"?`<div>Elige un sistema para ver su expediente.</div>`:tot?`<div><b>${tot}</b> ${tot==1?"registro encontrado":"registros encontrados"}${fn?` · <b>${esc(fn.toUpperCase())}</b>`:""}</div>`:`<div class="busNo">Archivo no encontrado${q?`: «${esc(q.toUpperCase())}»`:""}. Prueba otra palabra.</div>`))
    +(BUS_AYUDA?`<div class="busD">AYUDA: escribe una palabra (sin tildes también vale). Busca en las noticias (también en «ver resumen»), los SITREP, el tablón, los comunicados, la bitácora, el cuaderno del Padrino y los partes de la sonda. De noticias, las últimas 300.<br>F2 sistemas y su expediente · F3 solo hoy · F4 todos los SITREP · F5 última semana · F6 comunicados · F7 guerras · F8 anuncios del tablón · F9 RAXXLA · F10 o ESC salir.<br>Órdenes (escribe y pulsa INTRO): CMDR nombre · una fecha (21-12) · HOY · SEMANA · SALIR. Toca una línea para leerla entera.</div>`:"");
  document.querySelectorAll("#busFS [data-fk]").forEach(b=>b.classList.toggle("on",BUS_F==b.dataset.fk||BUS_M==b.dataset.fk||(b.dataset.fk=="sis"&&M=="exp")||(b.dataset.fk=="ayuda"&&BUS_AYUDA)));
  const lbl=document.querySelector("#busFS .busL .busY:last-of-type");if(lbl)lbl.textContent=M=="sis"?"SISTEMA":M=="exp"?"EXPEDIENTE":M=="cmdr"?"CMDR":M=="dia"?"FECHA":"BUSCAR";
  document.getElementById("bfR").innerHTML=!on?"":cab+lista+sec("NOTICIAS.NOT",N.map(n=>ln(bfF(n[0]),busMk(n[1]),qn&&!busNorm(n[1]).includes(qn)?busTrozo(n[5]):"",{k:"n",n})))
    +sec("SITREP.LOG",S.map(p=>ln(bfD(p.fecha),busMk(p.titular),qn&&!busTxt(p.titular).includes(qn)?busTrozo([p.entradilla,...(p.puntos||[]).map(x=>x.titulo+": "+x.texto),p.hacer,p.oportunidad].flat().join(" · ")):"",{k:"s",p})))
    +sec("COMUNICA.TXT",C.map(c=>ln(c.f,busMk(c.t),qn&&!busNorm(c.t).includes(qn)?busTrozo(c.x):"",{k:"c",c})))
    +sec("TABLON.DAT",T.map(x=>ln("🗒",busMk(x.a.t),"",{k:"t",i:x.i})))
    +sec("BITACORA.LOG",B.map(e=>ln(bfD(e.fecha),busMk(e.titulo||e.texto.slice(0,80)),"",{k:"b",e})))
    +sec("PADRINO.PAD",P.map(x=>ln("📓",busMk(x.e.t),qn&&!busNorm(x.e.t).includes(qn)?busTrozo(x.e.x):`<span class="bfS">${esc(x.nom)}</span>`,{k:"p",sk:x.k,e:x.e,nom:x.nom})))
    +sec("SONDA.LOG",R.map(p=>ln(bfD(p.fecha),`📡 Transmisión N.º ${String(p.n||0).padStart(3,"0")}`,p.senal?`<span class="bfS">${busMk(String(p.senal).slice(0,110))}${String(p.senal).length>110?"…":""}</span>`:"",{k:"r",p})))
    +(tot?`<div class="busD" style="margin:10px 0">Toca una línea para leerla entera.</div>`:"")}
function busDet(r){const ng=negritas;if(r.k=="n")return`<div>${ng(r.n[1])}</div>${r.n[5]?`<div class="bfT2">${ng(r.n[5]).replace(/\n/g,"<br>")}</div>`:""}`;
  if(r.k=="s")return parteCuerpo(r.p);if(r.k=="c")return`<div><b>${ng(r.c.t)}</b></div>${fijImg(r.c.I)}${r.c.x?`<div class="bfT2">${ng(r.c.x).replace(/\n/g,"<br>")}</div>`:""}`;
  if(r.k=="t")return anuncioHTML([{...ANUN[r.i],img:""}],0);if(r.k=="p")return`<div class="bfT2">📓 ${esc(r.nom)}</div><div><b>${negritas(r.e.t)}</b></div><div>${padTexto(r.e.x)}</div>`;if(r.k=="r")return`<section class="sonda">${sdPagina(r.p)}</section>`;if(r.k=="b")return`<div><b>${ng(r.e.titulo||"")}</b>${r.e.sistema?` · ${esc(r.e.sistema)}`:""}</div><div class="bfT2">${ng(r.e.texto||"").replace(/\n/g,"<br>")}</div>`;return""}
// v2.46: qué filtros valen con cada listado; si no casan, manda la última tecla (antes daban siempre «Archivo no encontrado»)
const busCasan=(m,f)=>!f||!BUS_MODOS.includes(m)||(m=="sit"||m=="com")&&f!="gue";
function busTecla(c){if(c=="salir")return busCierra();if(BUS_V)busAtras();if(c=="ayuda")BUS_AYUDA=!BUS_AYUDA;
  else if(BUS_MODOS.includes(c)){const sal=BUS_M==c||(c=="sis"&&BUS_M=="exp");if(BUS_M=="exp"||BUS_M=="cmdr"||BUS_M=="dia"||c=="sis"){BUS_Q="";const i=document.getElementById("busQ");if(i)i.value=""}BUS_M=sal?"":c;BUS_X="";if(!busCasan(BUS_M,BUS_F))BUS_F=""}
  else{BUS_F=BUS_F==c?"":c;if(!busCasan(BUS_M,BUS_F))BUS_M=""}document.getElementById("bfR")&&(document.getElementById("bfR").scrollTop=0);busPinta();document.getElementById("busQ")?.focus({preventScroll:true})}
function busAbre(){let o=document.getElementById("busFS");
  if(!o){o=document.createElement("div");o.id="busFS";o.setAttribute("role","dialog");o.setAttribute("aria-label","Buscador de La Crónica");
    o.innerHTML=`<div class="bfTop"><span>HEMEROTECA DE LA CRÓNICA</span><button type="button" class="bfX" aria-label="Cerrar el buscador">[X]</button></div>
<div class="bfC"><div class="busD">Amiga OS 3.1 · 2 MB CHIP RAM · NOTICIAS.NOT</div><label class="busL"><span class="busY">1.CRONICA:&gt;</span> <span class="busY">BUSCAR</span><input id="busQ" type="text" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-label="Buscar en La Crónica"></label><div id="bfE"></div></div>
<div id="bfR"></div><div id="bfV" hidden></div><div class="busK bfK">${BUS_FK.map(([k,n,c])=>`<button type="button" data-fk="${c}"><b>${k}</b>${n}</button>`).join("")}</div>`;
    document.body.appendChild(o);const i=o.querySelector("#busQ");
    i.oninput=()=>{if(BUS_V)busAtras();BUS_Q=i.value;if(BUS_M=="exp"||BUS_M=="cmdr"||BUS_M=="dia"){BUS_M="";BUS_X=""}busPinta()};
    i.onkeydown=e=>{
      if(e.key=="Enter"){e.preventDefault();const v=i.value.trim(),m={ayuda:"ayuda",help:"ayuda",hoy:"hoy",semana:"sem",guerras:"gue",guerra:"gue",salir:"salir",cls:"salir",exit:"salir",sistemas:"sis",sitrep:"sit",comunicados:"com",anuncios:"anu",tablon:"anu",raxxla:"rax"}[busNorm(v)];
        if(m){i.value="";BUS_Q="";busTecla(m);return}
        const c=v.match(/^cmdr\s+(.+)$/i);if(c){BUS_M="cmdr";BUS_X=c[1].trim();BUS_Q=BUS_X;i.value=BUS_X;busPinta();i.blur();return}
        const f=busFecha(v);if(f){BUS_M="dia";BUS_X=f;BUS_Q="";busPinta();i.blur();return}
        if(BUS_M=="sis"){const L=document.querySelectorAll("#bfR .bfSis");if(L.length==1){L[0].click();return}}i.blur()}};
    o.onclick=e=>{if(e.target.closest(".bfX"))return busCierra();const f=e.target.closest("[data-fk]");if(f)return busTecla(f.dataset.fk);
      if(e.target.closest(".bfVol"))return busAtras();if(e.target.closest(".bfVer")){const r=BUS_V&&BUS_R[BUS_V.i];if(r)busIr(r);return}
      const sy=e.target.closest(".bfSis");if(sy){BUS_M="exp";BUS_X=sy.dataset.sis;BUS_Q=BUS_X;i.value=BUS_X;document.getElementById("bfR").scrollTop=0;busPinta();i.focus({preventScroll:true});return}
      const l=e.target.closest(".bfL");if(l)busVer(+l.dataset.bk)};
    o.onkeydown=e=>{const fk=BUS_FK.find(f=>f[0]==e.key);if(fk){e.preventDefault();busTecla(fk[2]);return}if(e.key=="Escape"){e.preventDefault();BUS_V?busAtras():busCierra()}else if(e.key=="Enter"&&e.target.classList.contains("bfL")){e.preventDefault();e.target.click()}}}
  o.hidden=false;document.body.classList.add("busOn");const i=o.querySelector("#busQ");i.value=BUS_Q;busPinta();setTimeout(()=>i.focus({preventScroll:true}),30)}
function busCierra(){if(BUS_V){const v=history.state&&history.state.bfV;busVolver();if(v)history.back()}const o=document.getElementById("busFS");if(o)o.hidden=true;document.body.classList.remove("busOn");BUS_Q="";BUS_F="";BUS_M="";BUS_X="";BUS_AYUDA=false}
function busMarca(v){const q=busNorm(BUS_Q.trim());if(!q)return;
  const W=document.createTreeWalker(v,NodeFilter.SHOW_TEXT),T=[];while(W.nextNode())T.push(W.currentNode);
  for(const t of T){const n=busNorm(t.data);let k=n.indexOf(q);if(k<0||n.length!=t.data.length)continue;
    const f=document.createDocumentFragment(),s=t.data;let a=0;
    for(;k>=0;k=n.indexOf(q,k+q.length)){f.append(s.slice(a,k));const m=document.createElement("mark");m.className="bfMk";m.textContent=s.slice(k,k+q.length);f.append(m);a=k+q.length}
    f.append(s.slice(a));t.replaceWith(f)}}
document.getElementById("vCro").addEventListener("toggle",e=>{const c=e.target.classList;if(c.contains("anaP"))ANA_AB=e.target.open;else if(c.contains("diasP"))DIAS_AB=e.target.open},true);
document.getElementById("vCro").onclick=e=>{const b=e.target.closest(".csec button,.raxR,.padAv,.parRax,.sdAv,.exAv");if(b&&typeof menuAbre=="function")menuAbre(false);if(b&&b.classList.contains("padAv")){CS="raxxla";pintaCro();scrollTo(0,0);padAbre();return}if(b){CS=b.dataset.c;pintaCro();if(b.classList.contains("raxR")||b.classList.contains("sdAv")||b.classList.contains("exAv"))scrollTo(0,0);return}
  const nv=e.target.closest("[data-nvm],[data-nvir],[data-nvcmp]");   // v2.58
  if(nv){const d=nv.dataset;if(d.nvm)NAV_M=d.nvm;else if(d.nvir){NAV=d.nvir;NAV_M="cat"}else{[NAV,NAV2]=d.nvcmp.split(",");NAV_M="cmp"}NAV_TODO=false;navGuarda();pintaCro();
    if(d.nvm)document.querySelector(`.nvT [data-nvm="${NAV_M}"]`)?.focus();else document.querySelector(".nvT")?.scrollIntoView({block:"center"});return}
  if(e.target.closest("[data-nvnt]")){NAV_NT=!NAV_NT;pintaCro();return}   // v2.60
  if(e.target.closest("[data-nvtodo]")){NAV_TODO=!NAV_TODO;pintaCro();return}
  const ig=e.target.closest("[data-ing]");if(ig){ING_V=ig.dataset.ing;ING_P=ING_V=="p";ING_Q=ig.dataset.q||"";pintaCro();if(ING_Q)document.querySelector(".igP").scrollIntoView();return}   // v2.69
  if(e.target.closest("[data-cmtodo]")){COD_TODO=!COD_TODO;pintaCro();return}   // v2.55
  if(e.target.id=="croTodo"){CRO_TODO=true;pintaCro();return}
  if(e.target.closest(".busLz")){busAbre();return}   // v2.42
  const pm=e.target.closest("[data-pm]");if(pm){vzCierra();PARTE_M=pm.dataset.pm;pintaCro();return}
  const pa=e.target.closest("[data-pa]");if(pa){PARTE_ANT=PARTE_ANT==pa.dataset.pa?"":pa.dataset.pa;pintaCro();return}
  const n=e.target.closest("[data-s]");if(n&&(D.sistemas||{})[n.dataset.s])abreFicha(n.dataset.s)};

// ---------- v2.55: tres hojas nuevas: 🚀 El concesionario, 🌿 Cuaderno de campo y 🔭 La excursión de la semana ----------
const HOJAS=new Set(["naves","ingenieros","campo","excursion"]);
const DAT_RAW="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/";
const hjCab=(t,s)=>`<div class="hjT"><b>${t}</b><i>${s}</i></div>`,al=v=>c1(v)+" al",lej=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const posDe=n=>((D.sistemas||{})[n]||{}).pos||null;
// --- 🚀 El concesionario: naves que venden nuestras estaciones (escucha: estaciones › naves, naves_t). Símbolo del juego en minúsculas -> [nombre, frase]
const NAVES={sidewinder:["Sidewinder","Todos empezamos aquí. Algunos volvemos."],eagle:["Eagle","Pequeña, rápida y con muy mal café."],hauler:["Hauler","Fea no: discreta."],adder:["Adder","Poca nave, mucho cariño."],
 viper:["Viper Mk III","Llega antes que las preguntas."],viper_mkiv:["Viper Mk IV","Como la Mk III, pero ha desayunado."],cobramkiii:["Cobra Mk III","Un clásico. Su abuelo tuvo una."],cobramkiv:["Cobra Mk IV","Rara de ver. Por algo será."],cobramkv:["Cobra Mk V","El clásico, con todo lo que le faltaba."],
 type6:["Type-6 Transporter","Un camión honrado."],type7:["Type-7 Transporter","No cabe en los puestos. No insista."],type8:["Type-8 Transporter","Carga, corre y no protesta."],type9:["Type-9 Heavy","Gira. Con tiempo, pero gira."],type9_military:["Type-10 Defender","Una vaca con cañones."],
 lakonminer:["Type-11 Prospector","Para quien ve una roca y ve dinero."],dolphin:["Dolphin","El crucero de bolsillo."],orca:["Orca","Para pasajeros que miran por encima del hombro."],belugaliner:["Beluga Liner","Piscina no lleva. Preguntamos."],
 asp:["Asp Explorer","Las mejores vistas del catálogo."],asp_scout:["Asp Scout","La hermana de la Asp. Trátela con cariño."],diamondback:["Diamondback Scout","Fría, pequeña y sigilosa."],diamondbackxl:["Diamondback Explorer","Lejos, barato y sin calentarse."],
 mandalay:["Mandalay","Para irse lejos y volver con clase."],explorer_nx:["Caspian Explorer","Avise en casa: puede tardar."],vulture:["Vulture","Dos cañones enormes y poca paciencia."],ferdelance:["Fer-de-Lance","Elegante hasta que dispara."],mamba:["Mamba","Corre en línea recta. Lo demás es opcional."],
 federation_dropship:["Federal Dropship","Entra sin llamar."],federation_dropship_mkii:["Federal Assault Ship","El Dropship, pero enfadado."],federation_gunship:["Federal Gunship","Más cañones que ventanas."],federation_corvette:["Federal Corvette","Si tiene que preguntar el precio…"],
 empire_eagle:["Imperial Eagle","La Eagle, de etiqueta."],empire_courier:["Imperial Courier","Guapa y lo sabe."],empire_trader:["Imperial Clipper","Un yate con prisa."],cutter:["Imperial Cutter","Frena la semana que viene."],
 python:["Python","Hace de todo y casi todo bien."],python_nx:["Python Mk II","Dejó la carga y se apuntó al gimnasio."],krait_mkii:["Krait Mk II","La navaja suiza, con dientes."],krait_light:["Krait Phantom","Una Krait a dieta."],
 independant_trader:["Keelback","Un camión que se defiende."],anaconda:["Anaconda","La reina del catálogo desde siempre."],anacondamkii:["Anaconda Mk II","No la venda con prisas. Hay precedentes."],
 typex:["Alliance Chieftain","Baila mejor que usted."],typex_2:["Alliance Crusader","La Chieftain, con más amigos a bordo."],typex_3:["Alliance Challenger","Aguanta lo que le echen."],corsair:["Corsair","Papeles en regla. Más o menos."],
 panthermkii:["Panther Clipper Mk II","Cabe todo. Aparcarla ya es cosa suya."],smallcombat01_nx:["Kestrel Mk II","Pequeña, pero muerde."],mediumtransport01:["Lynx Highliner","Pasajeros al fondo, por favor."],mediumsmuggler01:["Copperhead","No le preguntaremos para qué la quiere."]};
const navNom=k=>(NAVES[k]||[k])[0],NAV_VIEJO=14*86400;
let NAV="panthermkii",NAV_D="Catun",NAV_TODO=false;try{NAV=localStorage.getItem("cdsn_nave")||NAV;NAV_D=localStorage.getItem("cdsn_nave_d")||NAV_D}catch(e){}
// estaciones terminadas de CDSN, una por id de mercado (si cambió de nombre, vale la más nueva)
function navEst(){const M=new Map();for(const s of Object.values(D.sistemas||{})){if(s.fuera||!s.pos)continue;
    for(const[n,e]of Object.entries(s.estaciones||{})){if(e.f!=FAC||/Construction/.test(n+(e.tipo||"")))continue;const k=e.mid||s.sys+"/"+n,o=M.get(k);if(!o||(o.e.t||0)<(e.t||0))M.set(k,{s,n,e})}}
  return[...M.values()]}
const navPad=p=>!p?"plataforma sin dato":p.Large>0?"plataforma grande":p.Medium>0?"plataforma mediana":"solo plataforma pequeña";
// v2.57: ficha de cada nave. Datos aproximados de Coriolis (https://github.com/EDCD/coriolis-data, abril de 2026); el juego es de Frontier Developments.
// nave: [fabricante, precio con el equipo de serie, plataforma 1-3, velocidad, turbo, escudo y blindaje de base, carga máxima (todo bodegas, sin escudo), asientos, armas "enormes grandes medianas pequeñas",
//  v2.58: salto estimado (motor SCO de clase A, equipo ligero, vacía y sin escudo), giro en º/s, plazas en camarotes económicos, 1 = admite camarotes de lujo]
const FIC_FAB=["Zorgon Peterson", "Faulcon DeLacy", "Lakon", "Saud Kruger", "Gutamaya", "Core Dynamics"],FIC={
 adder:[0,87808,1,220,320,60,90,30,2,"0012",34.3,38,12,0],anaconda:[1,146969451,3,180,240,350,525,470,4,"1322",35.3,25,202,0],asp:[2,6661154,2,250,340,140,210,130,2,"0024",40.2,38,64,0],asp_scout:[2,3961154,2,220,300,120,180,74,2,"0022",35.4,40,36,0],
 belugaliner:[3,84532764,3,200,280,280,280,370,4,"0050",31.5,25,184,1],cobramkiii:[1,349718,1,280,400,80,120,64,2,"0022",30.9,40,30,0],cobramkiv:[1,764720,1,200,300,120,120,92,2,"0023",27.0,30,44,0],cobramkv:[1,1989461,1,291,412,160,180,110,3,"0032",35.8,46,54,0],
 corsair:[4,79304750,2,280,355,235,270,318,2,"0330",33.4,26,158,0],diamondback:[2,564329,1,280,380,120,120,32,1,"0022",32.8,42,14,0],diamondbackxl:[2,1894760,1,260,340,150,150,60,1,"0120",45.0,35,28,0],dolphin:[3,1337323,1,250,350,110,110,88,1,"0002",37.0,30,42,1],
 eagle:[5,44800,1,240,350,60,40,20,1,"0003",27.2,50,6,0],empire_eagle:[4,110830,1,300,400,80,60,20,1,"0012",26.8,40,6,0],explorer_nx:[0,194861290,3,210,290,500,345,434,4,"0160",44.6,30,182,0],federation_corvette:[5,187969450,3,200,260,555,370,618,4,"2122",20.3,28,212,0],
 federation_dropship:[5,14314210,2,180,300,200,300,166,2,"0140",20.4,30,82,0],federation_dropship_mkii:[5,19814210,2,210,350,200,300,98,2,"0220",24.0,38,48,0],federation_gunship:[5,35814210,2,170,280,250,350,170,2,"0142",19.8,25,84,0],ferdelance:[0,51567040,2,260,350,300,225,72,2,"1040",20.6,38,34,0],
 hauler:[0,52720,1,200,300,50,100,26,1,"0001",41.8,36,10,0],independant_trader:[2,3126154,2,200,300,135,270,98,2,"0022",31.3,27,48,0],krait_light:[1,37472252,2,250,350,200,180,190,2,"0220",34.3,26,94,0],krait_mkii:[1,45814205,2,240,330,220,220,230,3,"0320",30.4,26,114,0],
 lakonminer:[2,67861850,2,272,367,275,350,288,3,"0013",33.5,25,142,0],mamba:[0,55867040,2,310,380,270,230,66,2,"1202",20.6,27,32,0],mandalay:[0,17639220,2,280,350,220,230,154,2,"0042",46.5,35,74,0],orca:[3,48539887,3,300,380,220,220,194,2,"0120",36.9,25,96,1],
 panthermkii:[0,301348586,3,181,250,350,620,1238,4,"0244",25.2,18,202,0],python:[1,56978179,2,230,300,260,260,294,2,"0320",28.5,29,146,0],python_nx:[1,67527359,2,256,345,335,280,96,2,"0420",25.3,38,46,0],sidewinder:[1,32000,1,220,320,40,60,16,1,"0002",27.4,42,4,0],
 smallcombat01_nx:[5,14273820,1,271,360,225,70,70,1,"0302",28.0,51,34,0],type6:[2,1045945,2,220,350,90,180,114,1,"0002",36.0,30,56,0],type7:[2,17472252,3,180,300,155,340,310,1,"0004",33.8,22,154,0],type8:[2,38453970,2,200,340,228,440,406,1,"0015",30.2,28,170,0],
 type9:[2,76555842,3,130,200,240,480,790,4,"0032",24.6,20,170,0],type9_military:[2,124755342,3,179,219,320,580,534,4,"0432",25.9,20,138,0],typex:[2,19382252,2,230,330,200,280,122,2,"0213",27.9,39,60,0],typex_2:[2,22866341,2,180,300,200,300,122,4,"0123",23.2,32,60,0],
 typex_3:[2,30472252,2,204,310,220,300,154,2,"0133",25.3,32,76,0],viper:[1,142931,1,320,400,105,70,26,1,"0022",25.7,35,10,0],viper_mkiv:[1,437931,1,270,340,150,150,54,1,"0022",29.6,30,24,0],vulture:[5,4925615,1,210,340,240,160,60,2,"0200",23.8,42,26,0]};
const FIC_MAX=[3,4,5,6,7].map(i=>Math.max(...Object.values(FIC).map(f=>f[i])));
const navN=x=>x.toLocaleString("es-ES",{useGrouping:"always"});
const navArmas=f=>[...f[9]].map((x,i)=>+x?`<span class="fiA">${x} ${["enorme","grande","mediana","pequeña"][i]}${x>1?"s":""}</span>`:"").filter(Boolean).join(", ");
function fichaNave(k){const f=FIC[k];if(!f)return`<div class="fiT fiX">Ficha en camino: el fabricante aún no ha soltado los números.</div>`;
  const n=navN,A=navArmas(f);
  const B=["Velocidad","Turbo","Escudo","Blindaje","Carga"].map((t,i)=>`<div class="fiB"><span>${t}</span><i aria-hidden="true"><b style="width:${Math.round(100*f[i+3]/FIC_MAX[i])}%"></b></i><em>${n(f[i+3])}${["&nbsp;m/s","&nbsp;m/s","","","&nbsp;t"][i]}</em></div>`).join("");
  return`<div class="fiP">≈ ${n(f[1])} CR</div><div class="fiN">${esc(FIC_FAB[f[0]])} · con el equipo de serie</div><div class="fiT"><div class="fiV">⚠ Datos aproximados: en el juego pueden variar</div>${B}
  <div class="fiL"><span>Plataforma</span><b>${["","pequeña","mediana","grande"][f[2]]}</b><span>Tripulación</span><b>${f[8]} asiento${f[8]>1?"s":""}</b><span>Armas</span><b>${A||"ninguna"}</b></div></div>`}
// ---------- v2.58: comparador y «¿Cuál me compro?» ----------
const NAV_ACT={carga:["📦 Llevar carga","Metros cúbicos, jefe. Lo demás es adorno."],combate:["⚔ Combate","Los arañazos no entran en la garantía."],explora:["🔭 Explorar","Llévese bocadillo. Y vuelva, que me debe la cuota."],mina:["⛏ Minería","Usted pone el pico; yo, la factura."],pasaje:["🧳 Pasajeros","Sonría: le van a poner nota."],todo:["🧰 Un poco de todo","Para indecisos tengo un catálogo entero."]};
const NAV_PRE=[[1e6,"1 millón"],[5e6,"5 millones"],[2e7,"20 millones"],[5e7,"50 millones"],[1e8,"100 millones"],[2e8,"200 millones"],[0,"Sin límite"]];
let NAV_M="cat",NAV2="mandalay",NAV_P=5e7,NAV_A="carga",NAV_PL=3;
try{const j=JSON.parse(localStorage.getItem("cdsn_nave_op")||"{}");NAV2=j.b||NAV2;if(NAV_PRE.some(x=>x[0]===j.p))NAV_P=j.p;if(Object.hasOwn(NAV_ACT,j.a||""))NAV_A=j.a;if([1,2,3].includes(j.pl))NAV_PL=j.pl;setTimeout(()=>{if(Object.hasOwn(TAL_ACT,j.ta||""))NAV_TA=j.ta;if(j.tb=="a")NAV_TB="a"})}catch(e){}
// estaciones que venden una nave: primero las listas recientes, y de más cerca a más lejos
const navLista=(X,P)=>X.map(x=>({...x,d:P?lej(P,x.s.pos):null,v:now()-(x.e.naves_t||0)>NAV_VIEJO})).sort((a,b)=>a.v-b.v||(a.d||0)-(b.d||0)||(a.e.ls||0)-(b.e.ls||0));
const navSitio=x=>`<b>${esc(x.n)}</b><button class="cp" data-cp="${esc(x.s.sys)}" title="Copiar sistema" aria-label="Copiar ${esc(x.s.sys)}">⧉</button><br><span class="avs" data-s="${esc(x.s.sys)}">${esc(x.s.sys)}</span>${x.d!=null?`<br>${x.d<.05?"aquí mismo":"a "+al(x.d)}`:""}${x.v?` · <span class="nvV">visto hace ${hace(x.e.naves_t)}</span>`:""}`;
// [nombre, valor, texto, gana el menor]
const NAV_FILAS=[["Precio",f=>f[1],f=>"≈ "+navN(f[1])+" CR",1],["Salto",f=>f[10],f=>"≈ "+Math.round(f[10])+" al"],["Carga",f=>f[7],f=>navN(f[7])+" t"],["Velocidad",f=>f[3],f=>f[3]+" m/s"],["Turbo",f=>f[4],f=>f[4]+" m/s"],["Giro",f=>f[11],f=>f[11]+" º/s"],["Escudo",f=>f[5],f=>f[5]],["Blindaje",f=>f[6],f=>f[6]],["Pasajeros",f=>f[12],f=>f[12]+(f[13]?" ★":"")],["Asientos",f=>f[8],f=>f[8]],["Plataforma",null,f=>["","pequeña","mediana","grande"][f[2]]],["Armas",null,navArmas]];
function navCompara(a,b,C,P){const A=FIC[a],B=FIC[b],N=[a,b].map(k=>navLista(C.get(k),P)[0]);
  return`<div class="fiV">⚠ Datos aproximados: en el juego pueden variar</div><table class="nvC"><thead><tr><td></td><th scope="col">${esc(navNom(a))}</th><th scope="col">${esc(navNom(b))}</th></tr></thead><tbody>
  ${NAV_FILAS.map(([t,v,x,m])=>{const d=v&&A&&B?(v(A)-v(B))*(m?-1:1):0,c=(f,g)=>`<td${g?' class="gana"':""}>${f?x(f)+(g?'<span aria-label="gana"> ✔</span>':""):"—"}</td>`;return`<tr><th scope="row">${t}</th>${c(A,d>0)}${c(B,d<0)}</tr>`}).join("")}
  <tr><th scope="row">Dónde</th>${N.map(x=>`<td>${navSitio(x)}</td>`).join("")}</tr></tbody></table>
  ${A&&B?"":`<p class="hjS">Ficha en camino: de ${[a,b].filter(k=>!FIC[k]).map(k=>esc(navNom(k))).join(" y ")} aún no hay números.</p>`}`}
// nota de cada nave para una actividad (criterio nuestro, no del juego); null = no se propone
const NAV_COMB=new Set("sidewinder eagle empire_eagle empire_courier viper viper_mkiv cobramkiii cobramkv vulture smallcombat01_nx diamondback typex typex_2 typex_3 federation_dropship_mkii federation_gunship federation_dropship ferdelance mamba krait_mkii python python_nx corsair anaconda federation_corvette cutter type9_military".split(" ")),
  NAV_MINA=new Set("adder cobramkiii cobramkiv cobramkv independant_trader asp type6 type7 type8 type9 type9_military lakonminer krait_mkii krait_light python corsair anaconda cutter panthermkii".split(" ")),
  NAV_PASA=new Set("hauler adder cobramkiii cobramkiv cobramkv dolphin orca belugaliner type6 type7 type8 type9 asp mandalay krait_mkii krait_light python corsair anaconda cutter".split(" "));
const navFue=f=>[...f[9]].reduce((t,n,i)=>t+n*[6.5,4,2,1][i],0);
function navNota(k,a){const f=FIC[k];if(a=="carga")return/^federation/.test(k)?null:f[7];if(a=="explora")return f[10];if(a=="pasaje")return NAV_PASA.has(k)?f[12]*(f[13]?1.5:1):null;
  if(a=="combate")return NAV_COMB.has(k)?navFue(f)/20+f[5]/500+f[6]/600+f[11]/50:null;
  if(a=="mina")return!NAV_MINA.has(k)?null:Math.min(f[7],350)/350+Math.min(navFue(f),12)/40+(k=="lakonminer"?1:0);
  return Math.cbrt(Math.min(f[7],400)/400*Math.min(f[10],45)/45*Math.min(navFue(f),20)/20)+f[5]/2500}
const navPorque=(k,a)=>{const f=FIC[k],s="salta unos "+Math.round(f[10])+" al";return a=="carga"?`Le caben ${navN(f[7])} t y ${s}.`:a=="explora"?`S${s.slice(1)} y corre a ${f[3]} m/s.`:a=="pasaje"?`${f[12]} plazas${f[13]?" y admite camarotes de lujo":""}; ${s}.`:a=="combate"?`Escudo ${f[5]}, blindaje ${f[6]} y gira a ${f[11]} º/s. Armas: ${navArmas(f)}.`:a=="mina"?`${k=="lakonminer"?"Nació para esto. ":""}Bodega de hasta ${navN(f[7])} t. Armas: ${navArmas(f)}.`:`${navN(f[7])} t de carga, ${s}. Armas: ${navArmas(f)}.`};
function navConsejo(C,P){const R=[...C.keys()].filter(k=>FIC[k]&&(!NAV_P||FIC[k][1]<=NAV_P)&&FIC[k][2]<=NAV_PL).map(k=>[k,navNota(k,NAV_A)]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]||FIC[a[0]][1]-FIC[b[0]][1]).slice(0,3).map(x=>x[0]);
  if(!R.length)return`<p class="hjS">«Con eso, jefe, le puedo vender un póster.» Prueba con más presupuesto u otra plataforma.</p>`;
  return`<div class="fiV">⚠ Datos aproximados: en el juego pueden variar</div>`+R.map((k,i)=>{const f=FIC[k],x=navLista(C.get(k),P)[0];return`<div class="nvG"><div class="nvGt"><b>${["🥇","🥈","🥉"][i]} ${esc(navNom(k))}</b><span>≈ ${navN(f[1])} CR</span></div><p>${navPorque(k,NAV_A)}${NAV_P?` Te sobran ${navN(NAV_P-f[1])} CR para equiparla.`:""}</p><div class="nvGs">🛬 ${navSitio(x)}</div><button class="hjB" data-nvir="${esc(k)}">Ver su ficha</button></div>`}).join("")+(R[1]?`<button class="hjB" data-nvcmp="${esc(R[0]+","+R[1])}">⚖ Comparar las dos primeras</button>`:"")}
// ---------- v2.60: 🔧 Taller (equipo sugerido y coste real) y 🔔 Novedades (cambios del astillero y nave de la semana) ----------
// taller.json lo escribe tools/taller.py con los datos de Coriolis; astillero.json, tools/astillero.py de cdsn-datos
let TAL=null,AST=null,NAV_X={},NAV_TA="explora",NAV_TB="b",NAV_NT=false;
function navCarga(q,u,f){const x=NAV_X[q]||(NAV_X[q]={t:0});if(x.c||Date.now()-x.t<10*60e3)return;x.c=true;
  fresco(u).then(r=>r.ok?r.json():null).then(j=>{if(j)f(j)}).catch(()=>{}).finally(()=>{x.c=false;x.t=Date.now();x.fin=true;if(VACT=="cro"&&CS=="naves"&&NAV_M==q)pintaCro()})}
const TAL_ACT={explora:"🔭 Explorar",carga:"📦 Llevar carga",mina:"⛏ Minería",combate:"⚔ Combate"},TAL_BASE=new Set(["Planta de energía","Propulsores","Motor de salto SCO","Soporte vital","Distribuidor","Sensores","Depósito"]);
const talE=(k,a,n)=>{const N=TAL.naves[k],e=N.e[a][n],eq=e.m.reduce((t,x)=>t+TAL.mods[x[1]][2],0),tot=N.casco+eq;return{...e,casco:N.casco,eq,tot,seg:Math.round(tot*.05)}};
const talPide=k=>{const N=TAL&&TAL.naves[k];return N?Object.keys(TAL_ACT).filter(a=>N.e[a]):[]};
// la nave montada, en el formato que admiten Coriolis y EDSY (SLEF: un «Loadout» del diario del juego)
// EDSY coloca los huecos por tamaño, no por nombre: en el Type-11 hay que nombrarle también los dos huecos reservados que van vacíos
function talSlef(k,a,n,edsy){const N=TAL.naves[k],M=N.e[a][n].m,vac=edsy&&k=="lakonminer"?[...M.some(x=>/^Limpet/.test(x[0]))?[]:[{Slot:"LimpetController05_Size5"}],{Slot:"FighterBay06_Size5"}]:[];return JSON.stringify([{header:{appName:"CDSN",appVersion:VERSION.slice(1)},data:{event:"Loadout",Ship:N.fd,ShipName:"",ShipIdent:"",
  Modules:[{Slot:"Armour",Item:N.fd+(N.fd=="Explorer_NX"?"_Armour_Grade1_Default":"_Armour_Grade1"),On:true,Priority:0},...M.map(([h,i])=>({Slot:h,Item:TAL.mods[i][3],On:true,Priority:0})),...vac]}}])}
async function talEnlaces(k,a,n){const A=[...document.querySelectorAll("[data-tal]")];if(!A.length||!window.CompressionStream)return;
  for(const x of A){const ed=x.dataset.tal=="edsy",b=new Uint8Array(await new Response(new Blob([talSlef(k,a,n,ed)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
    x.href=(ed?"https://edsy.org/#/I=":"https://coriolis.io/import?data=")+btoa(String.fromCharCode(...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=/g,"")}}
function navTaller(K,sel,op,C,P,fuen){navCarga("tal","taller.json",j=>{TAL=j});
  if(!TAL)return`<div class="hjP"><div class="hjK">— TALLER —</div><p class="hjS">${NAV_X.tal.fin?"El taller está cerrado ahora mismo. Prueba en un rato.":"Abriendo el taller…"}</p></div>`;
  const T=K.filter(x=>talPide(x).length),k=T.includes(NAV)?NAV:T.includes("panthermkii")?"panthermkii":T[0];if(!k)return`<div class="hjP"><p class="hjS">No hay naves que montar.</p></div>`;
  const A=talPide(k),a=A.includes(NAV_TA)?NAV_TA:A[0],n=NAV_TB,e=talE(k,a,n),o=talE(k,a,n=="b"?"a":"b"),M=new Map();
  for(const[,i]of e.m)M.set(i,(M.get(i)||0)+1);
  const F=[...M].sort((x,y)=>TAL.mods[y[0]][2]*y[1]-TAL.mods[x[0]][2]*x[1]),fila=([i,c])=>{const m=TAL.mods[i];return`<tr><td>${esc(m[0])}${c>1?" ×"+c:""}</td><td>${esc(m[1])}</td><td>${navN(m[2]*c)}</td></tr>`};
  const [B,R]=[F.filter(x=>TAL_BASE.has(TAL.mods[x[0]][0])),F.filter(x=>!TAL_BASE.has(TAL.mods[x[0]][0]))],caro=TAL.mods[F[0][0]],min=e.tot+e.seg,sob=NAV_P-min,x=navLista(C.get(k),P)[0],NB={b:"básico",a:"bueno"};
  setTimeout(()=>talEnlaces(k,a,n).catch(()=>{}));
  return`<div class="hjP"><div class="hjK">— TALLER —</div><div class="hjH">${esc(navNom(k))}</div><div class="hjS">«El precio del cartel era solo para que entrara.»</div>
  <div class="nvS">${sel("Nave","navSel",op(T,k,navNom))}${sel("Para","talAct",op(A,a,x=>TAL_ACT[x]))}${sel("Equipo","talNiv",op(["b","a"],n,x=>x=="b"?"Básico":"Bueno"))}${sel("Tengo","navPre",NAV_PRE.map(([v,t])=>`<option value="${v}"${v===NAV_P?" selected":""}>${v?t:"No lo digo"}</option>`).join(""))}</div>
  <div class="fiV">⚠ Datos aproximados: en el juego pueden variar</div>
  <table class="taM"><tbody><tr><td colspan="2">La nave pelada</td><td>${navN(e.casco)}</td></tr><tr><td colspan="2">Equipo ${NB[n]}</td><td>${navN(e.eq)}</td></tr><tr class="taT"><td colspan="2">Total</td><td>≈ ${navN(e.tot)} CR</td></tr><tr><td colspan="2">Un seguro (5 %), por si acaso</td><td>${navN(e.seg)}</td></tr></tbody></table>
  <div class="taS">Lleve al menos ${(Math.ceil(min/1e4)/100).toLocaleString("es-ES",{maximumFractionDigits:min<1e7?2:1})} millones</div>
  <p>${NAV_P?sob>=0?`Te llega, y te sobran <b>${navN(sob)} CR</b> después de guardar un seguro. `:`Te faltan <b>${navN(-sob)} CR</b>, contando un seguro. `:""}Con el equipo ${NB[n=="b"?"a":"b"]} saldría por ≈ ${navN(o.tot)} CR.</p>
  <p>Salta unos <b>${Math.round(e.al)} al</b> en vacío${e.t>8?` y le caben <b>${navN(e.t)} t</b>`:""}. Lo que más pesa en la cuenta: ${esc(caro[0][0].toLowerCase()+caro[0].slice(1))}.</p>
  <table class="taM"><tbody><tr class="taG"><td colspan="3">— Lo imprescindible —</td></tr>${B.map(fila).join("")}<tr class="taG"><td colspan="3">— ${esc(TAL_ACT[a].replace(/^\S+ /,"Para: ").toLowerCase().replace(/^p/,"P"))} —</td></tr>${R.map(fila).join("")}</tbody></table>
  <p>¿Quieres cambiar algo? Ábrela ya montada:</p><div class="taB"><a data-tal="coriolis" href="https://coriolis.io" target="_blank" rel="noopener">Coriolis ↗</a><a data-tal="edsy" href="https://edsy.org" target="_blank" rel="noopener">EDSY ↗</a></div>
  <div class="nvG"><b>Dónde comprar la nave</b><div class="nvGs">🛬 ${navSitio(x)}</div><button class="hjB" data-nvir="${esc(k)}">Ver su ficha</button></div>
  <div class="hjF">El equipo es una orientación de la casa: hay mil formas de montarla, y con ingenieros mejora mucho. Puede que no lo encuentres todo en la misma estación. El seguro es lo que pagas por recuperar la nave si la pierdes. ${fuen}</div></div>`}
// la nave de la semana (nave_semana.txt de cdsn-datos)
let NVS={ini:0,L:[]};
function nvsLee(t){const N={ini:0,L:[]};for(const b of String(t||"").split(/^---\s*$/m)){const L=b.split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("#")),o={};let off=false;
    for(const l of L){const m=l.match(/^(inicio|url|historia|sirve):\s*(.+)$/);if(/^\[off\]$/i.test(l))off=true;else if(m)o[m[1]]=m[2];else if(!o.k)o.k=l.toLowerCase()}
    if(o.inicio)N.ini=Date.parse(o.inicio+"T00:00:00Z")||0;if(o.k&&!off&&NAVES[o.k])N.L.push(o)}return N}
// dibujos de alambre, a la manera de 1984 (nave_semana.txt puede traer naves sin dibujo: sale el de siempre)
const NVS_DIB={cobramkiii:"M138 24H202L318 74 306 88 222 112H118L34 88 22 74ZM138 24 170 56 202 24M170 56 118 112M170 56 222 112M22 74 138 24M34 88 118 112M138 24 34 88M202 24 306 88M170 14V24M130 94H160V104H132ZM180 94H210L208 104H180Z",
 eagle:"M170 10 186 44 190 70 250 92 262 72 268 110 196 112 184 120H156L144 112 72 110 78 72 90 92 150 70 154 44ZM170 10V44M154 44H186M150 70H190M150 70 156 120M190 70 184 120M170 44 150 70M170 44 190 70M90 92 144 112M250 92 196 112",
 viper:"M170 10 206 62 270 104 256 114H84L70 104 134 62ZM170 10V58M134 62 170 58 206 62M170 58 130 114M170 58 210 114M134 62 100 114M206 62 240 114M140 98H164V108H140ZM176 98H200V108H176Z",
 python:"M170 8 214 60 262 96 236 116H104L78 96 126 60ZM170 8 150 60 104 116M170 8 190 60 236 116M126 60H214M150 60 144 116M190 60 196 116M78 96H262M150 92H190V108H150Z",
 ferdelance:"M170 6 188 40 236 84 248 112 200 104 188 118H152L140 104 92 112 104 84 152 40ZM170 6V40M152 40H188M152 40 140 104M188 40 200 104M170 40 152 118M170 40 188 118M104 84 140 104M236 84 200 104",
 anaconda:"M170 6 192 30 206 78 226 112 200 122H140L114 112 134 78 148 30ZM148 30H192M134 78H206M170 6 134 78M170 6 206 78M148 30 140 122M192 30 200 122M114 112H226M154 90H186V106H154ZM170 30V78",
 panthermkii:"M110 26H230L262 44 278 92 250 118H90L62 92 78 44ZM110 26 122 60H218L230 26M122 60 90 118M218 60 250 118M78 44 122 60M262 44 218 60M62 92H278M138 72H202V108H138ZM170 60V72M138 90H202",
 mandalay:"M170 8 184 46 212 70 292 96 296 108 214 104 190 118H150L126 104 44 108 48 96 128 70 156 46ZM170 8V46M156 46H184M128 70H212M156 46 126 104M184 46 214 104M170 46 150 118M170 46 190 118M48 96 126 104M292 96 214 104"};
function nvsHTML(C,P){const hoy=Date.parse(new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"})+"T00:00:00Z"),n=NVS.ini?Math.max(0,Math.floor((hoy-NVS.ini)/6048e5)):0,s=NVS.L.length&&NVS.L[n%NVS.L.length];if(!s)return"";
  const f=FIC[s.k],X=C.has(s.k)?navLista(C.get(s.k),P):[],d=x=>new Date(x).toLocaleDateString("es-ES",{timeZone:"UTC",day:"numeric",month:"long"}),i=NVS.ini+n*6048e5,neg=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
  return`<div class="hjP"><div class="hjK">— LA NAVE DE LA SEMANA —</div><div class="hjH">${esc(navNom(s.k))}</div><div class="hjS">Del ${d(i)} al ${d(i+6*864e5)}<br>«${esc(NAVES[s.k][1])}»</div>
  ${NVS_DIB[s.k]?`<svg class="nvW" viewBox="0 0 340 130" role="img" aria-label="Dibujo de la ${esc(navNom(s.k))}"><path d="${NVS_DIB[s.k]}"/></svg>`:""}
  ${s.historia?`<p><b>Su historia.</b> ${neg(s.historia)}</p>`:""}${s.sirve?`<p><b>Para qué sirve.</b> ${neg(s.sirve)}</p>`:""}
  ${f?`<p><b>En números.</b> ≈ ${navN(f[1])} CR con el equipo de serie, ${f[4]} m/s con turbo, hasta ${navN(f[7])} t de carga y plataforma ${["","pequeña","mediana","grande"][f[2]]}. Son datos aproximados.</p>`:""}
  <div class="nvG"><b>Dónde comprarla</b>${X.length?`<div class="nvGs">🛬 ${navSitio(X[0])}</div>${X.length>1?`<p>Y en ${X.length==2?"otra estación nuestra":`otras ${X.length-1} estaciones nuestras`}.</p>`:""}<button class="hjB" data-nvir="${esc(s.k)}">Ver su ficha</button>`:`<p>Ahora mismo no la vemos en ninguna estación nuestra.</p>`}</div>
  <div class="hjF">Cada lunes, una nave distinta. ${s.url&&/^https:\/\//.test(s.url)?`<a href="${esc(s.url)}" target="_blank" rel="noopener">De dónde sale su historia</a>. `:""}El dibujo es nuestro y va a ojo.</div></div>`}
// un cambio de astillero contado en una frase
function astFrase(c){const a=c.mas.length,b=c.menos.length,nom=L=>L.map(k=>"la "+esc(navNom(k))).join(", ").replace(/, ([^,]*)$/," y $1"),V=`ya vende ${c.tot}`;
  if(!a&&b)return b<=3?`se queda sin ${nom(c.menos)}`:c.tot<=3?`se queda casi vacío: pierde ${b} naves y solo vende ${c.tot}`:`pierde ${b} naves y se queda en ${c.tot}`;
  if(a&&!b)return a<=3?`trae ${nom(c.mas)}`:a>=20?`llena el astillero: ${a} naves más, ${V}`:`suma ${a} naves y ${V}`;
  return a<=2&&b<=2?`trae ${nom(c.mas)} y se queda sin ${nom(c.menos)}`:c.tot<=3?`se queda casi vacío: solo vende ${c.tot}`:`cambia el escaparate: entran ${a}, salen ${b} y ${a>=b?V:"se queda en "+c.tot}`}
function navNoved(C,P){navCarga("nov",DAT_RAW+"astillero.json",j=>{AST=j});const cab=`<div class="hjP"><div class="hjK">— NOVEDADES DEL ASTILLERO —</div><div class="hjH">Entradas y salidas</div><div class="hjS">«Lo que ve es lo que hay. Hoy.»</div>`;
  if(!AST)return nvsHTML(C,P)+cab+`<p class="hjS">${NAV_X.nov.fin?"Ahora mismo no hay registro de cambios.":"Mirando los astilleros…"}</p></div>`;
  const dia=t=>new Date(t*1e3).toLocaleDateString("es-ES",{timeZone:"Europe/Madrid",day:"numeric",month:"short"}),Z=(AST.cambios||[]).filter(c=>now()-c.t<14*86400),est=c=>c.n+"|"+c.sys,veces=c=>Z.filter(x=>est(x)==est(c)).length,J=[...new Map(Z.slice().reverse().map(c=>[est(c),c])).values()].sort((a,b)=>b.t-a.t),W=NAV_NT?J:J.slice(0,8);
  const N=Object.entries(AST.estrenos||{}).filter(([k,e])=>e&&now()-e.t<30*86400&&C.has(k)).sort((a,b)=>b[1].t-a[1].t).slice(0,3);
  return nvsHTML(C,P)+cab+N.map(([k,e])=>{const c=(C.get(k)||[]).length;return`<div class="asN"><b>🆕 ${esc(navNom(k))}</b><br>Vista por primera vez en CDSN el ${dia(e.t)}, en ${esc(e.n)}. Ahora la vende${c>1?"n "+c+" de nuestras estaciones":" una estación nuestra"}.</div>`}).join("")
  +(W.length?W.map(c=>`<div class="asC"><i aria-hidden="true">${c.mas.length>c.menos.length?"🟢":c.mas.length<c.menos.length?"🔴":"🔄"}</i><div><b>${esc(c.n)}</b> ${astFrase(c)}<br><span class="avs" data-s="${esc(c.sys)}">${esc(c.sys)}</span>${veces(c)>2?`<br><small>Va por su cambio número ${veces(c)} en dos semanas.</small>`:""}</div><em>${dia(c.t)}</em></div>`).join(""):`<p class="hjS">Sin cambios en los últimos 14 días.</p>`)
  +(J.length>8?`<button class="hjB" data-nvnt>${NAV_NT?"Ver solo las 8 últimas":J.length==9?"Ver otra estación más":`Ver otras ${J.length-8} estaciones`}</button>`:"")
  +`<div class="hjF">Últimos 14 días, con el cambio más reciente de cada estación. La fecha es la del día en que alguien abrió el astillero con EDMC: el cambio pudo ser antes. La Anaconda Mk II y la Copperhead entran y salen de las listas casi a diario, y esos cambios no se cuentan.</div></div>`}
function navesHTML(){const E=navEst(),V=E.filter(x=>(x.e.naves||[]).length),C=new Map();
  for(const x of V)for(const k of new Set(x.e.naves.map(n=>n.toLowerCase()))){if(!C.has(k))C.set(k,[]);C.get(k).push(x)}
  if(!C.size)return hjCab("🚀 EL CONCESIONARIO","Naves a la venta en las estaciones de CDSN")+sinNovedad("naves");
  const K=[...C.keys()].sort((a,b)=>navNom(a).localeCompare(navNom(b),"es")),k=C.has(NAV)?NAV:C.has("panthermkii")?"panthermkii":K[0];
  const B=Object.values(D.sistemas).filter(s=>!s.fuera&&s.pos&&nivImp(s.sys)).map(s=>s.sys),O=[...new Set(["Catun",...B])].filter(posDe).sort((a,b)=>a.localeCompare(b,"es")),de=O.includes(NAV_D)?NAV_D:O.includes("Catun")?"Catun":O[0],P=de&&posDe(de);
  const L=navLista(C.get(k),P),W=NAV_TODO?L:L.slice(0,5);
  const op=(L,s,f)=>L.map(x=>`<option value="${esc(x)}"${x==s?" selected":""}>${esc(f(x))}</option>`).join("");
  const sel=(t,id,h)=>`<label>${t}<select id="${id}">${h}</select></label>`,sDe=sel("Desde","navDe",op(O,de,x=>x)),cab=hjCab("🚀 EL CONCESIONARIO","Naves a la venta en las estaciones de CDSN")+`<div class="nvT">${[["cat","🚀 Catálogo"],["cmp","⚖ Comparar"],["rec","🛒 ¿Cuál me compro?"],["tal","🔧 Taller"],["nov","🔔 Novedades"]].map(([m,t])=>`<button data-nvm="${m}" aria-pressed="${NAV_M==m}">${t}</button>`).join("")}</div>`;
  const fuen=`Fuente: <a href="https://coriolis.io" target="_blank" rel="noopener">Coriolis</a> (EDCD). Elite Dangerous es de Frontier Developments.`,med=`El salto es una estimación nuestra: motor SCO de clase A, equipo ligero, vacía y sin escudo. La carga, llena de bodegas y sin escudo.`;
  if(NAV_M=="tal")return cab+navTaller(K,sel,op,C,P,fuen);if(NAV_M=="nov")return cab+navNoved(C,P);   // v2.60
  if(NAV_M=="cmp"){const b=C.has(NAV2)&&NAV2!=k?NAV2:["mandalay","panthermkii",...K].find(x=>C.has(x)&&x!=k)||k;
    return cab+`<div class="hjP"><div class="hjK">— CARA A CARA —</div><div class="hjS">«Llévese las dos y no discutimos.»</div><div class="nvS">${sel("Nave 1","navSel",op(K,k,navNom))}${sel("Nave 2","navSel2",op(K,b,navNom))}${sDe}</div>${navCompara(k,b,C,P)}
    <div class="hjF">✔ = gana en esa fila. ★ = admite camarotes de lujo. Pasajeros: plazas en camarotes económicos. Escudo y blindaje, los de base. ${med} «Dónde» es la estación de CDSN más cercana que la vende, mejor si su lista tiene menos de 14 días. ${fuen}</div></div>`}
  if(NAV_M=="rec")return cab+`<div class="hjP"><div class="hjK">— EL VENDEDOR LE ACONSEJA —</div><div class="hjS">«${NAV_ACT[NAV_A][1]}»</div><div class="nvS">${sel("Presupuesto","navPre",NAV_PRE.map(([v,t])=>`<option value="${v}"${v===NAV_P?" selected":""}>${t}</option>`).join(""))}${sel("Para","navAct",op(Object.keys(NAV_ACT),NAV_A,x=>NAV_ACT[x][0]))}${sel("Plataforma","navPl",[[3,"Cualquiera"],[2,"Mediana o menor"],[1,"Solo pequeña"]].map(([v,t])=>`<option value="${v}"${v==NAV_PL?" selected":""}>${t}</option>`).join(""))}${sDe}</div>${navConsejo(C,P)}
    <div class="hjF">Es una orientación de la casa, no una verdad del juego. El precio es con el equipo de serie: guarda créditos para equiparla y para el seguro. ${med} No entran las naves que aún no tienen ficha. ${fuen}</div></div>`;
  return cab+`<div class="hjP"><div class="hjK">— COMPRAVENTA DE NAVES —</div><div class="hjH">${esc(navNom(k))}</div>${NAVES[k]?`<div class="hjS">«${esc(NAVES[k][1])}»</div>`:""}
  <svg class="nvD" viewBox="0 0 340 74" aria-hidden="true"><g fill="none" stroke="#3a2c1a" stroke-width="2" stroke-linejoin="round"><path fill="#d9c79c" d="M24 34 66 13H238L304 29 316 38 298 46H62L24 41Z"/><path d="M238 13 250 46M66 13V46M108 13V46M150 13V46M192 13V46M262 24 290 30 268 33Z"/><path fill="#b99f6d" d="M12 28H26V44H12ZM92 46 78 58H132L146 46Z"/><path d="M0 32H9M2 37H9M0 42H9"/></g></svg>
  <div class="nvS"><label>Nave<select id="navSel">${op(K,k,navNom)}</select></label><label>Desde<select id="navDe">${op(O,de,x=>x)}</select></label></div>
  ${fichaNave(k)}
  ${FIC[k]?`<button class="hjB taI" data-nvm="tal">🔧 Montarla y ver lo que cuesta de verdad</button>`:""}
  <p>La vende${L.length==1?"":"n"} <b>${L.length}</b> de nuestras estaciones${P?", de más cerca a más lejos":""}:</p>
  ${W.map(x=>`<div class="nvR"><div><b>${esc(x.n)}</b><button class="cp" data-cp="${esc(x.s.sys)}" title="Copiar sistema" aria-label="Copiar ${esc(x.s.sys)}">⧉</button><br><span class="avs" data-s="${esc(x.s.sys)}">${esc(x.s.sys)}</span></div>${x.d!=null?`<div class="nvQ">${x.d<.05?"aquí mismo":al(x.d)}</div>`:""}<div class="nvM">🛬 ${navPad(x.e.pads)} · ⭐ ${x.e.ls!=null?cr(x.e.ls)+" sl":"—"} · <span${x.v?' class="nvV"':""}>visto hace ${hace(x.e.naves_t)}</span></div></div>`).join("")}
  ${L.length>5?`<button class="hjB" data-nvtodo>${NAV_TODO?"Ver solo las 5 primeras":`Ver las ${L.length-5} restantes`}</button>`:""}
  <div class="hjF">${FIC[k]?`Los datos de la nave son aproximados. Las barras la comparan con la mejor de la lista. Escudo y blindaje, los de base, sin mejoras; la carga, llena de bodegas y sin escudo. Fuente: <a href="https://coriolis.io" target="_blank" rel="noopener">Coriolis</a> (EDCD). Elite Dangerous es de Frontier Developments.<br>`:""}sl = segundos luz desde la estrella. Las listas con más de 14 días van al final: pueden haber cambiado. Solo salen las estaciones donde alguien ha abierto el astillero con EDMC: ${V.length} de ${E.length}. ¿Falta la tuya? Pasa por su astillero.</div></div>`}
function navGuarda(){try{localStorage.setItem("cdsn_nave",NAV);localStorage.setItem("cdsn_nave_d",NAV_D);localStorage.setItem("cdsn_nave_op",JSON.stringify({b:NAV2,p:NAV_P,a:NAV_A,pl:NAV_PL,ta:NAV_TA,tb:NAV_TB}))}catch(x){}}
document.getElementById("vCro").addEventListener("change",e=>{const i=e.target.id,v=e.target.value;
  if(i=="navSel"){if(NAV_M=="cmp"){const o=document.getElementById("navSel2").value;NAV2=v==o?NAV:o}NAV=v}   // si eliges la misma en los dos lados, se cambian
  else if(i=="navSel2"){const o=document.getElementById("navSel").value;NAV=v==o?NAV2:o;NAV2=v}
  else if(i=="navDe")NAV_D=v;else if(i=="navPre")NAV_P=+v;else if(i=="navAct")NAV_A=v;else if(i=="navPl")NAV_PL=+v;else if(i=="talAct")NAV_TA=v;else if(i=="talNiv")NAV_TB=v;else return;
  NAV_TODO=false;navGuarda();pintaCro();const s=document.getElementById(i);if(s)s.focus()});
// --- 🔧 Ingenieros (v2.69): dónde está cada uno, qué mejora y qué pide. Datos fijos, revisar a mano si Frontier los cambia.
// Fuentes: grados, EDCD/coriolis-data; requisitos, ED Odyssey Materials Helper; bases y distancias, Spansh
const ING_M={fsd:["Motor y energía","Motor de salto (FSD)"],t:["Motor y energía","Propulsores"],pp:["Motor y energía","Planta de energía"],pd:["Motor y energía","Distribuidor"],
 sg:["Defensa","Generador de escudo"],sb:["Defensa","Potenciador de escudo"],scb:["Defensa","Células de escudo"],bh:["Defensa","Blindaje"],hr:["Defensa","Refuerzo de casco"],ch:["Defensa","Señuelos (chaff)"],hs:["Defensa","Disipador de calor"],po:["Defensa","Defensa de punto"],ec:["Defensa","Contramedidas (ECM)"],csl:["Defensa","Eyector cáustico"],
 mc:["Armas","Multicañón"],bl:["Armas","Láser de rayo"],pl:["Armas","Láser de pulsos"],ul:["Armas","Láser de ráfagas"],c:["Armas","Cañón"],fc:["Armas","Cañón de fragmentación"],rg:["Armas","Cañón de riel"],pa:["Armas","Acelerador de plasma"],mr:["Armas","Misiles"],tp:["Armas","Torpedos"],nl:["Armas","Minas"],
 ss:["Explorar y trabajar","Escáner de superficie"],s:["Explorar y trabajar","Sensores"],ls:["Explorar y trabajar","Soporte vital"],fs:["Explorar y trabajar","Colector de combustible"],am:["Explorar y trabajar","Auto\u00admantenimiento (AFMU)"],rf:["Explorar y trabajar","Refinería"],lim:["Explorar y trabajar","Drones"],fi:["Explorar y trabajar","Interdictor"],cs:["Explorar y trabajar","Escáner de carga"],kw:["Explorar y trabajar","Escáner de recompensas"],ws:["Explorar y trabajar","Escáner de estelas"]};
const ING_T={jmp:["Traje","Asistencia de salto"],air:["Traje","Más oxígeno"],spr:["Traje","Más sprint"],mov:["Traje","Moverse en combate"],bat:["Traje","Más batería"],too:["Traje","Herramientas que gastan menos"],bag:["Traje","Mochila más grande"],trk:["Traje","Seguimiento mejorado"],nig:["Traje","Visión nocturna"],qui:["Traje","Pasos silenciosos"],res:["Traje","Resistencia al daño"],shi:["Traje","Escudo que recarga antes"],amm:["Traje","Más munición"],mel:["Traje","Golpe cuerpo a cuerpo"],
 ran:["Arma","Más alcance"],sta:["Arma","Estabilidad"],sco:["Arma","Mira"],hip:["Arma","Precisión desde la cadera"],han:["Arma","Manejo rápido"],mag:["Arma","Cargador más grande"],rel:["Arma","Recarga rápida"],sto:["Arma","Recarga con el arma guardada"],hea:["Arma","Daño a la cabeza"],noi:["Arma","Silenciador"],aud:["Arma","Sonido enmascarado"]};
// nombre, quién te lo presenta, sistema, base, segundos luz, x, y, z, permiso, qué mejora, para que te reciba, para que trabaje, nota
const INGS=[["Felicity Farseer","","Deciat","Farseer Inc",2040,122.6,-.8,-47.3,"","fsd5 t3 ss3 s3 cs3 fi1 pp1 sb1","Rango de exploración Scout","1 metaaleación (Meta-Alloy)","Se compra en Darnielle’s Progress, en Maia."],
["Juri Ishmaak","Felicity Farseer","Giryak","Pater’s Memorial",444,14.7,27.7,108.7,"","s5 ss5 nl5 cs5 kw3 ws3 mr3 tp3","Más de 50 bonos de combate federales: lucha por facciones de la Federación en zonas de conflicto","100.000 CR o 1 millón en bonos de combate federales (combat bonds)","La cifra cambia de un piloto a otro: mira la tuya en el panel de Ingenieros de la nave. Llévale los bonos sin cobrarlos antes."],
["Colonel Bris Dekker","Juri Ishmaak","Sol","Dekker’s Yard",4698,0,0,0,"Sol: rango Petty Officer en la Marina Federal","fi4 fsd3","Amistoso con la Federación","1 millón de CR en bonos de combate federales (combat bonds)","Llévaselos sin cobrarlos antes. Algún piloto cuenta que le pidió 10 millones: mira tu cifra en el panel de Ingenieros."],
["The Sarge","Juri Ishmaak","Beta-3 Tucani","The Beach",3309,32.3,-55.2,23.9,"","c5 lim5 rg3","Rango Midshipman en la Marina Federal","50 análisis de escudo aberrantes (Aberrant Shield Pattern Analysis)","Son datos codificados: puedes cambiarlos en un comerciante de materiales."],
["Elvira Martuuk","","Khun","Long Sight Base",61,-171.6,20,-57,"","fsd5 sg3 t2 scb1","Haberte alejado 300 al de tu sistema de salida","3 reliquias de Soontill (Soontill Relics)","Se compran en Cheranovsky City, en Ngurii."],
["Marco Qwent","Elvira Martuuk","Sirius","Qwent Research Base",4527,6.3,-1.3,-5.8,"Sirius: te lo da Sirius Corporation","pp4 pd3","Invitación de Sirius Corporation: haz misiones para ellos hasta ser amistoso","25 terminales modulares (Modular Terminals)","Salen como premio de misiones."],
["Professor Palin","Marco Qwent","Arque","Abel Laboratory",2368,66.5,38.1,61.1,"","t5 fsd3","Haberte alejado 5.000 al de tu sistema de salida","25 fragmentos de sensor (Sensor Fragments)","Se sacan de las naves thargoides estrelladas, como la de HIP 17403 A 4 a."],
["Chloe Sedesi","Marco Qwent","Shenve","Cinder Dock",172,352,-373.5,-711.1,"","t5 fsd3","Haberte alejado 5.000 al de tu sistema de salida","25 fragmentos de sensor (Sensor Fragments)","Hace lo mismo que Palin, pero está en la nebulosa Cabeza de Bruja (Witch Head). Vende bodegas anticorrosión de clase 1."],
["Lori Jameson","Marco Qwent","Shinrarta Dezhra","Jameson Base",41,55.7,17.6,27.2,"Shinrarta Dezhra: ser Élite en algo","s5 ss5 cs5 ls4 fs4 am4 rf4 scb3 kw3 ws3","Rango de combate Dangerous","25 cervezas de Kongga (Kongga Ale)","Se compran en Laplace Ring, en Kongga. Es mercancía rara: la estación vende pocas cada vez."],
["Zacariah Nemo","Elvira Martuuk","Yoru","Nemo Cyber Party Base",89,97.9,-86.9,64.1,"","fc5 mc3 pa2","Invitación de Party of Yoru: haz misiones para ellos hasta ser amistoso","25 mascotas biomórficas de Xihe (Xihe Biomorphic Companions)","Se compran en Zhen Dock, en Xihe. Es mercancía rara: la estación vende pocas cada vez."],
["The Dweller","","Wyrd","Black Hide",9,-11.6,31.5,-3.9,"","pd5 pl4 bl3 ul3","Comerciar en 5 mercados negros distintos","500.000 CR",""],
["Lei Cheung","The Dweller","Laksak","Trader’s Rest",199,-21.5,-6.3,116,"","sg5 ss5 s5 cs5 sb3","Comerciar en 50 mercados distintos","200 t de oro (Gold)",""],
["Ram Tah","Lei Cheung","Meene","Phoenix Base",2216,118.8,-56.4,-97.2,"","ch5 hs5 po5 ec5 csl5 lim4","Rango de exploración Surveyor","50 datos de escáner clasificados (Classified Scan Databanks)","Son datos codificados: puedes cambiarlos en un comerciante de materiales."],
["Tod “The Blaster” McQuinn","","Wolf 397","Trophy Camp",135,40,79.2,-10.4,"","mc5 rg5 fc3 c2","15 recompensas cobradas","100.000 CR en recompensas (bounty vouchers)",""],
["Selene Jean","Tod “The Blaster” McQuinn","Kuk","Prospector’s Rest",12302,-21.3,69.1,-16.3,"","bh5 hr5","500 t de mineral extraídas","10 t de painita (Painite)",""],
["Didi Vatermann","Selene Jean","Leesti","Vatermann LLC",18,72.8,48.8,68.3,"","sb5 sg3","Rango de comercio Merchant","50 brandis de Lave (Lavian Brandy)","Se compran en Lave Station, en Lave."],
["Bill Turner","Selene Jean","Alioth","Turner Metallics Inc",2354,-33.7,72.5,-20.7,"Alioth: te lo da Alioth Independents","pa5 s5 ss5 cs5 am3 fs3 ls3 rf3 kw3 ws3","Amistoso con la Alianza","50 t de bromellita (Bromellite)",""],
["Liz Ryder","","Eurybia","Demolition Unlimited",257,51.4,-54.4,-30.5,"","mr5 tp5 nl3 bh1 hr1","Cordial con Eurybia Blue Mafia","200 minas terrestres (Landmines)","Solo se venden en bases de planeta."],
["Hera Tani","Liz Ryder","Kuwemaki","The Jet’s Hole",53,134.7,-226.9,-7.8,"","pp5 ss5 pd3 s3 cs3","Rango Outsider en la Marina Imperial","50 puros de Kamitra (Kamitra Cigars)","Se compran en Hammel Terminal, en Kamitra."],
["Broo Tarquin","Hera Tani","Muang","Broo’s Legacy",177,17,-172.8,-3.5,"","bl5 pl5 ul5","Rango de combate Competent","50 tés de Fujin (Fujin Tea)","Se compran en Futen Spaceport, en Fujin."],
["Tiana Fortune","Hera Tani","Achenar","Fortune’s Loss",5830,67.5,-119.5,24.8,"Achenar: rango Squire en la Marina Imperial","lim5 s5 cs5 kw5 ws5 ss3 fi3","Amistoso con el Imperio","50 datos de emisión descodificados (Decoded Emission Data)","Son datos codificados: puedes cambiarlos en un comerciante de materiales."],
["Mel Brandon","Elvira Martuuk","Luchtaine","The Brig",1465,-9523.3,-914.5,19825.9,"","fsd5 t5 sg5 sb5 bl5 pl5 ul5 fi5 scb4","Invitación de Colonia Council: haz misiones para ellos hasta ser amistoso","100.000 CR en recompensas (bounty vouchers)",""],
["Marsha Hicks","The Dweller","Tir","The Watchtower",109,-9532.9,-923.4,19799.1,"","mc5 c5 fc5 lim5 fs5 rf5","Rango de exploración Surveyor","10 t de osmio (Osmium), extraídas por ti",""],
["Petra Olmanova","Tod “The Blaster” McQuinn","Asura","Sanctuary",3190,-9550.3,-916.7,19816.2,"","bh5 hr5 mr5 tp5 nl5 am5 ch5 hs5 po5 ec5 csl5","Rango de combate Expert","200 células madre (Progenitor Cells)",""],
["Etienne Dorn","Liz Ryder","Los","Kraken’s Retreat",1220,-9509.3,-886.3,19820.1,"","pp5 pd5 pa5 rg5 ls5 s5 ss5 cs5 kw5 ws5","Rango de comercio Dealer","25 cápsulas de escape ocupadas (Occupied Escape Pods)",""]];
const INGP=[["Hero Ferrari","","Siris","Nevermore Terrace",1515,131.1,-73.6,-11.3,"","spr jmp air han noi","","Completar 10 zonas de conflicto de baja intensidad",""],
["Wellington Beck","Hero Ferrari","Jolapa","Beck Facility",2135,100.2,-41.3,-78,"","bag bat too ran sco","5 planes de defensa (Settlement Defence Plans) para Hero Ferrari","Vender 15 datos de ocio a camareros","Valen Multimedia, Classic Entertainment y Cat Media, mezclados."],
["Uma Laszlo","Wellington Beck","Xuane","Laszlo’s Resolve",310,93.9,-9.3,-32.5,"","res shi hea rel sto","5 paquetes Insight (Insight Entertainment Suite) para Wellington Beck","Caerle mal a Sirius Corporation: enemistado o peor","Ojo: Marco Qwent, el de las naves, pide justo lo contrario. Sácalo antes a él."],
["Jude Navarro","","Aurai","Marshall’s Drift",1615,.9,-47.8,46.3,"","res mel amm mag rel","","Completar 10 misiones a pie de restaurar o reactivar",""],
["Terra Velasquez","Jude Navarro","Shou Xing","Rascal’s Choice",411,-16.3,-44.5,94.4,"","mov air spr hip noi","5 medicinas genéticas (Genetic Repair Meds) para Jude Navarro","Completar 6 misiones a pie de robo encubierto",""],
["Oden Geiger","Terra Velasquez","Candiaei","Ankh’s Promise",935,-113.5,-4.9,66.8,"","trk bat nig sco sta","15 previsiones financieras (Financial Projections) para Terra Velasquez","Vender 20 datos o muestras genéticas a camareros","Valen Biological Sample, Employee Genetic Data y Genetic Research, mezclados."],
["Domino Green","","Orishis","The Jackrabbit",987,-31,94,-3.6,"","bag too trk ran sta","","Viajar 100 al en lanzaderas Apex","En tu nave no cuenta."],
["Kit Fowler","Domino Green","Capoya","The Last Call",435,-60.7,82.4,-45.1,"","mel amm shi mag sto","5 unidades de Push para Domino Green","Vender 5 sondeos de opinión (Opinion Polls) a camareros",""],
["Yarden Bond","Kit Fowler","Bayan","Salamander Bank",719,-20,117.6,-90.5,"","mov jmp qui aud han hip","5 equipos de vigilancia (Surveillance Equipment) para Kit Fowler","Vender 5 planes de desprestigio (Smear Campaign Plans) a camareros",""],
["Baltanos","","Deriso","The Divine Apparatus",2420,-9520.3,-909.5,19808.8,"","jmp air spr mov noi hip han","","Amistoso con Colonia Council",""],
["Eleanor Bresa","","Desy","Bresa Modifications",3664,-9534.2,-912.2,19792.4,"","mel res amm shi mag rel sto","","Desembarcar en 5 asentamientos del sistema Colonia",""],
["Rosa Dayette","","Kojeara","Rosa’s Shop",2528,-9513.1,-908.8,19814.3,"","bag trk too bat ran sco sta","","Vender 10 recetas de cocina o de cócteles en Colonia","Culinary Recipes y Cocktail Recipes."],
["Yi Shen","","Einheriar","Eidolon Hold",163,-9557.8,-880.2,19801.6,"","qui nig aud hea","Los tres encargos: 10 Faction Associates para Baltanos, 10 Manufacturing Instructions para Rosa Dayette y 10 Digital Designs para Eleanor Bresa","Nada más",""]];
// silueta de cada módulo en ing-iconos.png (la hace iconos.py con las capturas de la wiki); lo que no está ahí lleva la U de «anclaje de utilidad»
const ING_I="fsd t pp pd sg scb bh hr ss s ls fs am rf lim fi mc bl pl ul c fc rg pa mr tp nl uti".split(" "),ingI=k=>ING_P?"":`<i class="igX" style="--n:${ING_I.includes(k)?ING_I.indexOf(k):27}"></i>`;
// ramas propuestas por Ortem para la lista entera; dentro de cada una, el orden en que conviene ir
const ING_R=[["Salto y motores · lo primero",["Felicity Farseer","Elvira Martuuk","Marco Qwent","Professor Palin","Chloe Sedesi","Lori Jameson"]],["Armas de proyectil y blindaje",["Tod “The Blaster” McQuinn","Selene Jean","Didi Vatermann","Bill Turner","Zacariah Nemo"]],["Escudos y energía",["The Dweller","Lei Cheung","Ram Tah"]],["Explosivos, láseres y Federación",["Liz Ryder","Hera Tani","Broo Tarquin","Tiana Fortune","Juri Ishmaak","Colonel Bris Dekker","The Sarge"]]];
// plano que conviene fijar con cada uno (orientación de Ortem; todos llegan a G5 con ese ingeniero según coriolis-data)
const ING_PIN={"Felicity Farseer":"Increased Range","Elvira Martuuk":"Shielded","The Dweller":"Charge Enhanced","Hera Tani":"Overcharged","Professor Palin":"Dirty","Chloe Sedesi":"Clean","Lei Cheung":"Reinforced","Didi Vatermann":"Heavy Duty","Selene Jean":"Heavy Duty","Tod “The Blaster” McQuinn":"Overcharged","Broo Tarquin":"Long Range","Etienne Dorn":"Lightweight"};
const ING_PINM={"Felicity Farseer":"fsd","Elvira Martuuk":"fsd","The Dweller":"pd","Hera Tani":"pp","Professor Palin":"t","Chloe Sedesi":"t","Lei Cheung":"sg","Didi Vatermann":"sb","Selene Jean":"bh","Tod “The Blaster” McQuinn":"mc","Broo Tarquin":"bl","Etienne Dorn":"ls"};
const ING_ORDEN=["Felicity Farseer","Elvira Martuuk","The Dweller","Tod “The Blaster” McQuinn","Liz Ryder","Hera Tani","Lei Cheung","Ram Tah","Selene Jean","Didi Vatermann","Marco Qwent","Professor Palin","Juri Ishmaak","Broo Tarquin","Bill Turner"];
// nombres de planos y efectos, inglés -> español
const ING_ES={"Increased Range":"Más alcance","Shielded":"Protegido","Charge Enhanced":"Carga mejorada","Overcharged":"Sobrecargado","Dirty":"Motor sucio","Clean":"Motor limpio","Reinforced":"Reforzado","Heavy Duty":"Alta resistencia","Long Range":"Largo alcance","Lightweight":"Ligero","Low Emissions":"Bajas emisiones","Armoured":"Blindado","Engine Focused":"Centrado en motores","Enhanced Low Power":"Bajo consumo","Thermal Resistant":"Resistente al calor","Efficient":"Eficiente","High Capacity":"Gran capacidad",
 "Thermal Spread":"Difusión térmica","Monstered":"A lo bestia","Drag Drives":"Motor de arrastre","Mass Manager":"Gestión de masa","Stripped Down":"Aligerado","Super Conduits":"Superconductores","Super Capacitors":"Supercapacitadores","Deep Plating":"Enchapado profundo","Hi-Cap":"Límite elevado","Fast Charge":"Carga rápida","Thermal Vent":"Ventilación térmica","Oversized":"De gran tamaño","Auto Loader":"Cargador automático","Corrosive Shell":"Proyectil corrosivo","Feedback Cascade":"Retroalimentación en cascada"};
const ingEs=x=>`${ING_ES[x]||x} (${x})`;
// módulo, plano, efecto, nota. Propuesta de Ortem, comprobada contra las combinaciones que admite el juego (coriolis-data)
const ING_USO={explora:["🔭 Explorar",[["fsd","Increased Range","Mass Manager","En tamaño 4 o menor, mejor Deep Charge."],["t","Dirty","Drag Drives","En clase D. Para ir más frío, Clean con Stripped Down."],["pp","Low Emissions","Thermal Spread","O Armoured con Stripped Down."],["pd","Engine Focused","Stripped Down","El más pequeño que te deje usar el turbo (boost)."],["ls","Lightweight","",""],["s","Lightweight","",""],["sg","Enhanced Low Power","Stripped Down","Pequeño y de clase D: solo es para aterrizar."],["sb","Heavy Duty","Super Capacitors","De clase E, que casi no pesa."],["bh","Heavy Duty","Deep Plating","Sobre el casco de serie: pesa 0 y sigue pesando 0."]]],
 carga:["📦 Comercio y minería",[["fsd","Increased Range","Mass Manager",""],["t","Dirty","Drag Drives",""],["pp","Armoured","Thermal Spread","Si te falta energía, Monstered."],["pd","Charge Enhanced","Super Conduits","Para láser de minería, también vale Weapon Focused."],["ls","Lightweight","","En clase D."],["s","Lightweight","","En clase D."],["sg","Reinforced","Hi-Cap",""],["sb","Heavy Duty","Super Capacitors","Y uno o dos con Resistance Augmented y Thermo Block."],["bh","Heavy Duty","Deep Plating","Sobre el casco de serie: pesa 0 y sigue pesando 0."]]],
 combate:["⚔ Combate contra la IA",[["t","Dirty","Drag Drives",""],["pp","Armoured","Monstered","Si gastas mucha energía, Overcharged con Thermal Spread."],["pd","Charge Enhanced","Super Conduits",""],["fsd","Increased Range","Mass Manager",""],["ls","Lightweight","","O Reinforced."],["s","Long Range","","O Lightweight."],["sg","Thermal Resistant","Fast Charge","En un generador Bi-Weave, que recarga antes."],["sb","Heavy Duty","Super Capacitors","La mitad así, y la otra mitad con Resistance Augmented y Thermo Block."],["bh","Heavy Duty","Deep Plating","En casco militar o reactivo."],["hr","Heavy Duty","Deep Plating",""],
  ["bl","Long Range","Thermal Vent","Enfría tu nave mientras aciertas."],["pl","Long Range","Oversized","O Rapid Fire. En uno pequeño, Scramble Spectrum provoca fallos en los módulos del otro."],["mc","Overcharged","Auto Loader","En los anclajes grandes: recarga mientras disparas."],["mc","High Capacity","Corrosive Shell","En uno pequeño: ablanda el casco y sube el daño que recibe. Con uno por nave basta."],["rg","Long Range","Feedback Cascade","Estropea las células de escudo del otro. Super Penetrator daña los módulos que atraviesa."],["pa","Efficient","Oversized","O Target Lock Breaker, que le quita el blanco al otro."]]]};
function ingUso(){const[n,L]=ING_USO[ING_U];return ingCab()+`<div class="hjP igP">${ingTabs()}<label class="igS">¿Para qué quieres la nave?<select id="ingUso">${Object.entries(ING_USO).map(([k,x])=>`<option value="${k}"${k==ING_U?" selected":""}>${x[0]}</option>`).join("")}</select></label>
  <p class="igI">Qué plano y qué efecto experimental poner en cada módulo. Toca uno para ver qué ingenieros lo hacen.</p>
  <div class="igL">${L.map(([k,p,e,t])=>`<button data-ing="n" data-q="${k}">${ingI(k)}<span><b>${ING_M[k][1]}</b><em>${ingEs(p)}</em>${e?`<em>+ ${ingEs(e)}</em>`:"<em>Sin efecto experimental</em>"}${t?`<small>${t}</small>`:""}</span></button>`).join("")}</div>
  ${ING_U=="combate"?`<p class="igI">Lleva armas térmicas (láser) para bajar escudos y cinéticas (multicañón) para romper el casco. En el escudo, sube las resistencias hasta un 50 o 60 % antes de buscar más capacidad: a partir de ahí cada mejora rinde menos.</p>`:""}
  <div class="hjF">Es una orientación, no la única forma de montarla. Antes de gastar materiales, prueba la nave en <a href="https://edsy.org" target="_blank" rel="noopener">EDSY</a> o en <a href="https://coriolis.io" target="_blank" rel="noopener">Coriolis</a>. Cada módulo admite un solo efecto. Combinaciones comprobadas con los datos de Coriolis (EDCD). Siluetas: © Frontier Developments plc, de la <a href="https://elite-dangerous.fandom.com/wiki/Icons_legend/Outfitting" target="_blank" rel="noopener">Elite Dangerous Wiki</a>, retocadas.</div></div>`}
// comerciantes y distancias: Spansh, 26-12-2026
function ingMat(){const c=n=>`<b>${n}</b><button class="cp" data-cp="${n}" title="Copiar sistema" aria-label="Copiar ${n}">⧉</button>`,F=(t,h)=>`<details class="igF"><summary><div class="igN"><b>${t}</b></div></summary><ol>${h.map(x=>`<li>${x}</li>`).join("")}</ol></details>`;
  return ingCab()+`<div class="hjP igP">${ingTabs()}<p class="igI">Los materiales no ocupan bodega, van contigo de nave en nave y no se pierden si te derriban. Lo que más rinde es llenar los de grado 4 y 5 y cambiarlos hacia abajo.</p>
  <div class="igF"><div class="igN"><b>🔁 Dónde cambiarlos</b></div><ol><li><i>Codificados (Encoded)</i>${c("Catun")} · Gardner Orbital · en casa</li><li><i>Manufacturados (Manufactured)</i>${c("Kher")} · Arkwright Port · a 18 al de Catun</li><li><i>En bruto (Raw)</i>${c("LTT 11648")} · Wiberg Hub · a 27 al de Catun</li><li><i>Cuánto te dan</i>Un grado más abajo: por 1 te dan 3. Un grado más arriba, o de otra fila: das 6 y te dan 1.<small>Cada comerciante solo cambia los de su tipo.</small></li></ol></div>
  <p class="igI">Dónde conseguirlos. Toca uno para verlo:</p>
  ${F("📡 Codificados: la nave de Jameson",[`${c("HIP 12099")} · planeta 1 b · a 167 al de Catun`,"Escanea con el SRV las 9 balizas que hay alrededor de la nave estrellada.","Para que vuelvan a salir, sal al menú principal y entra otra vez."])}
  ${F("🏭 Manufacturados: emisiones de alto grado",["Busca señales High Grade Emissions en sistemas muy poblados, con drones recolectores. Una o dos señales suelen llenar un material de grado 5.","<i>Qué sale según el sistema</i>Imperio: Imperial Shielding.<br>Federación, sin estado: Core Dynamics Composites.<br>Independiente o Alianza en auge (Boom): Proto Heat Radiators y Proto Radiolic Alloys.<br>En guerra: Military Grade Alloys.<br>Independiente o Alianza en brote (Outbreak): Pharmaceutical Isolators.","Biotech Conductors y Exquisite Focus Crystals no salen ahí: son premio de misiones."])}
  ${F("💎 En bruto: los bosques de cristal",[`${c("HIP 36601")} · a 1.495 al de Catun<small>C 1 a: polonio · C 1 d: rutenio · C 3 b: telurio · C 5 a: tecnecio</small>`,`${c("Outotz LS-K d8-3")} · a 1.613 al de Catun<small>B 5 a: itrio · B 5 c: antimonio · B 7 b: rutenio</small>`,"Escanea el planeta con el escáner de superficie y busca Crystalline Shards."])}
  ${F("🧠 En bruto, más cerca: selenio",[`${c("HR 3230")} · luna 3 a a · a 402 al de Catun`,`${c("Kappa-1 Volantis")} · luna B 3 f a · a 484 al de Catun`,"Sale en los bosques de Brain Trees. Es el único de grado alto que no está en los cristales."])}
  <div class="hjF">Los comerciantes son los más cercanos a Catun según <a href="https://spansh.co.uk" target="_blank" rel="noopener">Spansh</a> el 26/12/2026, y pueden cambiar. Los lugares están contrastados con <a href="https://wiki.antixenoinitiative.com/en/engineering-materials" target="_blank" rel="noopener">Anti-Xeno Initiative</a>, <a href="https://edblackbox.com/guides/engineering/materials-and-farming/high-grade-emissions.html" target="_blank" rel="noopener">ED Black Box</a> y la <a href="https://kcrazeynate.github.io/elite-dangerous-guide/" target="_blank" rel="noopener">guía de Kcrazeynate</a>.</div></div>`}
const ING_PASOS=[["Descúbrelo.","A cinco los conoces desde el principio: Farseer, Martuuk, The Dweller, McQuinn y Ryder. A los demás te los presenta otro ingeniero."],["Gánate la invitación.","Un rango, un viaje, un permiso… Lo pone en su ficha."],["Llévale lo que pide.","Ve a su base y entrégaselo. Desde ahí ya trabaja para ti."],["Sube de grado.","Cada mejora que le encargas en su taller te acerca al siguiente. Entre un tercio y la mitad del camino de grado 3 a 4, te presenta a los suyos."],["Fija un plano (Pin Blueprint).","Uno por ingeniero. Así repites esa mejora en cualquier estación con taller remoto, sin volver a su base, aunque eso no te sube de grado."],["Los efectos experimentales, en persona.","Solo se ponen en el taller de un ingeniero que trabaje ese módulo."]];
let ING_P=false,ING_Q="",ING_V="n",ING_U="explora";
const ingMej=i=>i[9].split(" ").map(x=>ING_P?[x,0]:[x.replace(/\d$/,""),+x.slice(-1)]);
const ingCab=()=>hjCab("🔧 INGENIEROS","Dónde está cada uno, qué mejora y qué pide")+`<div class="igE">🔬 En proceso de estudio…<small>Seguimos comprobando los datos de esta hoja. Si ves algo que no cuadra, cuéntaselo al almirante.</small></div>`;
const ingTabs=()=>`<div class="igT">${[["n","🚀 Para la nave"],["p","🥾 Para ir a pie"],["u","📐 Qué ponerle"],["m","🧱 Materiales"]].map(([k,t])=>`<button data-ing="${k}" aria-pressed="${ING_V==k}">${t}</button>`).join("")}</div>`;
function ingHTML(){if(ING_V=="u")return ingUso();if(ING_V=="m")return ingMat();const M=ING_P?ING_T:ING_M,L=ING_P?INGP:INGS,P=posDe("Catun")||[-4.7,25.6,-105.1],por=new Map(L.map(i=>[i[0],i])),dis=i=>lej(P,[i[5],i[6],i[7]]),col=i=>i[7]>15000;
  const cam=i=>{const C=[i[0]];let q=i[1];while(q){C.unshift(q);q=por.get(q)[1]}return C},gr=i=>(ingMej(i).find(([k])=>k==ING_Q)||[0,0])[1];
  const S=ING_Q?L.filter(i=>ingMej(i).some(([k])=>k==ING_Q)).sort((a,b)=>col(a)-col(b)||gr(b)-gr(a)||dis(a)-dis(b)):L;
  const gs=[...new Set(Object.values(M).map(x=>x[0]))],op=gs.map(g=>`<optgroup label="${g}">${Object.entries(M).filter(([,x])=>x[0]==g).map(([k,x])=>`<option value="${k}"${k==ING_Q?" selected":""}>${x[1]}</option>`).join("")}</optgroup>`).join("");
  const fic=i=>{const C=cam(i);return`<details class="igF"${ING_Q?" open":""}><summary><div class="igN"><b>${esc(i[0])}</b><span>${col(i)?"en Colonia":`a ${cr(dis(i))} al de Catun`}</span></div>
   <div class="igM">${ingMej(i).map(([k,g])=>`<span class="${g==5?"g5":""}${k==ING_Q?" on":""}">${ingI(k)}<u>${M[k][1]}${g?` <b>G${g}</b>`:""}</u></span>`).join("")}</div></summary>
   <div class="igD">📍 <b>${esc(i[2])}</b><button class="cp" data-cp="${esc(i[2])}" title="Copiar sistema" aria-label="Copiar ${esc(i[2])}">⧉</button> · ${esc(i[3])} · ${cr(i[4])} sl</div>${i[8]?`<div class="igW">🔒 Hace falta permiso. ${esc(i[8])}</div>`:""}
   <ol>${ING_P?i[10]?`<li><i>Para que te lo presenten</i>${esc(i[10])}</li>`:"":`<li><i>Quién te lo presenta</i>${C.length>1?C.slice(0,-1).map(esc).join(" → "):"Nadie, sale desde el principio"}</li><li><i>Para que te reciba</i>${esc(i[10])}</li>`}<li><i>Para que trabaje contigo</i>${esc(i[11])}${i[12]?`<small>${esc(i[12])}</small>`:""}</li>${!ING_P&&ING_PIN[i[0]]?`<li><i>📌 Plano para fijar</i>${M[ING_PINM[i[0]]][1]}: ${ingEs(ING_PIN[i[0]])}</li>`:""}</ol></details>`};
  const B=S.filter(i=>!col(i)),K=S.filter(col);
  return ingCab()+`<div class="hjP igP">${ingTabs()}
  <label class="igS">¿Qué quieres mejorar?<select id="ingSel"><option value="">Todo: ver los ${L.length} ingenieros</option>${op}</select></label>
  <p class="igI">${ING_Q?`${ING_P?"":`<span class="igG">${ingI(ING_Q)}</span>`}<b>${M[ING_Q][1]}</b>: ${S.length==1?"lo hace 1 ingeniero":`lo hacen ${S.length} ingenieros`}. ${ING_P?"Primero, el más cercano a Catun.":"Primero, el que llega a más grado (G5 es el tope) y está más cerca."}`:ING_P?"Toca un ingeniero para ver dónde está y qué pide. Cada mejora ocupa un hueco del traje o del arma y no se puede quitar.":"Toca un ingeniero para ver dónde está y qué pide. G5 es el grado más alto. Van por ramas."}</p>
  ${ING_P||ING_Q?"":`<details class="igF igH"><summary><b>📋 Cómo se desbloquea un ingeniero, paso a paso</b></summary><ol>${ING_PASOS.map(([t,d],n)=>`<li><b>${n+1}. ${t}</b> ${d}</li>`).join("")}</ol></details><details class="igF igH"><summary><b>🧭 En qué orden sacarlos, sin dar rodeos</b></summary><ol><li>${ING_ORDEN.map((n,k)=>`${k+1}. ${esc(n)}`).join("<br>")}</li><li>Los otros seis no te presentan a nadie, así que déjalos para cuando los necesites: Lori Jameson, Tiana Fortune, Colonel Bris Dekker, The Sarge, Zacariah Nemo y Chloe Sedesi.</li></ol></details>`}
  ${ING_P||ING_Q?B.map(fic).join(""):ING_R.map(([t,N])=>`<div class="igC">— ${t.toUpperCase()} —</div>${N.map(n=>fic(por.get(n))).join("")}`).join("")}${K.length?`<div class="igC">— EN COLONIA, A UNOS 22.000 AL —</div>${K.map(fic).join("")}`:""}
  <div class="hjF">sl = segundos luz desde la estrella. Los rangos van en inglés, y son el mínimo que piden. Datos de jugadores, no oficiales: si tu carta de invitación dice otra cosa, manda la carta. ${ING_P?"":`Siluetas de los módulos: Elite Dangerous, © Frontier Developments plc, sacadas de la <a href="https://elite-dangerous.fandom.com/wiki/Icons_legend/Outfitting" target="_blank" rel="noopener">Elite Dangerous Wiki</a> (la U, de AndricReal, CC BY-SA) y retocadas. `}Fuentes: <a href="https://github.com/EDCD/coriolis-data" target="_blank" rel="noopener">Coriolis</a> (EDCD), <a href="https://github.com/jixxed/ed-odyssey-materials-helper" target="_blank" rel="noopener">ED Odyssey Materials Helper</a>, <a href="https://spansh.co.uk" target="_blank" rel="noopener">Spansh</a> y la <a href="https://kcrazeynate.github.io/elite-dangerous-guide/" target="_blank" rel="noopener">guía de Kcrazeynate</a>.</div></div>`}
document.getElementById("vCro").addEventListener("change",e=>{const q=e.target.id;if(q=="ingSel")ING_Q=e.target.value;else if(q=="ingUso")ING_U=e.target.value;else return;pintaCro();const s=document.getElementById(q);if(s)s.focus()});
// --- 🌿 Cuaderno de campo: hallazgos del códice (codice.json de cdsn-datos; si falla, los 30 últimos del escucha)
let COD=null,COD_T=0,COD_C=false,COD_TODO=false;
function cargaCod(){if(COD_C||COD&&Date.now()-COD_T<10*60e3)return;COD_C=true;
  fresco(DAT_RAW+"codice.json").then(r=>r.ok?r.json():null).then(j=>{if(j&&(j.hallazgos||[]).length)COD=j.hallazgos}).catch(()=>{}).finally(()=>{COD_C=false;COD_T=Date.now();if(!COD)COD=[];if(VACT=="cro"&&CS=="campo")pintaCro()})}
const COD_VIDA={Bacterial:"Bacterium",Cactoid:"Cactoida",Fungoids:"Fungoida",Tussocks:"Tussock",Conchas:"Concha",Shrubs:"Frutexa",Fonticulus:"Fonticulua",Aleoids:"Aleoida",Fumerolas:"Fumerola",Electricae:"Electricae"};
// precio base de Vista Genomics por especie, en el orden del códice (Stratum 07 = la 7.ª). Fuente: ed-dsn.net, contrastada con ArtemisScannerTracker
const COD_CR={Aleoids:"Arcus 7252500,Coronamus 6284600,Spica 3385200,Laminiae 3385200,Gravis 12934900",
 Bacterial:"Aurasus 1000000,Nebulus 5289900,Scopulum 4934500,Acies 1000000,Vesicula 1000000,Alcyoneum 1658500,Tela 1949000,Informem 8418000,Volu 7774700,Bullaris 1152500,Omentum 4638900,Cerbrus 1689800,Verrata 3897000",
 Cactoid:"Cortexum 3667600,Lapis 2483600,Vermis 16202800,Pullulanta 3667600,Peperatis 2483600",
 Clypeus:"Lacrimam 8418000,Margaritus 11873200,Speculumi 16202800",
 Conchas:"Renibus 4572400,Aureolas 7774700,Labiata 2352400,Biconcavis 19010800",
 Electricae:"Pluma 6284600,Radialem 6284600",
 Fonticulus:"Segmentatus 19010800,Campestris 1000000,Upupam 5727600,Lapida 3111000,Fluctus 20000000,Digitos 1804100",
 Fumerolas:"Carbosis 6284600,Extremus 16202800,Nitris 7500900,Aquatis 6284600",
 Fungoids:"Setisis 1670100,Stabitis 2680300,Bullarum 3703200,Gelata 3330300",
 Osseus:"Fractus 4027800,Discus 12934900,Spiralis 2404700,Pumice 3156300,Cornibus 1483000,Pellebantus 9739000",
 Recepta:"Umbrux 12934900,Deltahedronix 16202800,Conditivus 14313700",
 Shrubs:"Flabellum 1808900,Acus 7774700,Metallicum 1632500,Flammasis 10326000,Fera 1632500,Sponsae 5988000,Collum 1639800",
 Stratum:"Excutitus 2448900,Paleas 1362000,Laminamus 2788300,Araneamus 2448900,Limaxus 1362000,Cucumisis 16202800,Tectonicas 19010800,Frigus 2637500",
 Tubus:"Conifer 2415500,Sororibus 5727600,Cavas 11873200,Rosarium 2637500,Compagibus 7774700",
 Tussocks:"Pennata 5853800,Ventusa 3227700,Ignis 1849000,Cultro 1766600,Catena 1766600,Pennatis 1000000,Serrati 4447100,Albata 3252500,Propagito 1000000,Divisa 1766600,Caputus 3472400,Triticum 7774700,Stigmasis 19010800,Virgam 14313700,Capillum 7025800"};
function codEsp(x){if(x.sub!="Organic Structures")return null;const[g,i]=String(x.n||"").split(" "),e=COD_CR[g]&&COD_CR[g].split(",")[+i-1];if(!e)return null;const[n,c]=e.split(" ");return{n:`${COD_VIDA[g]||g} ${n}`,cr:+c}}
const codM=c=>(c/1e6).toLocaleString("es-ES",{minimumFractionDigits:1,maximumFractionDigits:1})+" M";
const COD_GEO=[[/^IceFumarole/,"fumarolas de hielo"],[/^Fumarole/,"fumarolas"],[/^IceGeysers/,"géiseres de hielo"],[/^Geysers/,"géiseres"],[/^Gas Vents/,"respiraderos de gas"],[/^Lava Spouts/,"surtidores de lava"]];
const COD_MAT=[[/SulphurDioxide/,"azufre"],[/SilicateVapour/,"silicatos"],[/Water/,"agua"],[/Ammonia/,"amoníaco"],[/Iron/,"hierro"],[/Nitrogen/,"nitrógeno"],[/CarbonDioxide/,"dióxido de carbono"],[/Methane/,"metano"]];
const COD_MUN=[["Earth Likes","mundo como la Tierra"],["Water Worlds","mundo acuático"],["Ammonia Worlds","mundo de amoníaco"],["High Metal Content","mundo rico en metal"],["Metal Rich","mundo metálico"],["Rocky Ice","mundo de roca y hielo"],["Rocky","mundo rocoso"],["Ice","mundo helado"]];
// [icono, nombre en español, rareza]: 5 = lo más raro; la más alta reciente sale destacada
function codNom(x){const n=String(x.n||""),s=x.sub||"";let m;
  if(/Thargoid/i.test(s))return["👾",`thargoide (${n})`,6];if(/Guardian/i.test(s))return["🗿",`resto de los Guardianes (${n})`,6];
  if(s=="Organic Structures"){const g=n.split(" ")[0];return["🌱",COD_VIDA[g]||g,0]}
  if(s=="Geology and Anomalies"){const g=COD_GEO.find(([r])=>r.test(n)),q=COD_MAT.find(([r])=>r.test(n));return["🌋",g?g[1]+(q?" de "+q[1]:""):n,1]}
  if(s=="Stars"){if(/^Neutron/.test(n))return["✨","estrella de neutrones",3];if(/Black Hole/i.test(n))return["⚫","agujero negro",4];if(m=n.match(/^(\w+) TypeGiant/))return["⭐",`gigante de tipo ${m[1]}`,2];
    if(m=n.match(/^(D\w*) Type/))return["✨",`enana blanca ${m[1]}`,2];if(m=n.match(/^([LTY]) Type/))return["🟤",`enana marrón de tipo ${m[1]}`,1];if(m=n.match(/^(\w+) Type/))return["⭐",`estrella de tipo ${m[1]}`,1];return["⭐",n,1]}
  if(s=="Gas Giants"){if(/Water Life/.test(n))return["🪐","gigante gaseoso con vida acuática",3];if(/Ammonia Life/.test(n))return["🪐","gigante gaseoso con vida de amoníaco",4];if(m=n.match(/Sudarsky Class (\w+)/))return["🪐",`gigante gaseoso de clase ${m[1]}`,1];if(/Water Giant/.test(n))return["🪐","gigante de agua",3];return["🪐",n,1]}
  if(s=="Terrestrials"){const w=COD_MUN.find(([k])=>n.includes(k)),tf=/^TRF/.test(n);if(!w)return["🌍",n,1];return[/Earth/.test(n)?"🌍":/Water/.test(n)?"🌊":"🪨",w[1]+(/ Ter /.test(n)?" con atmósfera":"")+(tf?" (terraformable)":""),/Earth/.test(n)?5:/Ammonia/.test(n)?4:/Water/.test(n)?tf?3:2:1]}
  return["🔎",n,1]}
const codDia=t=>new Date(t*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",timeZone:"Europe/Madrid"});
const codSis=(n,c)=>(D.sistemas||{})[n]?`<span class="avs" data-s="${esc(n)}">${esc(n)}</span>`:c?`${esc(n)}<button class="cp" data-cp="${esc(n)}" title="Copiar nombre" aria-label="Copiar ${esc(n)}">⧉</button>`:esc(n);
const codCer=x=>(D.sistemas||{})[x.sys]&&!(D.sistemas[x.sys].fuera)?"en uno de nuestros sistemas":x.junto?`a ${al(x.ly||0)} de ${codSis(x.junto)}`:"";
function campoHTML(){cargaCod();const cab=hjCab("🌿 CUADERNO DE CAMPO","Vida y rarezas cerca de nuestros sistemas");
  if(COD==null)return cab+`<div class="hjP"><p class="hjS">Abriendo el cuaderno…</p></div>`;
  const K=new Map();for(const x of[...COD,...(D.codice||[])]){const k=x.sys+"|"+(x.cuerpo||"")+"|"+x.n;if(!K.has(k))K.set(k,x)}
  const L=[...K.values()].sort((a,b)=>b.t-a.t);if(!L.length)return cab+sinNovedad("campo");
  const G=new Map();for(const x of L){if(!G.has(x.sys))G.set(x.sys,[]);G.get(x.sys).push(x)}
  const gen=new Set(L.filter(x=>x.sub=="Organic Structures").map(x=>codNom(x)[1])),R=L.filter(x=>L[0].t-x.t<14*86400).map(x=>[x,codNom(x)]).sort((a,b)=>b[1][2]-a[1][2]||b[0].t-a[0].t)[0];
  const Q=new Map();for(const x of L){const e=codEsp(x);if(!e||!x.cuerpo)continue;const k=x.sys+"|"+x.cuerpo;if(!Q.has(k))Q.set(k,{x,E:new Map()});Q.get(k).E.set(e.n,e.cr)}   // lo que suma cada cuerpo
  const P=[...Q.values()].map(q=>({...q,cr:[...q.E.values()].reduce((a,b)=>a+b,0)})).sort((a,b)=>b.cr-a.cr||b.x.t-a.x.t).slice(0,5);
  const S=[...G],V=COD_TODO?S:S.slice(0,6),cu=(x,n)=>x.cuerpo?x.cuerpo.startsWith(n+" ")?x.cuerpo.slice(n.length+1):x.cuerpo==n?"":x.cuerpo:"";
  return cab+`<div class="hjP cmE"><div class="hjK">— ${cr(L.length)} HALLAZGOS DESDE EL ${codDia(L[L.length-1].t)} —</div><p class="hjS">${G.size} sistemas · ${gen.size} géneros de vida distintos</p>
  ${R&&R[1][2]>1?`<div class="cmR"><div class="hjK">★ LA RAREZA</div><b>${R[1][0]} ${esc(R[1][1].charAt(0).toUpperCase()+R[1][1].slice(1))}</b><div>${R[0].cuerpo&&R[0].cuerpo!=R[0].sys?esc(R[0].cuerpo)+`<button class="cp" data-cp="${esc(R[0].sys)}" title="Copiar sistema" aria-label="Copiar ${esc(R[0].sys)}">⧉</button>`:codSis(R[0].sys,1)} · ${codCer(R[0])} · visto el ${codDia(R[0].t)}</div></div>`:""}
  ${P.length?`<div class="cmR cmT"><div class="hjK">💰 DÓNDE SE COBRA MÁS</div>${P.map(p=>`<div class="cmL"><b class="cmP cmX">${codM(p.cr)}</b><span><b>${esc(p.x.cuerpo)}</b><button class="cp" data-cp="${esc(p.x.sys)}" title="Copiar sistema" aria-label="Copiar ${esc(p.x.sys)}">⧉</button><br>${[...p.E.keys()].map(esc).join(" · ")}<br><i>${codCer(p.x)}</i></span></div>`).join("")}</div>`:""}
  ${V.map(([n,X])=>{const C=new Map();for(const x of X){const k=cu(x,n),[i,t]=codNom(x);const e=codEsp(x);if(!C.has(k))C.set(k,new Set());C.get(k).add(e?`${esc(e.n)} <b class="cmP${e.cr>=1e7?" cmX":""}">${codM(e.cr)}</b>`:esc(i=="🌱"?t:i+" "+t))}
    return`<div class="cmF"><div class="cmH"><b>${codSis(n,1)}</b><span>${X.length} hallazgo${X.length==1?"":"s"} · ${codDia(X[0].t)}</span></div><i>${codCer(X[0])}</i>${[...C].sort((a,b)=>a[0].localeCompare(b[0],"es",{numeric:true})).map(([k,T])=>`<p>${k?`<em>${esc(k)}</em> `:""}${[...T].join(" · ")}</p>`).join("")}</div>`}).join("")}
  ${S.length>6?`<button class="hjB" data-cmtodo>${COD_TODO?"Ver solo los últimos 6 sistemas":`Ver los ${S.length-6} sistemas anteriores`}</button>`:""}
  <div class="hjF">Hallazgos del códice que mandan los pilotos por EDDN, a 20 al o menos de nuestros sistemas. No se sabe quién los encontró. Si fuiste tú, cuéntaselo al almirante.<br>Precio base de Vista Genomics en millones de créditos, por las tres muestras de cada especie. Si eres el primero en registrarla en ese planeta, se cobra unas 5 veces más. Precios de la comunidad (<a href="https://ed-dsn.net/en/vista-genomics-values/" target="_blank" rel="noopener">Deep Space Network</a>): pueden cambiar.</div></div>`}
// --- 🔭 La excursión de la semana (excursiones.txt de cdsn-datos, a mano): cambia cada lunes
let EXC={ini:0,L:[]};
function excLee(t){const E={ini:0,L:[]};for(const b of String(t||"").split(/^---\s*$/m)){const e={tit:"",txt:[]};let off=false;
    for(const l of b.split("\n")){const x=l.trim();if(!x||x.startsWith("#"))continue;if(/^\[off\]$/i.test(x)){off=true;continue}
      const m=x.match(/^(inicio|orig|sis|cuerpo|pos|tipo|dibujo|llevar|autor|url|foto):\s*(.*)$/i);
      if(m){const k=m[1].toLowerCase();if(k=="inicio")E.ini=Date.parse(m[2]+"T00:00:00Z")||0;else e[k]=m[2];continue}
      if(!e.tit)e.tit=x;else e.txt.push(x)}
    if(e.tit&&e.sis&&!off){const p=(e.pos||"").split(/\s+/).map(Number);e.pos=p.length==3&&p.every(Number.isFinite)?p:null;E.L.push(e)}}
  return E}
// semanas enteras desde «inicio», con el día de España
function excSem(){if(!EXC.ini)return 0;return Math.max(0,Math.floor((Date.parse(new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"})+"T00:00:00Z")-EXC.ini)/6048e5))}
const excDe=n=>EXC.L.length?EXC.L[n%EXC.L.length]:null,excLej=e=>e.pos&&posDe("Catun")?lej(posDe("Catun"),e.pos):null;
const EXC_DIB={
 luna:`<rect width="364" height="190" fill="url(#exA)"/><g transform="rotate(-18 214 82)"><path d="M104 82a110 23 0 0 1 220 0" fill="none" stroke="#f1cfa6" stroke-width="9" opacity=".65"/><circle cx="214" cy="82" r="54" fill="url(#exP)"/><path d="M104 82a110 23 0 0 0 220 0" fill="none" stroke="#f8e0bd" stroke-width="9"/></g><path fill="#a5688f" d="M0 145 48 122 92 142 150 118 208 144 268 125 364 148V190H0z"/><path fill="#fff" opacity=".45" d="M86 72q-14 40-4 82h18q8-42-4-82-5-8-10 0z"/><path fill="#ead5e4" d="M0 162Q90 144 180 159T364 156V190H0z"/>`,
 choque:`<rect width="364" height="190" fill="#0b0d1c"/><path d="M20 160Q180 10 350 120" fill="none" stroke="#5a5f8a" stroke-dasharray="3 5"/><circle cx="142" cy="92" r="46" fill="#a9745a"/><circle cx="128" cy="78" r="9" fill="#8a5a45"/><circle cx="154" cy="112" r="12" fill="#8a5a45"/><circle cx="222" cy="86" r="35" fill="#8d8fa3"/><circle cx="232" cy="74" r="7" fill="#6d6f85"/><circle cx="216" cy="102" r="6" fill="#6d6f85"/><path fill="#ffb43c" d="m187 58 6 20 13-9-7 17 16 5-16 7 6 18-13-11-7 17-3-19-13 4 10-13-12-12 15 1z"/><path fill="#fff3c4" d="m188 76 5 9 6 5-7 5-3 9-4-9-7-4 7-5z"/>`,
 ojos:`<rect width="364" height="190" fill="#070a12"/><circle cx="182" cy="98" r="80" fill="#7a2c1c"/><path d="M106 74Q182 58 258 74M102 98Q182 84 262 98M108 126Q182 116 256 126" stroke="#9c452c" stroke-width="7" fill="none"/><g fill="#1c5a2a"><ellipse cx="150" cy="82" rx="25" ry="13"/><ellipse cx="214" cy="104" rx="21" ry="11"/><ellipse cx="166" cy="134" rx="15" ry="7"/></g><g fill="#7dff8a"><ellipse cx="150" cy="82" rx="17" ry="8"/><ellipse cx="214" cy="104" rx="14" ry="7"/><ellipse cx="166" cy="134" rx="9" ry="4"/></g><g fill="#10240f"><circle cx="150" cy="82" r="4"/><circle cx="214" cy="104" r="4"/></g>`,
 agujero:`<rect width="364" height="190" fill="#080712"/><g fill="none"><ellipse cx="130" cy="96" rx="92" ry="21" stroke="#ffb43c" stroke-width="9" opacity=".85"/><circle cx="130" cy="96" r="43" stroke="#ffe2a8" stroke-width="4"/></g><circle cx="130" cy="96" r="40" fill="#000"/><path d="M38 96a92 21 0 0 0 184 0" fill="none" stroke="#ffd27a" stroke-width="7"/><circle cx="276" cy="68" r="23" stroke="#a9d4ff" stroke-width="3"/><path d="M234 68a42 9 0 0 0 84 0" fill="none" stroke="#7ab8ff" stroke-width="5"/><circle cx="314" cy="146" r="8" fill="#e8f4ff"/>`,
 nebulosa:`<rect width="364" height="190" fill="#0a0616"/><ellipse cx="190" cy="92" rx="170" ry="84" fill="url(#exN)"/><ellipse cx="190" cy="92" rx="74" ry="48" fill="none" stroke="#ffb0d8" stroke-width="2" opacity=".5"/><circle cx="190" cy="92" r="5" fill="#fff"/><circle cx="88" cy="126" r="30" fill="#5a2a1c"/><circle cx="142" cy="142" r="15" fill="#2f7fd0"/><path fill="#58b060" d="M133 136q7-7 12 0t-3 9-9-3zM146 148q5-4 8 0t-6 5z"/>`,
 anillos:`<rect width="364" height="190" fill="#0d1a24"/><ellipse cx="238" cy="70" rx="112" ry="15" fill="none" stroke="#d9c39a" stroke-width="7" opacity=".7"/><circle cx="238" cy="70" r="50" fill="#c79a6a"/><path d="M190 58q48 12 96 0M189 78q49 12 98 0" stroke="#a97a4e" stroke-width="5" fill="none"/><path d="M126 70a112 15 0 0 0 224 0" fill="none" stroke="#ecd9b4" stroke-width="7"/><path d="M0 104Q180 30 364 126" fill="none" stroke="#9fd8c8" stroke-width="3" opacity=".6"/><path d="M0 112Q180 38 364 134" fill="none" stroke="#9fd8c8" opacity=".5"/><path fill="#24493f" d="M0 158Q180 136 364 158V190H0z"/><path fill="#7fd6b0" d="M84 158 90 62h6l6 96z"/><path fill="#c8ffe6" d="M91 62h4v-12h-4z"/><g fill="#7fe0b8" opacity=".75"><path d="M116 156a24 22 0 0 1 48 0zM170 155a18 16 0 0 1 36 0zM38 157a16 15 0 0 1 32 0z"/></g>`,
 ciudad:`<rect width="364" height="190" fill="#101426"/><circle cx="64" cy="48" r="20" fill="#d8b98c"/><path fill="#4a3b34" d="M96 190 138 104H258L306 190z"/><path fill="#33281f" d="M200 104H258L306 190H224z"/><path fill="#6d7486" d="M112 96H284V106H112z"/><path fill="#8b93a8" d="M140 96V74h22v22zM168 96V52h18v44zM192 96V66h26v30zM224 96V78h24v18z"/><path d="M114 106 132 122M282 106 264 122M128 106 142 118M268 106 256 118" stroke="#6d7486" stroke-width="5"/><g fill="#ffd27a"><path d="M145 80h4v4h-4zM153 86h4v4h-4zM173 60h4v4h-4zM173 74h4v4h-4zM198 72h4v4h-4zM208 82h4v4h-4zM230 84h4v4h-4z"/></g><path fill="#ff8c00" d="M262 84h13l5 6h-22z"/><circle cx="263" cy="92" r="4" fill="#ddd"/><circle cx="276" cy="92" r="4" fill="#ddd"/><path d="M254 86h-14M256 91h-10" stroke="#ffb43c" stroke-width="2"/>`,
 gigante:`<rect width="364" height="190" fill="#140606"/><circle cx="252" cy="104" r="138" fill="#ff5a28" opacity=".18"/><circle cx="252" cy="104" r="118" fill="#d8391a"/><circle cx="244" cy="98" r="92" fill="#f0602a"/><circle cx="234" cy="92" r="58" fill="#ff9148"/><path d="M160 66q30 14 52-4M176 142q34-18 70 4M268 46q24 18 52 10" stroke="#a82410" stroke-width="7" fill="none" opacity=".6"/><circle cx="58" cy="122" r="11" fill="#2a0d0a"/><path d="M58 111a11 11 0 0 1 0 22" fill="#ff8a4a"/><circle cx="96" cy="60" r="4" fill="#ffb27a"/>`,
 percebes:`<rect width="364" height="190" fill="#07131a"/><circle cx="292" cy="44" r="16" fill="#9ecbff" opacity=".85"/><path fill="#1c2f33" d="M0 118 40 92 84 120H280L322 88 364 116V190H0z"/><path fill="#12211f" d="M0 156Q182 116 364 156V190H0z"/><g fill="#3c5a44"><path d="M176 158Q150 98 184 58q30 42 12 100zM120 162q-24-44-2-76 24 32 14 76zM236 162q-14-46 10-78 22 36 6 78z"/></g><g fill="#7dffb0"><circle cx="184" cy="84" r="5"/><circle cx="180" cy="106" r="4"/><circle cx="190" cy="124" r="4"/><circle cx="120" cy="106" r="4"/><circle cx="124" cy="126" r="3"/><circle cx="244" cy="104" r="4"/><circle cx="242" cy="126" r="3"/></g><path d="M150 164Q120 172 92 168M206 164q40 10 70 4" stroke="#3c5a44" stroke-width="5" fill="none"/>`,
 sol:`<rect width="364" height="190" fill="#070a16"/><circle cx="-14" cy="96" r="72" fill="#ffc53d"/><circle cx="-14" cy="96" r="84" fill="#ffc53d" opacity=".2"/><circle cx="84" cy="96" r="4" fill="#b7a58f"/><circle cx="106" cy="96" r="7" fill="#e6c07a"/><circle cx="134" cy="96" r="9" fill="#3f8fe0"/><path fill="#5fc070" d="M128 92q6-6 10 0t-4 8-6-8z"/><circle cx="148" cy="86" r="2.5" fill="#ddd"/><circle cx="168" cy="96" r="6" fill="#d8693f"/><circle cx="214" cy="96" r="24" fill="#d9a877"/><path d="M191 90h46M192 104h44" stroke="#a9744a" stroke-width="5"/><ellipse cx="224" cy="105" rx="6" ry="3.5" fill="#c2452c"/><circle cx="284" cy="96" r="17" fill="#e8d3a0"/><ellipse cx="284" cy="96" rx="32" ry="7" fill="none" stroke="#f6e6bf" stroke-width="4"/><circle cx="336" cy="96" r="9" fill="#8fd3e0"/><path d="M318 34h12M324 28v12M312 46l24-24" stroke="#fff" stroke-width="2"/><path d="M314 26a9 9 0 0 1 14 12z" fill="#dfe6f2"/>`,
 jets:`<rect width="364" height="190" fill="#060a18"/><path fill="#9fd0ff" opacity=".35" d="M196 88 262 0H318L206 92zM188 100 118 190H60L178 96z"/><path fill="#e6f4ff" opacity=".7" d="M196 90 286 0H298L202 94zM188 98 96 190H84L182 94z"/><circle cx="192" cy="94" r="24" fill="#cfe8ff" opacity=".35"/><circle cx="192" cy="94" r="14" fill="#fff"/><ellipse cx="206" cy="104" rx="104" ry="30" fill="none" stroke="#5a6f9a" stroke-dasharray="3 5"/><circle cx="288" cy="122" r="13" fill="#6a5a55"/><path d="M280 113a13 13 0 0 1 14 0" stroke="#ffd9b0" stroke-width="3" fill="none"/>`};
function excDib(e){const X=[[24,20],[66,42],[118,14],[336,22],[44,70],[322,58],[20,118],[348,104]];
  return`<svg viewBox="0 0 364 190" role="img" aria-label="Dibujo: ${esc(e.tit)}"><defs><linearGradient id="exA" x2="0" y2="1"><stop stop-color="#23102f"/><stop offset=".55" stop-color="#9b3b78"/><stop offset="1" stop-color="#f3a0b4"/></linearGradient><linearGradient id="exP" x2=".6" y2="1"><stop stop-color="#f6d6b0"/><stop offset=".5" stop-color="#c98b86"/><stop offset="1" stop-color="#4d2450"/></linearGradient><radialGradient id="exN"><stop stop-color="#9ff0ff"/><stop offset=".35" stop-color="#7a4ad0" stop-opacity=".8"/><stop offset=".7" stop-color="#d04a8a" stop-opacity=".5"/><stop offset="1" stop-color="#d04a8a" stop-opacity="0"/></radialGradient></defs>${EXC_DIB[e.dibujo]||EXC_DIB.luna}<g fill="#fff" opacity=".8">${X.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1"/>`).join("")}</g></svg>`}
// v2.77: foto del juego, en excursiones/ de esta web: «archivo.jpg | autor | gec»; si falta o no carga, se queda el dibujo
function excFoto(e){const [f,a,g]=(e.foto||"").split("|").map(x=>x.trim());return/^[\w-]+\.(jpe?g|webp|png)$/i.test(f)&&a?{u:"excursiones/"+f,a,g:/^gec$/i.test(g||"")}:null}
function excImg(e){const f=excFoto(e);if(!f)return excDib(e);
  return`<figure class="exFo"><a href="${esc(f.u)}" target="_blank" rel="noopener" title="Ver la foto entera"><img src="${esc(f.u)}" alt="Captura del juego: ${esc(e.tit)}"></a>${excDib(e)}<figcaption>📷 ${esc(f.a)}${f.g?" · GEC de EDAstro":""}</figcaption></figure>`}
function excPie(e){const f=excFoto(e);return f?`<span class="exPf">Foto: captura de <i>Elite Dangerous</i> ${f.g?`de ${esc(f.a)}, sacada del catálogo GEC con la misma licencia y reducida o recortada`:`hecha por ${esc(f.a)}`}.</span>`:"El dibujo es de La Crónica, no una captura. ¿Has estado aquí? Manda tu captura al almirante y sale con tu nombre."}
function excCuerpo(e,hoy){const d=excLej(e),u=/^https:\/\/[^\s"<>]+$/.test(e.url||"")?e.url:"";
  return`${e.tipo?`<div class="exK">${esc(e.tipo.toUpperCase())}</div>`:""}<h3>${esc(e.tit)}</h3>${e.orig?`<i class="exO">${esc(e.orig)}</i>`:""}<p>${negritas(e.txt.join(" "))}</p>
  <div class="exD">${d!=null?`<div><b>${cr(d)} al</b>desde Catun</div><div><b>${cr(Math.ceil(d/60))} saltos</b>o más, con 60 al por salto</div>`:""}<div class="exS"><b>${esc(e.sis)}<button class="cp" data-cp="${esc(e.sis)}" title="Copiar sistema" aria-label="Copiar ${esc(e.sis)}">⧉</button></b>${e.cuerpo?`cuerpo ${esc(e.cuerpo)}`:"sistema"}</div></div>
  ${e.llevar?`<div><b class="exO">Qué llevar:</b> ${esc(e.llevar)}</div>`:""}<div class="exF">${e.autor?`Lugar enviado por ${esc(e.autor)}. `:""}${u?`<a href="${esc(u)}" target="_blank" rel="noopener">Ver la ficha original ↗</a> · `:""}Resumen en español del catálogo GEC de EDAstro, <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/deed.es" target="_blank" rel="noopener">CC BY-NC-SA 3.0</a>. ${hoy?excPie(e):''}</div>`}
function excHTML(){const cab=hjCab("🔭 LA EXCURSIÓN DE LA SEMANA","Para salir un rato de la burbuja"),n=excSem(),e=excDe(n);if(!e)return cab+sinNovedad("excursion");
  const A=[];for(let i=n-1;i>=0&&A.length<Math.min(8,EXC.L.length-1);i--)A.push(excDe(i));
  return cab+`<div class="exc">${excImg(e)}<div class="exI">${excCuerpo(e,1)}</div></div>${A.length?`<div class="exA"><div class="exK">EXCURSIONES ANTERIORES</div>${A.map(x=>`<details><summary>${esc(x.tit)}${excLej(x)!=null?` <span>· ${cr(excLej(x))} al</span>`:""}</summary>${excCuerpo(x)}</details>`).join("")}</div>`:""}`}
function excPortada(){const e=excDe(excSem());if(!e)return"";const d=excLej(e);
  return`<div class="exAv" data-c="excursion">🔭 <b>Excursión de la semana</b> · ${esc(e.tit)}${d!=null?`, a ${cr(d)} al de Catun`:""} · <u>ver el viaje</u></div>`}
// ---------- v1.21: La Cronica con imagenes: dibujo por tipo, imagen con datos y que hacer ----------
function tipoNot(n){const x=String(n[1]),i=icono(x),s=n[2];
  if(s=="cronica")return"almirante";if(s=="resumen")return"resumen";if(s=="vecindario")return"vecindario";if(s=="thargoides")return"thargoides";
  if(i.startsWith("🛬"))return"llega";if(i.startsWith("🏁"))return"fin";if(i.startsWith("✉"))return"elecciones";
  if(i.startsWith("🚨")&&/Retirada/.test(x)||/ya no está/.test(x)||/Riesgo de retirada/.test(x))return"retirada";
  if(s=="conflictos"&&!i.startsWith("📉")&&!i.startsWith("⬆")&&!i.startsWith("🔻")&&!i.startsWith("🕵"))return/Elecciones/.test(x)?"elecciones":"guerra";
  if(i.startsWith("🆕")||(i.startsWith("📣")&&/Expansión/.test(x)))return"nuestra";
  if(i.startsWith("🏃"))return"huida";
  return{obras:"obra",estaciones:"estacion",poblacion:"poblacion",actividad:"actividad",conflictos:"rival",expansion:"nuestra"}[s]||"otra"}
const IL={   // dibujos de 100x70
 fin:`<path d="M30 10 L30 62" stroke="#f2e6d6" stroke-width="2.5"/><path d="M32 10 h36 v22 h-36Z" fill="#f2e6d6"/><path d="M32 10 h9 v5.5 h-9Z M50 10 h9 v5.5 h-9Z M41 15.5 h9 v5.5 h-9Z M59 15.5 h9 v5.5 h-9Z M32 21 h9 v5.5 h-9Z M50 21 h9 v5.5 h-9Z M41 26.5 h9 v5.5 h-9Z M59 26.5 h9 v5.5 h-9Z" fill="#1a1208"/>`,
 guerra:`<path d="M14 35 L40 20 L40 50Z" fill="#5aaaff"/><path d="M86 35 L60 20 L60 50Z" fill="#ff4632"/><line x1="42" y1="30" x2="58" y2="26" stroke="#ffd228" stroke-width="2.5"/><line x1="42" y1="40" x2="58" y2="44" stroke="#ffd228" stroke-width="2.5"/><circle cx="50" cy="35" r="4" fill="#ffd228"/>`,
 elecciones:`<rect x="30" y="34" width="40" height="28" rx="3" fill="#7f77dd"/><rect x="40" y="30" width="20" height="5" rx="1" fill="#3c3489"/><rect x="43" y="10" width="14" height="22" rx="1" fill="#f2e6d6"/><line x1="46" y1="16" x2="54" y2="16" stroke="#7f77dd"/><line x1="46" y1="21" x2="52" y2="21" stroke="#7f77dd"/><circle cx="50" cy="48" r="6" fill="none" stroke="#f2e6d6" stroke-width="1.5"/>`,
 llega:`<ellipse cx="80" cy="35" rx="11" ry="22" fill="none" stroke="#5adc78" stroke-width="2.5"/><path d="M14 24 L34 29 L14 34Z" fill="#ff8c00"/><path d="M24 38 L44 43 L24 48Z" fill="#ff8c00"/><path d="M42 28 L64 34 L42 40Z" fill="#ffb366"/>`,
 vecindario:`<circle cx="30" cy="35" r="20" fill="none" stroke="#3a2a12" stroke-dasharray="3 3"/><circle cx="30" cy="35" r="6" fill="#ff8c00"/><line x1="36" y1="33" x2="70" y2="18" stroke="#ff8c00" stroke-width="1.5"/><line x1="36" y1="37" x2="72" y2="50" stroke="#ff8c00" stroke-width="1.5"/><circle cx="76" cy="16" r="5" fill="#5adc78"/><circle cx="78" cy="52" r="5" fill="#5adc78"/>`,
 nuestra:`<line x1="34" y1="12" x2="34" y2="62" stroke="#f2e6d6" stroke-width="2.5"/><path d="M36 12 L72 20 L36 30Z" fill="#ff8c00"/><circle cx="34" cy="62" r="4" fill="#5adc78"/><path d="M50 52 l6 -6 l6 6" fill="none" stroke="#5adc78" stroke-width="2.5"/>`,
 huida:`<path d="M64 26 L84 31 L64 36Z" fill="#b06a10"/><path d="M54 40 L74 45 L54 50Z" fill="#b06a10"/><line x1="16" y1="31" x2="56" y2="31" stroke="#3a2a12" stroke-dasharray="4 3"/><line x1="16" y1="45" x2="46" y2="45" stroke="#3a2a12" stroke-dasharray="4 3"/>`,
 obra:`<circle cx="56" cy="38" r="20" fill="none" stroke="#888780" stroke-width="4" stroke-dasharray="20 9"/><rect x="51" y="33" width="10" height="10" fill="#b4b2a9"/><line x1="20" y1="10" x2="20" y2="62" stroke="#ffd228" stroke-width="2.5"/><line x1="20" y1="12" x2="44" y2="12" stroke="#ffd228" stroke-width="2.5"/><line x1="42" y1="12" x2="42" y2="22" stroke="#888780"/>`,
 estacion:`<circle cx="50" cy="35" r="22" fill="none" stroke="#5aaaff" stroke-width="3"/><circle cx="50" cy="35" r="9" fill="#5aaaff"/><line x1="28" y1="35" x2="72" y2="35" stroke="#5aaaff" stroke-width="2"/><line x1="50" y1="13" x2="50" y2="57" stroke="#5aaaff" stroke-width="2"/>`,
 retirada:`<path d="M50 8 L72 17 L70 40 Q66 56 50 63 Q34 56 30 40 L28 17Z" fill="#2a0b07" stroke="#ff4632" stroke-width="2.5"/><path d="M51 12 L45 28 L54 34 L44 48 L50 61" fill="none" stroke="#ff4632" stroke-width="2"/>`,
 poblacion:`<circle cx="36" cy="26" r="7" fill="#ff6ec8"/><path d="M24 54 Q36 34 48 54Z" fill="#ff6ec8"/><circle cx="62" cy="24" r="8" fill="#ffb3e0"/><path d="M48 56 Q62 32 76 56Z" fill="#ffb3e0"/>`,
 actividad:`<polyline points="10,45 28,45 36,22 46,58 56,30 64,45 90,45" fill="none" stroke="#5adc78" stroke-width="3"/>`,
 rival:`<polyline points="14,54 34,44 52,48 70,26 86,18" fill="none" stroke="#ff4632" stroke-width="3"/><path d="M80 14 L90 16 L86 25Z" fill="#ff4632"/>`,
 resumen:`<line x1="18" y1="60" x2="84" y2="60" stroke="#3a2a12"/><rect x="24" y="38" width="10" height="22" fill="#5adc78"/><rect x="40" y="26" width="10" height="34" fill="#2fae55"/><rect x="56" y="32" width="10" height="28" fill="#5adc78"/><rect x="72" y="14" width="10" height="46" fill="#1d8a42"/>`,
 almirante:`<path d="M50 10 L56 26 L73 26 L59 36 L64 53 L50 43 L36 53 L41 36 L27 26 L44 26Z" fill="#ffd228"/><rect x="30" y="56" width="40" height="6" rx="2" fill="#b06a10"/>`,
 thargoides:`<path d="M50 14 L60 30 L80 30 L64 42 L70 60 L50 48 L30 60 L36 42 L20 30 L40 30Z" fill="none" stroke="#5adc78" stroke-width="2.5"/><circle cx="50" cy="38" r="6" fill="#5adc78"/>`,
 otra:`<circle cx="50" cy="35" r="16" fill="none" stroke="#b06a10" stroke-width="2.5"/><circle cx="50" cy="35" r="4" fill="#ff8c00"/>`};
const ilus=(k,w)=>`<svg class="ilu" viewBox="0 0 100 70" width="${w}" height="${Math.round(w*.7)}" aria-hidden="true">${IL[k]||IL.otra}</svg>`;
function conDe(n){const s=(D.sistemas||{})[n[4]];if(!s)return null;const m=String(n[1]).match(/contra \*\*(.+?)\*\*/);
  return(s.conflictos||[]).find(c=>!m||c.contra==m[1])||null}
function barraGuerra(c,w){   // los 7 dias: G verde, P rojo, = gris, hoy amarillo, por jugar punteado
  if(!c)return"";const r=c.res||[],ini=(c.res_desde||1)-1,dia=c.dia||0,W=w||300,k=W/7;let h=`<svg class="dat" viewBox="0 0 ${W} 30" width="${W}" height="30" role="img" aria-label="Marcador ${c.ganados||0}-${c.perdidos||0}">`;
  for(let i=0;i<7;i++){const x=i*k+1,res=i<ini?"?":r[i-ini],hoy=i==dia-1&&c.estado!="pending";
    const col=hoy?"#ffd228":res=="G"?"#5adc78":res=="P"?"#ff4632":res=="="?"#6a5a40":res=="?"?"#3a2a12":"";
    h+=col?`<rect x="${x}" y="3" width="${k-3}" height="20" rx="3" fill="${col}"/>`:`<rect x="${x}" y="3" width="${k-3}" height="20" rx="3" fill="none" stroke="#3a2a12" stroke-dasharray="3 2"/>`;
    h+=`<text x="${x+(k-3)/2}" y="17" text-anchor="middle" font-size="10" fill="${col&&col!="#3a2a12"?"#000":"#b06a10"}" font-family="system-ui">${hoy?"HOY":res=="G"?"✓":res=="P"?"✗":res=="="?"=":"D"+(i+1)}</text>`}
  return h+`</svg><div class="sub">Van ${c.ganados||0}-${c.perdidos||0} · gana quien llegue antes a 4 días</div>`}
function lineaInf(s,w,hh){   // influencia de los ultimos 7 dias, con la raya del 5 %
  const p=(s&&s.hinf||[]).filter(x=>x[0]>now()-7*86400);if(s&&s.inf!=null&&(!p.length||(s.t||0)>p[p.length-1][0]+600))p.push([s.t||now(),s.inf]);if(p.length<2||p[p.length-1][0]-p[0][0]<3600)return"";
  const W=w||300,H=hh||46,t0=p[0][0],t1=p[p.length-1][0]||t0+1,vs=p.map(x=>x[1]),mn=Math.min(4,...vs),mx=Math.max(...vs)+.5;
  const X=t=>4+(W-8)*(t-t0)/Math.max(1,t1-t0),Y=v=>H-4-(H-8)*(v-mn)/Math.max(.1,mx-mn),ul=p[p.length-1][1],baja=ul<p[0][1];
  return`<svg class="dat" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Influencia 7 días">`+(mn<5?`<line x1="0" x2="${W}" y1="${Y(5)}" y2="${Y(5)}" stroke="#ff4632" stroke-dasharray="4 3"/>`:"")
    +`<polyline points="${p.map(x=>X(x[0]).toFixed(1)+","+Y(x[1]).toFixed(1)).join(" ")}" fill="none" stroke="${baja?"#ff4632":"#5adc78"}" stroke-width="2"/>`
    +`<circle cx="${X(t1)}" cy="${Y(ul)}" r="3.5" fill="${baja?"#ff4632":"#5adc78"}"/></svg><div class="sub">Influencia de CDSN, 7 días: ${p[0][1].toFixed(1).replace(".",",")} → ${ul.toFixed(1).replace(".",",")} %</div>`}
function mapaVec(n,w){   // origen de la otra faccion y nuestros sistemas a su alcance
  const m=String(n[1]).match(/^\S*\s*\*\*(.+?)\*\*/),a=m&&(D.vec_av||{})[m[1]];if(!a)return"";
  const ob=Object.entries(a.obj||{}).sort((x,y)=>x[1]-y[1]).slice(0,4),W=w||300,H=26+ob.length*22;if(!ob.length)return"";
  let h=`<svg class="dat" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Alcance de la expansión"><circle cx="34" cy="${H/2}" r="8" fill="#ff8c00"/><text x="34" y="${H/2+20}" font-size="9" text-anchor="middle" fill="#b06a10" font-family="system-ui">${esc((a.orig||[""])[0]).slice(0,14)}</text>`;
  ob.forEach(([s,d],i)=>{const y=16+i*22;h+=`<line x1="44" y1="${H/2}" x2="${W*.45-8}" y2="${y}" stroke="#ff8c00" stroke-width="1.2"/><circle cx="${W*.45}" cy="${y}" r="6" fill="#5adc78"/><text x="${W*.45+12}" y="${y+4}" font-size="11" fill="#f2e6d6" font-family="system-ui">${esc(s)} · ${Math.round(d)} al</text>`});
  return h+`</svg>`}
function datosImg(n,w){const k=tipoNot(n),s=(D.sistemas||{})[n[4]];
  if(k=="guerra"||k=="elecciones")return barraGuerra(conDe(n),w);
  if(k=="vecindario")return mapaVec(n,w);
  if(["retirada","llega","rival","nuestra","poblacion","huida"].includes(k))return lineaInf(s,w);
  return""}
function accion(n){const k=tipoNot(n),s=n[4]?`<b>${esc(n[4])}</b>`:"el sistema",c=conDe(n);
  return{guerra:`⚔ Hoy cuenta: bonos de combate en las zonas de conflicto de ${s}${c&&c.mio?" · nos jugamos "+esc(c.mio):""}`,
    elecciones:`✉ Hoy cuenta: misiones, comercio y datos para CDSN en ${s} (sin combate)`,
    retirada:`🚨 Necesita ayuda: misiones de CDSN, comercio con beneficio y datos de exploración en ${s}`,
    llega:`🛡 Defiende ${s}: misiones de CDSN para no perder terreno frente al recién llegado`,
    rival:`🛡 Frena al rival en ${s}: misiones de CDSN con recompensa de influencia`,
    nuestra:`🛸 Un empujón en ${s}: misiones de influencia para CDSN`,
    vecindario:`🔭 Atentos: si llega a un sistema nuestro, toca reforzarlo`,
    resumen:`📊 Mira en la pestaña Consejos dónde hace más falta hoy`}[k]||""}

// ---------- noticia fija: franja arriba y hemeroteca (escucha v11.7: D.fija y D.hemeroteca) ----------
function revisaFija(){const b=document.getElementById("fijaBar");if(!b)return;
  b.hidden=true;return;   // v1.30: sin franja; la noticia fija va entera en La Crónica
  b.innerHTML=`📌 <b>${esc(FIJA[0][0])}</b>${FIJA.length>1?` y ${FIJA.length-1} más`:""} · toca para leer`;b.hidden=false}
document.getElementById("fijaBar").onclick=()=>{vista("cro");scrollTo({top:document.getElementById("vCro").offsetTop-10,behavior:"smooth"})};
function hemeroteca(){
  const f=t=>new Date(t*1000).toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",year:"2-digit"}),H=hemLee();
  let h=`<div class="heme"><div class="hemeT">HEMEROTECA · Comunicados del Almirante</div>`;
  const desde=(D.fija||{}).desde;
  for(const[t]of FIJA.slice().reverse())h+=`<div class="hemeI"><span class="hemeF">📌 AHORA${desde?"<br>desde "+f(desde):""}${vzB("com|"+t)}</span><span><b>${negritas(t)}</b></span></div>`;
  for(const x of H){const tx=x.txt,I=x.I;h+=`<div class="hemeI"><span class="hemeF">${f(x.desde)}<br>– ${f(x.hasta)}${vzB("com|"+x.tit)}</span><details><summary><b>${negritas(x.tit)}</b> <span class="sub">▸ leer</span></summary><div class="porE" style="margin-top:4px">${fijImg(I)}${negritas(tx).replace(/\n/g,"<br>")||(I.length?"":"<i>(sin texto)</i>")}</div>${pdfBtn(x.tit)}</details></div>`}
  if(!FIJA.length&&!H.length)h+=`<p class="sub">Aún no hay comunicados guardados${D.hemeroteca?"":" (la hemeroteca la guarda el escucha v11.7)"}.</p>`;
  return h+`</div>`}

// ---------- pestaña Consejos: como ayudar a CDSN (guias de NEWP y pruebas de jugadores) ----------
const CONS_TXT=`<h3>Subir la influencia de CDSN</h3><ul>
<li>Haz misiones de <b>Caballeros de Sion</b> y elige siempre la recompensa de <b>influencia</b> (+INF). Mira quién da cada misión: el tablón tiene las de todas las facciones.</li>
<li><b>Mezcla</b> actividades: misiones, comercio con beneficio, datos de exploración y recompensas de CDSN. Repetir siempre lo mismo rinde cada vez menos.</li>
<li>Vende con <b>beneficio</b> en estaciones de CDSN (también lo minado) y entrega allí los datos en Cartografía Universal.</li>
<li>Entrega <b>antes del tick</b>: cuenta para el día en que se entrega.</li>
<li>Los sistemas <b>pequeños</b> (poca población) se mueven más rápido: ahí cunde más el trabajo.</li>
<li>Donar dinero o mercancía no paga, pero sube mucho la reputación y abre mejores misiones.</li>
<li>Misiones de <b>masacre</b> (matar piratas) y de <b>asesinato</b> (señores piratas) de CDSN, en paz o en guerra: con +INF suben muchísimo. Además, las recompensas de esos piratas que haya emitido <b>CDSN</b> también le dan influencia al cobrarlas en el sistema.</li></ul>
<h3>🧳 Transporte de pasajeros</h3><ul>
<li>En la <b>Sala de pasajeros</b> cada contrato es de una facción: acepta solo los de <b>Caballeros de Sion</b> y elige la recompensa con más <b>+INF</b>.</li>
<li>Los grupos (turistas, trabajadores, refugiados) son rápidos y seguros, y dan buena influencia.</li>
<li>Cuidado con los pasajeros <b>buscados</b>: si te escanean al entrar en una estación de CDSN es un delito en su sistema y falla la misión. Usa navegación silenciosa o disipadores de calor, o no los cojas.</li>
<li>Los VIP cancelan si les escanean, si la nave recibe daño o si tardas: una misión fallida <b>baja</b> a CDSN.</li>
<li>Rinden más en <b>elecciones</b> (actividad pacífica que suma días) y en sistemas en <b>Auge</b>; en Hambruna, Brote o Guerra salen evacuaciones que también suman si las da CDSN.</li></ul>
<h3>Lo que hace bajar a CDSN</h3><ul>
<li>Fallar o abandonar misiones de CDSN.</li>
<li>Vender con <b>pérdidas</b> o en el <b>mercado negro</b> de sus estaciones.</li>
<li>Cometer delitos en sus sistemas.</li>
<li>Cobrar en sus sistemas recompensas emitidas por <b>otras facciones</b>: la influencia va a la facción que <b>emitió</b> la recompensa, no a CDSN ni al dueño de la estación. <i>(Pendiente de investigación: puede haber cambiado con Law & Disorder.)</i></li>
<li>Matar <b>naves de seguridad</b> (Autoridad del Sistema) en sistemas de CDSN: es de lo que más hunde a la facción que controla y puede traer <b>Disturbios</b> o <b>Confinamiento</b>.</li></ul>
<h3>⚖ Delitos y mala fama</h3>
<p>Cambió con <b>Law & Disorder</b> (9/12/2026). El <b>escáner de órdenes de muerte</b> (Kill Warrant Scanner) ya no existe: te devolvieron su precio en créditos.</p><ul>
<li><b>Aún puedes librarte</b>: un delito empieza como recompensa <b>sin confirmar</b> (Unconfirmed Bounty). Si te vas antes de que la autoridad te escanee, se borra. Si te escanean, queda confirmada.</li>
<li>Atacar a <b>otro comandante</b> es distinto: la recompensa es inmediata, salvo que tenga apagado el aviso de delitos, el sistema esté deshabitado o seáis de potencias rivales.</li>
<li>La <b>mala fama</b> (Notoriety) ahora es de la <b>nave</b>, no tuya. El nivel de delito (Crime Tier) sí es tuyo, y va aparte con cada facción.</li></ul>
<div class="tw" style="padding:0"><table><tr><th>Nivel</th><th>Cómo se limpia</th></tr>
<tr><td class=num>0</td><td>Estás limpio</td></tr>
<tr><td class=num>1 y 2</td><td>Pagando en un <b>contacto administrativo</b> (Administrative Contact), o cuando te escanea la autoridad</td></tr>
<tr><td class=num>3</td><td>Entregándote: vas a prisión</td></tr>
<tr><td class=num>4 y 5</td><td>Solo con un <b>limpiador de antecedentes</b> (Record Cleaner). Los hay en algunos sistemas <b>Criminales</b> de seguridad media o alta. Mientras tanto, la autoridad dispara</td></tr></table></div>
<ul><li>Los <b>Factores Interestelares</b> (Interstellar Factors) ya no existen: no cuentes con ellos para pagar.</li>
<li>Antes de trabajar para CDSN, mira que <b>no debas nada</b> en ese sistema.</li></ul>
<h3>⚔ Guerras</h3><ul>
<li>Duran de 4 a 7 días. Gana el primero que gana <b>4 días</b>, o el que ya no puede ser alcanzado. El marcador sale en la tabla y en Hoy.</li>
<li>Cada día va de tick a tick y lo gana el bando con más actividad de guerra: <b>zonas de conflicto ganadas</b>, bonos de combate y misiones de combate.</li>
<li>Lo que más pesa es <b>ganar zonas de conflicto</b>; los bonos sirven sobre todo para desempatar.</li>
<li>Truco: la <b>zona ganada</b> suma al marcador el día en que la ganas (al acabar la batalla) y los <b>bonos</b> el día en que los cobras. Gana la zona <b>antes del tick</b> y cobra los bonos <b>después</b>: cuenta para dos días.</li>
<li>Zonas: baja (solo ganar), media (Fuerzas Especiales o corresponsales), alta (2–3 objetivos, capitanes y naves capitales si hay superpotencia).</li>
<li>Durante la guerra la influencia está <b>congelada</b>. Al acabar, la diferencia queda en 8, 4 o 0 puntos según los días ganados, y el que pierde se queda sin el activo en disputa.</li></ul>
<h3>✉ Elecciones</h3><ul>
<li>Se ganan <b>sin violencia</b>: misiones, comercio con beneficio y datos de exploración en estaciones de CDSN.</li>
<li>Mismo marcador que la guerra: gana quien llegue a 4 días.</li></ul>
<h3>Umbrales del BGS</h3><div class="tw" style="padding:0"><table><tr><th>Influencia</th><th>Qué pasa</th></tr>
<tr><td class=num>75 % o más</td><td>Expansión a un sistema cercano (aviso CERCA DE EXPANSIÓN desde el 70 %)</td></tr>
<tr><td class=num>Igual que otra, &gt; 7 %</td><td>Guerra o elecciones; la influencia queda congelada</td></tr>
<tr><td class=num>5 % o menos</td><td>Aviso RIESGO RETIRADA</td></tr>
<tr><td class=num>Menos del 2,5 %</td><td>Retirada: 1 día pendiente y unos 5–6 activos. Si en el último tick CDSN sigue por debajo del 2,5 %, sale del sistema; si ha subido, se salva</td></tr>
<tr><td class=num>1 %</td><td>Mínimo; nunca baja de ahí</td></tr></table></div>
<h3>Según el estado del sistema</h3><ul>
<li><b>Auge</b>: las misiones de comercio ayudan más.</li>
<li><b>Fallo de infraestructura</b>: sube la demanda de comida y maquinaria; buen momento para llevarlas.</li>
<li>Expansión, retirada y brotes bajan la riqueza del sistema.</li></ul>
<h3>Otros consejos</h3><ul>
<li><b>Comercio</b>: mercados actualizados hace menos de 6 horas y no vender más de lo que piden. Rutas en Spansh o Inara.</li>
<li><b>Exploración</b>: los mundos tipo Tierra y acuáticos terraformables pagan más (hasta 3,2 M con DSS y primer descubrimiento).</li>
<li><b>Colonización</b>: si se coloniza expandiendo desde un sistema de CDSN, la primera estación es de CDSN. Reclamar cuesta 25 M y solo a menos de 15 al.</li>
<li><b>En Abierto</b>: ante un ganker, sométete a la interdicción, 4 pips a escudos y 2 a motores, y salto de alta estela. Nunca te desconectes en combate.</li></ul>
<div class="fnt">El BGS no tiene manuales oficiales: esto sale de las guías de <a href="https://newp.io/faction" target="_blank" rel="noopener">NEWP</a> y de pruebas de jugadores en el foro de Frontier e Inara.</div>`;
// ---------- v1.23: pestaña Miembros (miembros.txt + fotos en miembros/) ----------
let MIE_Q="",MIE_AB=new Set();
// v1.24: tarjeta del arquitecto en la ficha (grande si es de CDSN; al tocarla abre Miembros)
function arqCard(n){const a=arqDe(n);
  if(a&&esMiem(a))return`<div data-mie="${esc(MIEM.get(a.toLowerCase().trim()))}" style="display:flex;gap:10px;align-items:center;margin:6px 0;padding:6px 8px;border:1px solid #c9a36a;border-radius:8px;background:rgba(201,163,106,.08);cursor:pointer">${AV(a,56)}<div>🏗 <b>Sistema diseñado por CMDR ${esc(a)}</b><div class="sub">🛡 miembro de Caballeros de Sion · toca para verlo</div></div></div>`;
  return`<div class="sub" style="margin:4px 0">🏗 Arquitecto: ${arqTxt(n)}</div>`}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-mie]");if(!t)return;
  MIE_Q=t.dataset.mie;MIE_AB.add(t.dataset.mie);const f=document.getElementById("rfull");if(f&&!f.hidden){f.hidden=true;document.body.style.overflow=""}
  vista("mie");window.scrollTo(0,0)});
function pintaMie(){const v=document.getElementById("vMie");if(!v)return;
  const L=[...MIEM.values()],q=MIE_Q.toLowerCase();
  const S=D?Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null):[];
  const dis=n=>S.filter(s=>arqDe(s.sys).toLowerCase()==n.toLowerCase()).map(s=>s.sys);
  const F=L.filter(n=>!q||n.toLowerCase().includes(q));
  v.innerHTML=`<div class="cons" style="max-width:1100px"><h3>🛡 Miembros de Caballeros de Sion</h3>
<p><b>${L.length}</b> comandantes en el escuadrón (lista del juego, se repasa <b>una vez al mes</b>). 🏗 = arquitecto de algún sistema donde está CDSN.</p>
<div class="ctl" style="padding:0 0 8px"><input type="search" id="mieQ" placeholder="Buscar comandante..." value="${esc(MIE_Q)}"></div>
<div class="mieG">${F.map(n=>{const d=dis(n),ab=MIE_AB.has(n);return`<div class="mieC" data-m="${esc(n)}" style="${d.length?"cursor:pointer;":""}${ab?"grid-column:1/-1;flex-wrap:wrap":""}">${AV(n,48)}<div><b>${esc(n)}</b>${d.length?`<div class="sub">🏗 ${d.length} sistema${d.length>1?"s":""} ${ab?"▾":"▸"}</div>`:""}</div>${ab?`<div style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">${d.map(x=>`<span data-s="${esc(x)}" style="border:1px solid var(--l);border-radius:6px;padding:3px 8px;color:#ff8c00;cursor:pointer">${esc(x)}</span>`).join("")}</div>`:""}</div>`}).join("")||'<p class="sub">Nadie con ese nombre.</p>'}</div></div>`;
  const i=document.getElementById("mieQ");i.oninput=()=>{MIE_Q=i.value;const p=i.selectionStart;pintaMie();const j=document.getElementById("mieQ");j.focus();j.setSelectionRange(p,p)};
  v.querySelector(".mieG").onclick=e=>{const s_=e.target.closest("[data-s]");if(s_){abreFicha(s_.dataset.s);return}
    const c=e.target.closest("[data-m]");if(!c)return;const n=c.dataset.m;if(!dis(n).length)return;MIE_AB.has(n)?MIE_AB.delete(n):MIE_AB.add(n);pintaMie()}}
// ---------- v2.31: pestañas Descargas y Enlaces (lo que sube el almirante en el Almirantazgo: descargas.txt y enlaces.txt de cdsn-datos) ----------
const REC_URL={des:"https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/descargas.txt",enl:"https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/enlaces.txt"};
let REC={des:null,enl:null};const REC_Q={des:"",enl:""};
// bloques separados por ---; 1.ª línea = nombre; url: / archivo: / cat: / peso: / fecha:; el resto = descripción; [off] = apagado; # = comentario
function recLee(t,todas){const R=[];
  for(const b of String(t||"").split(/^---\s*$/m)){const off=/^\s*\[off\]\s*$/mi.test(b);if(off&&!todas)continue;
    const e={off,tit:"",url:"",arch:"",cat:"",peso:"",fecha:"",txt:[]};
    for(const l of b.split("\n")){if(l.trim().startsWith("#")||/^\s*\[off\]\s*$/i.test(l))continue;
      const m=l.match(/^\s*(url|enlace|archivo|cat|categor[ií]a|peso|fecha)\s*:\s*(.*)$/i);
      if(m){const k=m[1].toLowerCase(),v=m[2].trim();if(k=="url"||k=="enlace")e.url=v;else if(k=="archivo")e.arch=v;else if(k[0]=="c")e.cat=v;else e[k]=v;continue}
      if(!e.tit){if(l.trim())e.tit=l.trim();continue}e.txt.push(l)}
    e.txt=e.txt.join("\n").trim();if(e.tit||e.url||e.arch)R.push(e)}
  return R}
function recHref(e){   // solo https://… o un archivo de la propia web (sin «:» ni «..»)
  if(e.arch){const a=e.arch.replace(/^\.?\/+/,"");return/^[\w\-./ %()]+$/.test(a)&&!a.includes("..")?a.split("/").map(encodeURIComponent).join("/"):""}
  let u=e.url;if(u&&!/^[a-z][a-z0-9+.-]*:/i.test(u))u="https://"+u;return/^https?:\/\/[^\s"<>]{3,}$/i.test(u)?u:""}
function recIco(e){if(!e.arch)return e.url?"🔗":"📦";const x=(e.arch.match(/\.(\w+)$/)||[])[1]||"";
  return/^(zip|rar|7z|gz|tar)$/i.test(x)?"🗜":/^pdf$/i.test(x)?"📕":/^(jpe?g|png|gif|webp)$/i.test(x)?"🖼":/^(mp3|ogg|wav|flac)$/i.test(x)?"🎵":/^(mp4|webm|mov)$/i.test(x)?"🎞":/^(exe|msi|bat|py|js|json|xml|ini|cfg|txt|csv)$/i.test(x)?"🧩":/^(docx?|odt|xlsx?|ods|pptx?)$/i.test(x)?"📄":"📦"}
function recHTML(e){const h=recHref(e),x=e.arch?((e.arch.match(/\.(\w+)$/)||[])[1]||"").toUpperCase():"";
  const meta=e.arch?[x,e.peso,e.fecha].filter(Boolean).join(" · "):h?h.replace(/^https?:\/\/(www\.)?/i,"").replace(/\/.*$/,""):"";
  return`<div class="recC"><div class="recI">${recIco(e)}</div><div class="recB"><b>${esc(e.tit||e.arch||e.url)}</b>${e.txt?`<div class="recX">${negritas(e.txt).replace(/\n/g,"<br>")}</div>`:""}${meta?`<div class="sub">${esc(meta)}</div>`:""}</div>`+
    (h?`<a class="recBt" href="${esc(h)}" ${e.arch?`download="${esc(e.arch.split("/").pop())}"`:'target="_blank" rel="noopener"'}>${e.arch?"⬇ Descargar":"↗ Abrir"}</a>`:`<span class="recBt recNo" title="Falta «archivo:» o «url:»">sin enlace</span>`)+`</div>`}
function pintaRec(k){const v=document.getElementById(k=="des"?"vDes":"vEnl");if(!v)return;
  const tit=k=="des"?"⬇ Descargas":"🔗 Enlaces",int=k=="des"?"Archivos para el escuadrón: herramientas, plugins, guías… Los sube el almirante.":"Webs útiles para el escuadrón, elegidas por el almirante.",L=REC[k];
  if(L==null){v.innerHTML=`<div class="cons"><h3>${tit}</h3><p class="sub">Cargando…</p></div>`;return}
  const q=REC_Q[k].toLowerCase(),F=L.filter(e=>!q||[e.tit,e.txt,e.cat,e.url,e.arch].join(" ").toLowerCase().includes(q)),G=new Map();
  for(const e of F){const c=e.cat||"";if(!G.has(c))G.set(c,[]);G.get(c).push(e)}
  const varias=G.size>1||G.size==1&&!G.has("");
  v.innerHTML=`<div class="cons" style="max-width:900px"><h3>${tit}</h3><p>${int}</p>
${L.length>6?`<div class="ctl" style="padding:0 0 8px"><input type="search" id="recQ" placeholder="Buscar..." value="${esc(REC_Q[k])}"></div>`:""}
${!L.length?`<p class="sub">Todavía no hay nada aquí.</p>`:!F.length?`<p class="sub">Nada con esa búsqueda.</p>`:[...G].sort((a,b)=>!a[0]-!b[0]).map(([c,E])=>`${varias?`<h3 class="recG">${esc(c||"Otros")}</h3>`:""}<div class="recL">${E.map(recHTML).join("")}</div>`).join("")}</div>`;
  const i=document.getElementById("recQ");if(i)i.oninput=()=>{REC_Q[k]=i.value;const p=i.selectionStart;pintaRec(k);const j=document.getElementById("recQ");if(j){j.focus();j.setSelectionRange(p,p)}}}
// ---------- v1.97: pestaña Contribuciones (lo que comparten los CMDRs con el plugin CDSN de EDMC) ----------
const CTB_URL="https://cdsn.ortemedder-de7.workers.dev/resumen";
const CTB_T={mision:["📜","Misiones"],comercio:["📦","Comercio"],mineria:["⛏","Minería"],bonos:["🎖","Bonos"],recompensa:["💰","Recompensas"],exploracion:["🔭","Exploración"],zc:["⚔","Combate"]};
let CTB=null,CTB_ERR=false,CTB_T0=0,CTB_P="semana";
async function cargaCtb(f){if(!f&&CTB&&Date.now()-CTB_T0<300000)return;
  try{const r=await fetch(CTB_URL,{cache:"no-store"});if(!r.ok)throw 0;CTB=await r.json();CTB_ERR=false;CTB_T0=Date.now()}catch(e){CTB_ERR=true}}
function ctbPilotos(){if(!CTB)return null;return new Set([...(CTB.mes||[]),...(CTB.semana||[])].map(x=>x.cmdr)).size}
async function pintaCtb(){const v=document.getElementById("vCtb");if(!v)return;
  if(!CTB)v.innerHTML=`<div class="cons"><h3>🤝 Contribuciones</h3><p>Cargando…</p></div>`;
  await cargaCtb();if(document.getElementById("vCtb").hidden)return;
  if(!CTB){v.innerHTML=`<div class="cons"><h3>🤝 Contribuciones</h3><p>No se pueden cargar ahora las contribuciones. Prueba dentro de un rato.</p></div>`;return}
  const n=x=>cr(x||0),ico=t=>(CTB_T[t]||["•",t])[0];
  // ranking: semana viene por cmdr+tipo, se junta por cmdr
  const R=new Map();
  if(CTB_P=="semana")for(const x of CTB.semana||[]){const o=R.get(x.cmdr)||{cmdr:x.cmdr,n:0,v:0,inf:0,bajas:0,tipos:{}};if(x.tipo=="zc")o.bajas+=x.n;else{o.n+=x.n;o.v+=x.v||0}o.inf+=x.inf||0;o.tipos[x.tipo]=(o.tipos[x.tipo]||0)+x.n;R.set(x.cmdr,o)}
  else for(const x of CTB.mes||[])R.set(x.cmdr,{...x,tipos:null});
  const L=[...R.values()].sort((a,b)=>b.inf-a.inf||b.n-a.n||b.v-a.v||(b.bajas||0)-(a.bajas||0));
  const tot=L.reduce((a,x)=>({n:a.n+x.n,inf:a.inf+x.inf,v:a.v+(x.v||0),b:a.b+(x.bajas||0)}),{n:0,inf:0,v:0,b:0});
  const med=i=>["🥇","🥈","🥉"][i]||`${i+1}.`;
  const S=CTB.sistemas||[],U=CTB.ultimas||[];
  v.innerHTML=`<div class="cons" style="max-width:1100px"><h3>🤝 Contribuciones a Caballeros de Sion</h3>
<p>Lo que hacen <b>a favor de CDSN</b> los comandantes que usan el <b>plugin CDSN de EDMC</b> con «Compartir» activado: misiones con influencia, comercio y minería en estaciones de CDSN, bonos, recompensas, datos de exploración y combate. Solo se envía la acción, el sistema donde se hizo y el nombre del CMDR; nunca por dónde vuela.</p>
<div class="ctl" style="padding:0 0 8px"><button class="ctbP${CTB_P=="semana"?" on":""}" data-p="semana">Últimos 7 días</button> <button class="ctbP${CTB_P=="mes"?" on":""}" data-p="mes">Últimos 30 días</button></div>
<p><b>${L.length}</b> piloto${L.length==1?"":"s"} · <b>${tot.n}</b> acci${tot.n==1?"ón":"ones"} · <b>+${tot.inf}</b> de influencia · <b>${n(tot.v)}</b> Cr${tot.b?` · ⚔ <b>${tot.b}</b> baja${tot.b==1?"":"s"} en ZC`:""}</p>
${L.length?`<table class="ctbT"><tr><th></th><th>Comandante</th><th>Acciones</th><th>Influencia</th><th>Créditos</th><th>⚔ Bajas ZC</th></tr>${L.map((x,i)=>`<tr><td>${med(i)}</td><td>${AV(x.cmdr,24)} <b>${esc(x.cmdr)}</b>${x.tipos?`<div class="sub">${Object.entries(x.tipos).map(([t,k])=>`${ico(t)} ${k}`).join(" · ")}</div>`:""}</td><td>${x.n}</td><td>+${x.inf||0}</td><td>${n(x.v)}</td><td>${x.bajas||""}</td></tr>`).join("")}</table>`:`<p class="sub">Todavía no hay contribuciones en este periodo.</p>`}
${S.length?`<h3 style="margin-top:16px">🌌 Dónde se empuja (7 días)</h3><table class="ctbT"><tr><th>Sistema</th><th>Acciones</th><th>Influencia</th><th>⚔ Bajas ZC</th><th>Pilotos</th></tr>${S.map(x=>`<tr data-s="${esc(x.sistema)}" style="cursor:pointer"><td>${esc(x.sistema)}</td><td>${x.n}</td><td>+${x.inf||0}</td><td>${x.bajas||""}</td><td>${x.c}</td></tr>`).join("")}</table>`:""}
${U.length?`<h3 style="margin-top:16px">🕑 Últimas acciones</h3><div class="ctbU">${U.map(x=>`<div><span class="sub">${hace(x.t)}</span> ${ico(x.tipo)} <b>${esc(x.cmdr)}</b> · ${esc((CTB_T[x.tipo]||["",x.tipo])[1])}${x.sistema?` en <span data-s="${esc(x.sistema)}" style="cursor:pointer;text-decoration:underline dotted">${esc(x.sistema)}</span>`:""}${x.inf?` · <b>+${x.inf}</b> inf.`:""}${x.valor?` · ${n(x.valor)} Cr`:""}</div>`).join("")}</div>`:""}
<p class="sub" style="margin-top:12px">${Object.values(CTB_T).map(([i,t])=>`${i} ${t}`).join(" · ")}. ⚔ Cada baja en zona de conflicto sale aparte y no cuenta como acción; los bonos cuentan al cobrarlos. Datos de hace ${hace(CTB.t)} (se actualizan cada 5 min). ¿Quieres aparecer aquí? Instala el plugin CDSN de EDMC y pide la clave al almirante.</p></div>`;
  v.querySelectorAll(".ctbP").forEach(b=>b.onclick=()=>{CTB_P=b.dataset.p;pintaCtb()});
  v.onclick=e=>{const s_=e.target.closest("[data-s]");if(s_&&D&&D.sistemas&&Object.values(D.sistemas).some(s=>s.sys==s_.dataset.s))abreFicha(s_.dataset.s)}}
// ---------- v1.22: pestaña Arquitectos (arquitectos.txt de cdsn-datos, a mano) ----------
let ARQ_Q="";
function pintaArq(){const v=document.getElementById("vArq");if(!v||!D)return;
  const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null).sort((a,b)=>a.sys.localeCompare(b.sys,"es"));
  const con=S.filter(s=>arqDe(s.sys)),q=ARQ_Q.toLowerCase();
  const F=S.filter(s=>!q||s.sys.toLowerCase().includes(q)||arqDe(s.sys).toLowerCase().includes(q));
  const fila=s=>{const a=arqDe(s.sys);return`<tr data-s="${esc(s.sys)}" style="cursor:pointer"><td>${esc(s.sys)}${CP(s.sys)}</td><td>${arqTxt(s.sys)}</td><td class="sub"><a target="_blank" rel="noopener" style="color:#ff8c00" href="https://inara.cz/elite/starsystem/?search=${encodeURIComponent(s.sys)}">Inara ↗</a></td></tr>`};
  v.innerHTML=`<div class="cons"><h3>🏗 Arquitectos de los sistemas de CDSN</h3>
<p>El <b>arquitecto</b> es el comandante que colonizó el sistema. <b>No se puede sacar de forma automática</b>: no llega por EDDN, Spansh no lo tiene e Inara no deja leerlo con programas. Por eso lo apunta <b>el almirante a mano</b>, con los datos que le facilitan los comandantes.</p>
<p>Todos los sistemas salen como <b>heredados</b> hasta que alguien nos dé el dato. Muchos lo seguirán siendo siempre, porque ya eran de CDSN antes de la colonización. Cuando un comandante nos facilita el arquitecto de un sistema, ese sistema pasa de <i>heredado</i> al <b>nombre del CMDR</b>. Una vez puesto no cambia nunca.</p>
<p>Lógicamente, hay sistemas donde CDSN tiene presencia que <b>no han sido diseñados por comandantes de CDSN</b>: el arquitecto puede ser de cualquier escuadrón.</p>
<p><b>Heredado ✓ comprobado</b>: ya se ha mirado y el sistema es heredado de origen (nunca tendrá arquitecto). <b>Heredado (sin comprobar)</b>: aún no se sabe; puede tener arquitecto. <b>Colonizado · arquitecto oculto</b>: fue colonizado, pero Inara no muestra quién lo hizo.</p>
<p class="sub">📅 Los arquitectos se repasan <b>una vez al mes</b>. ¿Sabes quién es el arquitecto de un sistema? Lo ves en el mapa de la galaxia (vista de colonización) o en Inara. Pásaselo al almirante.</p>
<p><b>${con.length}</b> con arquitecto (<b>${con.filter(s=>esMiem(arqDe(s.sys))).length}</b> diseñados por comandantes de CDSN 🛡) · <b>${S.filter(s=>arqOc(s.sys)).length}</b> colonizados con arquitecto oculto · <b>${S.filter(s=>arqOk(s.sys)).length}</b> heredados comprobados · <b>${S.length-con.length-S.filter(s=>arqOc(s.sys)).length-S.filter(s=>arqOk(s.sys)).length}</b> sin comprobar · ${S.length} sistemas</p>
<div class="ctl" style="padding:0 0 8px"><input type="search" id="arqQ" placeholder="Buscar sistema o CMDR..." value="${esc(ARQ_Q)}"></div>
<div class="tw" style="padding:0"><table><tr><th>Sistema</th><th>Arquitecto</th><th></th></tr>${F.map(fila).join("")||'<tr><td colspan=3 class="sub">Nada con ese nombre.</td></tr>'}</table></div>
<p class="sub" style="margin-top:10px">La lista de sistemas se actualiza sola, y el escucha añade al final del archivo los sistemas nuevos como heredados, con la fecha. Los arquitectos están en <a target="_blank" rel="noopener" style="color:#ff8c00" href="${ARQ_EDIT}">arquitectos.txt</a> (cdsn-datos), una línea por sistema: <code>Sistema = CMDR</code>, <code>Sistema = heredado</code> o <code>Sistema = heredado *</code> (comprobado).</p></div>`;
  v.querySelector("table").onclick=e=>{if(e.target.closest("a,button,[data-cp]"))return;const tr=e.target.closest("tr[data-s]");if(tr)abreFicha(tr.dataset.s)};
  const i=document.getElementById("arqQ");i.oninput=()=>{ARQ_Q=i.value;const p=i.selectionStart;pintaArq();const j=document.getElementById("arqQ");j.focus();j.setSelectionRange(p,p)}}
function pintaCon(){const v=document.getElementById("vCon");if(!v)return;const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null);
  const fila=(s,tag,k,txt,acc,parp)=>`<div class="hoy" data-s="${esc(s.sys)}"><b style="color:${s.ctrl?"#fff":"#ff8c00"}">${FAV.has(s.sys)?"⭐ ":""}${esc(s.sys)}</b>${CP(s.sys)} <span class="tag k-${k}${parp?" parp":""}">${esc(tag)}</span> <span class="sub">${txt}</span><div class="acc">${acc}</div></div>`;
  let ya="";
  for(const s of S)for(const c of s.conflictos||[]){if(c.estado!="active"&&c.estado!="pending")continue;const t=(c.tipo||"").toLowerCase(),el=t=="election";
    if(confViejo(s,c)){ya+=fila(s,(el?"✉ ":"⚔ ")+"CONFLICTO SIN CONFIRMAR","av",`${TIPO[t]||"Conflicto"} contra ${esc(c.contra)} · ${txtViejo(s,c)}`,"Hay que visitarlo: basta con saltar al sistema con EDMC encendido");continue}   // v2.73
    const acc=el?"Elecciones: misiones, comercio con beneficio y datos de exploración en estaciones de CDSN":"Guerra: gana zonas de conflicto a favor de CDSN (antes del tick) y entrega los bonos";
    if(c.estado=="pending"){ya+=fila(s,(el?"✉ ":"⚔ ")+(TIPO[t]||"Conflicto").toUpperCase()+" PEND.","pu",`contra ${esc(c.contra)} · empieza en el próximo tick`,acc);continue}
    const k=conflicto(c);ya+=fila(s,k.ico+" "+k.tit,k.tono,`contra ${esc(c.contra)} · ${k.diaTxt} · ${k.g}-${k.p}${k.juego?" · "+esc(k.juego):""}`,acc,k.parp)}
  const L=S.filter(s=>sinConf(s)&&(s.inf<5||(s.ctrl&&s.inf>=70))).sort((a,b)=>(a.inf<5?a.inf:200-a.inf)-(b.inf<5?b.inf:200-b.inf));
  const ot=L.map(s=>s.inf<5?fila(s,s.inf>0&&s.inf<2.5?"RETIRADA INMINENTE":"RIESGO RETIRADA","gr",`influencia ${c1(s.inf)} %`,SUBIR,s.inf>0&&s.inf<2.5)
    :fila(s,"CERCA DE EXPANSIÓN","fa",`${c1(s.inf)} %, la expansión salta al 75 %`,"Seguir subiendo influencia aquí para expandir CDSN")).join("");
  const nr=L.filter(s=>s.inf<5).length,ne=L.length-nr;
  v.innerHTML=`<div class="cons"><h3>Ahora mismo</h3>${ya||'<p class="sub">Ningún conflicto en marcha.</p>'}`+
   (L.length?`<details class="ley"><summary>Cerca de la retirada (${nr}) o de la expansión (${ne}) · toca para ver</summary>${ot}</details>`:"")+CONS_TXT+"</div>";
  v.onclick=e=>{const d=e.target.closest("[data-s]");if(d&&!e.target.closest(".cp"))abreFicha(d.dataset.s)}}
// ---------- v1.26: pestaña Anarquías (anarquicos.json de cdsn-datos, lo calcula GitHub Actions una vez al día) ----------
const ANQ_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/anarquicos.json";
var ANQ=null,ANQ_T=0,ANQ_CARGANDO=false,ANQ_Q="",ANQ_MODO="nuestro",ANQ_L=false,ANQ_AB=new Set();
async function cargaAnq(){if(ANQ_CARGANDO||(ANQ&&Date.now()-ANQ_T<30*60e3))return;ANQ_CARGANDO=true;
  try{const r=await fresco(ANQ_URL);if(r.ok){ANQ=await r.json();ANQ_T=Date.now()}}catch(e){}
  ANQ_CARGANDO=false;if(!document.getElementById("vAnq").hidden)pintaAnq()}
function anqEsNuevo(a){return!!(ANQ&&a.primero>0&&(ANQ.t-a.primero)<(ANQ.dias_nuevo||7)*86400)}
const ANQ_EST={War:"Guerra",CivilWar:"Guerra civil",Election:"Elecciones",Boom:"Auge",Bust:"Crisis",CivilUnrest:"Disturbios",Famine:"Hambruna",Outbreak:"Epidemia",Lockdown:"Confinamiento",Retreat:"Retirada",Expansion:"Expansión",Investment:"Inversión",PirateAttack:"Ataque pirata",Drought:"Sequía",Blight:"Plaga",InfrastructureFailure:"Fallo de infraestructura",NaturalDisaster:"Desastre natural",PublicHoliday:"Festivo",Terrorism:"Terrorismo",None:"",null:""};
function anqEst(e){if(!e)return"";const k=String(e).replace(/\s+/g,"");return ANQ_EST[k]!==undefined?ANQ_EST[k]:e}
function anqGov(g){return/crimin/i.test(g||"")?'<span style="color:#d070ff;font-weight:700">Criminal</span>':'<span style="color:#ff5050">Anarquía</span>'}
function anqPad(p){return p=="L"?'<b style="color:#4cd964">L</b>':p=="M"?"M":p=="-"?'<span class="sub">—</span>':'<span class="sub">?</span>'}
function anqFila(n,ly,a,extra){return`<tr><td>${anqEsNuevo(a)?'<b style="color:#ffd60a">🆕</b> ':""}${esc(n)}${CP(n)}</td><td class="num">${c1(ly)}</td><td>${anqGov(a.gov)}</td><td class="sub">${esc(a.fac||"—")}${a.est&&anqEst(a.est)?` · <span style="color:#ff8c00">${esc(anqEst(a.est))}</span>`:""}</td><td class="num sub">${pob(a.pob||null)}</td><td class="num">${anqPad(a.pad)}</td>${extra||""}<td class="sub"><a target="_blank" rel="noopener" style="color:#ff8c00" href="https://inara.cz/elite/starsystem/?search=${encodeURIComponent(n)}">Inara ↗</a></td></tr>`}
function pintaAnq(){const v=document.getElementById("vAnq");if(!v)return;
  if(!ANQ){v.innerHTML=`<div class="cons"><h3>🏴‍☠️ Anarquías cerca</h3><p class="sub">${ANQ_CARGANDO?"Cargando…":"Aún no hay datos. Se calculan una vez al día; si acabas de estrenar la pestaña, vuelve en un rato."}</p></div>`;cargaAnq();return}
  cargaAnq();
  const A=ANQ.anarquicos||{},N=ANQ.nuestros||{},q=ANQ_Q.toLowerCase(),R=ANQ.radio||30;
  const ok=n=>{const a=A[n];return a&&(!ANQ_L||a.pad=="L")};
  const nAnq=Object.keys(A).filter(ok).length,nNue=Object.values(A).filter(anqEsNuevo).length,nCri=Object.values(A).filter(a=>/crimin/i.test(a.gov||"")).length;
  const conAnq=Object.values(N).filter(s=>s.anq.some(([n])=>ok(n))).length;
  const cab='<tr><th>Sistema</th><th>ly</th><th>Gobierno</th><th>Facción · estado</th><th>Población</th><th>Puerto</th>';
  let cuerpo="";
  if(ANQ_MODO=="nuestro"){
    const L=Object.entries(N).map(([n,s])=>[n,s.anq.filter(([x])=>ok(x))]).filter(([n,l])=>!q||n.toLowerCase().includes(q)||l.some(([x])=>x.toLowerCase().includes(q)))
      .sort((a,b)=>(a[1].length?a[1][0][1]:1e9)-(b[1].length?b[1][0][1]:1e9)||a[0].localeCompare(b[0],"es"));
    cuerpo=L.map(([n,l])=>{const ab=ANQ_AB.has(n)||!!q;const cerca=l.length?l[0][1]:null;
      return`<div class="cons" style="margin:8px 0;padding:8px 10px"><div data-ab="${esc(n)}" style="display:flex;justify-content:space-between;gap:8px;cursor:pointer;align-items:center"><div><b style="color:#ff8c00">■ ${esc(n)}</b>${CP(n)} <span data-s="${esc(n)}" class="sub" style="cursor:pointer;text-decoration:underline">ficha</span></div><div class="sub" style="white-space:nowrap">${l.length?`<b style="color:${cerca<10?"#ff5050":cerca<20?"#ff8c00":"var(--v)"}">${l.length}</b> anárquico${l.length>1?"s":""} · el más cerca a <b>${c1(cerca)} ly</b>`:"ninguno"} ${l.length?(ab?"▾":"▸"):""}</div></div>
${ab&&l.length?`<div class="tw" style="padding:0;margin-top:6px"><table>${cab}<th></th></tr>${l.map(([x,ly])=>anqFila(x,ly,A[x])).join("")}</table></div>`:""}</div>`}).join("")||'<p class="sub">Nada con ese nombre.</p>';
  }else{
    const L=Object.entries(A).filter(([n])=>ok(n)).filter(([n,a])=>!q||n.toLowerCase().includes(q)||Object.keys(a.cerca).some(x=>x.toLowerCase().includes(q))||(a.fac||"").toLowerCase().includes(q)).sort((a,b)=>a[1].min-b[1].min);
    cuerpo=`<div class="tw" style="padding:0"><table>${cab}<th>Cerca de</th><th></th></tr>${L.map(([n,a])=>{const c=Object.entries(a.cerca).sort((x,y)=>x[1]-y[1]);
      return anqFila(n,a.min,a,`<td class="sub">${c.slice(0,3).map(([x,ly])=>`<span data-s="${esc(x)}" style="color:#ff8c00;cursor:pointer">${esc(x)}</span> ${c1(ly)}`).join(" · ")}${c.length>3?` <b>+${c.length-3}</b>`:""}</td>`)}).join("")||'<tr><td colspan=8 class="sub">Nada con ese nombre.</td></tr>'}</table></div>`;
  }
  v.innerHTML=`<div class="cons"><h3>🏴‍☠️ Anarquías cerca de CDSN</h3>
<div style="margin:6px 0 10px;padding:8px 10px;border:1px solid #ffd60a;border-radius:8px;background:rgba(255,214,10,.08)">⚖ Desde <b>Law & Disorder</b> (9/12/2026), las anarquías habitadas pasan a ser <b>sistemas Criminales</b>, con sus propias autoridades y recompensas. Esta pestaña cuenta los dos tipos.</div>
<p>Sistemas <b>anárquicos</b> a <b>${R} ly o menos</b> de cada sistema que <b>controla CDSN</b>. Son el sitio de donde suelen venir piratas y facciones que se expanden hacia nosotros. Toca ⧉ para copiar el nombre y pegarlo en el mapa de la galaxia.</p>
<p><b>${nAnq}</b> anárquicos cerca de <b>${conAnq}</b> de nuestros ${Object.keys(N).length} sistemas${nNue?` · <b style="color:#ffd60a">${nNue} nuevo${nNue>1?"s":""} 🆕</b>`:""}${nCri?` · <b style="color:#d070ff">${nCri} criminales</b>`:""} · <span class="sub">actualizado hace ${hace(ANQ.t)} (${esc(ANQ.fuente||"EDSM")}, una vez al día)</span>${(ANQ.errores||[]).length?` <span class="sub">· sin datos hoy: ${ANQ.errores.length}</span>`:""}</p>
<div class="ctl" style="padding:0 0 8px;display:flex;flex-wrap:wrap;gap:8px;align-items:center"><input type="search" id="anqQ" placeholder="Buscar sistema o facción..." value="${esc(ANQ_Q)}" style="flex:1 1 200px">
<span class="tabs anqM" style="padding:0;flex:0 1 auto"><button data-m="nuestro" class="${ANQ_MODO=="nuestro"?"on":""}">Nuestros</button><button data-m="anq" class="${ANQ_MODO=="anq"?"on":""}">Anárquicos</button></span>
<label><input type="checkbox" id="anqL"${ANQ_L?" checked":""}> solo puerto L</label></div>
${cuerpo}
<p class="sub" style="margin-top:10px">Distancias en años luz (ly) en línea recta. Puerto: <b>L</b> = hay estación con plataforma grande, M = solo puestos avanzados, — = sin estaciones. 🆕 = apareció en los últimos ${ANQ.dias_nuevo||7} días. Datos de EDSM: pueden ir algo retrasados si nadie ha pasado por el sistema.</p></div>`;
  v.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{ANQ_MODO=b.dataset.m;pintaAnq()});
  document.getElementById("anqL").onchange=e=>{ANQ_L=e.target.checked;pintaAnq()};
  v.onclick=e=>{if(e.target.closest("a,button,[data-cp],input,label"))return;const s_=e.target.closest("[data-s]");if(s_){abreFicha(s_.dataset.s);return}
    const t=e.target.closest("[data-ab]");if(t){const n=t.dataset.ab;ANQ_AB.has(n)?ANQ_AB.delete(n):ANQ_AB.add(n);pintaAnq()}};
  const i=document.getElementById("anqQ");i.oninput=()=>{ANQ_Q=i.value;const p=i.selectionStart;pintaAnq();const j=document.getElementById("anqQ");j.focus();j.setSelectionRange(p,p)}}

// ---------- v1.27: resistencia del sistema y explicacion probable de las alertas ----------
// Resistencia = lo dificil que es bajar a CDSN: ventaja sobre la 2.a, facciones (la bajada se reparte), poblacion,
// si es minero (economia Extraccion/Refineria u overlap de hotspots cerca: el comercio sube a CDSN) y estacion propia.
const ECO_MIN=/extraction|refinery/i;
function resist(s){const r=[];let p=0;
  const v=s.inf-(s.segunda_inf||0);
  if(v>=30){p+=3;r.push(`ventaja de ${c1(v)} puntos`)}else if(v>=15){p+=2;r.push(`ventaja de ${c1(v)}`)}else if(v>=8){p+=1;r.push(`ventaja justa (${c1(v)})`)}else r.push(`ventaja escasa (${c1(v)})`);
  const nf=(s.todas||[]).length;if(nf>=7){p+=2;r.push(`${nf} facciones (la bajada se reparte)`)}else if(nf>=5){p+=1;r.push(`${nf} facciones`)}else if(nf)r.push(`solo ${nf} facciones`);
  const pob=(s.sis||{}).pob||0;if(pob>=1e9){p+=2;r.push("población muy alta")}else if(pob>=1e6){p+=1;r.push("población media")}else if(pob)r.push("población baja (se mueve fácil)");
  const eco=((s.sis||{}).eco||"")+" "+((s.sis||{}).eco2||"");if(ECO_MIN.test(eco)){p+=1;r.push("economía minera")}
  const ov=((ANQ&&ANQ.ovl_cerca)||{})[s.sys],mi=minSis(s);   // v1.27: overlaps + datos de mineria del escucha v12.6
  if((ov&&ov.length&&ov[0][2]<1)||mi.hotBuenos.length){p+=2;r.push(mi.hotBuenos.length?`hotspots de ${mi.hotBuenos.join(", ")} en el sistema`:`overlap de ${ov[0][1]} en el sistema`)}
  else if(ov&&ov.length){p+=1;r.push(`overlap de ${ov[0][1]} a ${c1(ov[0][2])} ly`)}
  else if(mi.virgen){p+=1;r.push("anillo metálico virgen")}
  if(mi.compra.length){p+=1;r.push(`${mi.compra[0].e} compra ${mi.compra[0].n}`)}

  if(Object.values(s.estaciones||{}).some(e=>e.f==FAC)){p+=1;r.push("estación de CDSN")}
  p=Math.min(p,10);return{p,niv:p>=6?"alta":p>=3?"media":"baja",r,ov:ov||[],mi}}
const MIN_BUENOS=["Platinum","Painite","LTD","Void Opals","Osmium"],MIN_ES={Platinum:"Platino",Painite:"Painita",Osmium:"Osmio","Void Opals":"Ópalos del vacío",Monazite:"Monacita",Musgravite:"Musgravita",Serendibite:"Serendibita",Grandidierite:"Grandidierita",Benitoite:"Benitoita",Alexandrite:"Alejandrita",Tritium:"Tritio",Bromellite:"Bromelita"};
const mes=n=>MIN_ES[n]||n;
function minSis(s){   // anillos, hotspots y minerales que compran las estaciones (escucha v12.6)
  const an=Object.entries(s.anillos||{}),hot=Object.entries(s.hot||{});
  const hotBuenos=[...new Set(hot.flatMap(([k,v])=>Object.keys(v).filter(x=>MIN_BUENOS.includes(x))))].map(mes);
  const virgen=an.some(([k,v])=>v.res=="Virgen"&&/metal/i.test(v.c||""));
  const compra=Object.entries(s.estaciones||{}).flatMap(([e,x])=>((x.mer||{}).min||[]).filter(m=>MIN_BUENOS.includes(m.n)&&(m.d||0)>0).map(m=>({e,n:mes(m.n),p:m.p,d:m.d}))).sort((a,b)=>b.p-a.p);
  return{an,hot,hotBuenos,virgen,compra}}
function fcRec(s){const t=now()-48*3600;return Object.values(s.pn||{}).filter(v=>(v.t||0)>=t).length}   // portanaves vistos en 48 h
function ppProb(s){const pp=s.pp||{},pot=pp.pot||(pp.pots||[])[0];if(!pot)return"";
  if(s.prev!=null&&s.prev-s.inf>=5)return"";                       // bajada grande: no se descarta un ataque
  const fc=fcRec(s),act=(pp.ref||0)+(pp.soc||0);if(fc<3&&act<500)return"";
  return`${fc?fc+" portanaves y ":""}Powerplay de ${pot}${pp.ref!=null||pp.soc!=null?` (refuerzo ${pp.ref??"—"} / socavamiento ${pp.soc??"—"})`:""}`}
function resistHTML(s){if(s.inf==null)return"";const r=resist(s),col={alta:"#4cd964",media:"#ffd60a",baja:"#ff5050"}[r.niv];
  return`<div style="margin:6px 0;padding:6px 8px;border:1px solid ${col};border-radius:8px;background:rgba(255,255,255,.03)">🛡 <b style="color:${col}">Resistencia ${r.niv.toUpperCase()}</b> <span class="sub">(${r.p} de 10)</span><div class="sub">${r.r.map(esc).join(" · ")}</div>${r.mi.an.length?`<div class="sub">💍 Anillos: ${r.mi.an.map(([k,v])=>`${esc(k.replace(s.sys+" ",""))} (${esc(v.c)}${v.res?", "+esc(v.res):""})`).join(" · ")}</div>`:""}${r.mi.hot.length?`<div class="sub">🔥 Hotspots: ${r.mi.hot.map(([k,v])=>`${esc(k.replace(s.sys+" ",""))}: ${Object.entries(v).filter(([x])=>x!="t").map(([x,n])=>esc(mes(x))+(n>1?" ×"+n:"")).join(", ")}`).join(" · ")}</div>`:""}${r.mi.compra.length?`<div class="sub">💰 Compran: ${r.mi.compra.slice(0,4).map(m=>`${esc(m.n)} a ${m.p.toLocaleString("es")} en ${esc(m.e)}`).join(" · ")}</div>`:""}${r.ov.length?`<div class="sub">⛏ Overlaps cerca: ${r.ov.map(o=>`<b>${esc(o[1])}</b> en ${esc(o[0])}${CP(o[0])} ${o[2]<1?"(aquí)":c1(o[2])+" ly"}`).join(" · ")}</div>`:""}</div>`}

// ---------- v1.84: rutas comerciales a CDSN y minería (con los mercados que ya guarda el escucha; sin tokens) ----------
const PROD={lepidolite:"Lepidolita",animalmonitors:"Monitores de animales",aquaponicsystems:"Sistemas acuapónicos",ceramiccomposites:"Compuestos cerámicos",liquidoxygen:"Oxígeno líquido",syntheticfabrics:"Tejidos sintéticos",mineraloil:"Aceite mineral",polymers:"Polímeros",waterpurifiers:"Purificadores de agua",explosives:"Explosivos",surfacestabilisers:"Estabilizadores de superficie",copper:"Cobre",water:"Agua",beer:"Cerveza",iridium:"Iridio",platinum:"Platino",monazite:"Monacita",musgravite:"Musgravita",alexandrite:"Alejandrita",grandidierite:"Grandidierita",painite:"Painita",lowtemperaturediamond:"Diamantes de baja temperatura",opal:"Ópalos del vacío",tritium:"Tritio",benitoite:"Benitoíta",serendibite:"Serendibita",rhodplumsite:"Rodplumsita",bromellite:"Bromelita",osmium:"Osmio",palladium:"Paladio",gold:"Oro",silver:"Plata",helium:"Helio",helium3:"Helio-3",bauxite:"Bauxita",indite:"Indita",gallite:"Galita",coltan:"Coltán",uraninite:"Uraninita",rutile:"Rutilo",bertrandite:"Bertrandita",algae:"Algas",hydrogenfuel:"Combustible de hidrógeno",fruitandvegetables:"Frutas y verduras",grain:"Cereales",foodcartridges:"Cartuchos de alimentos",superconductors:"Superconductores",semiconductors:"Semiconductores",steel:"Acero",aluminium:"Aluminio",titanium:"Titanio",insulatingmembrane:"Membrana aislante",cmmcomposite:"Compuesto CMM",nonlethalweapons:"Armas no letales",reactivearmour:"Blindaje reactivo",basicmedicines:"Medicinas básicas",biowaste:"Residuos biológicos",clothing:"Ropa",consumertechnology:"Tecnología de consumo",domesticappliances:"Electrodomésticos",pesticides:"Pesticidas",fertilizer:"Fertilizante",landenrichmentsystems:"Sistemas de enriquecimiento de terrenos",heliostaticfurnaces:"Hornos helioestáticos",thermalcoolingunits:"Unidades de refrigeración térmica",powergenerators:"Generadores de energía",robotics:"Robótica",computercomponents:"Componentes informáticos",mutomimager:"Generador de imágenes muónicas",structuralregulators:"Reguladores estructurales",microcontrollers:"Microcontroladores",wine:"Vino",liquor:"Licor",tobacco:"Tabaco",coffee:"Café",tea:"Té",fish:"Pescado",syntheticmeat:"Carne sintética",animalmeat:"Carne animal",hazardousenvironmentsuits:"Trajes para entornos peligrosos",survivalequipment:"Equipo de supervivencia",evacuationshelter:"Refugio de evacuación",advancedcatalysers:"Catalizadores avanzados",agriculturalmedicines:"Medicinas agrícolas",combatstabilisers:"Estabilizadores de combate",performanceenhancers:"Potenciadores de rendimiento",progenitorcells:"Células progenitoras",leather:"Cuero",naturalfabrics:"Tejidos naturales",hydrogenperoxide:"Peróxido de hidrógeno",lithiumhydroxide:"Hidróxido de litio",methanolmonohydratecrystals:"Cristales de monohidrato de metanol",methaneclathrate:"Clatrato de metano"};
const MINER=new Set(["platinum","painite","osmium","lowtemperaturediamond","rhodplumsite","serendibite","monazite","musgravite","grandidierite","benitoite","alexandrite","opal","tritium","bromellite","palladium","gold","silver"]);
const prod=n=>PROD[(n||"").toLowerCase()]||(n?n.charAt(0).toUpperCase()+n.slice(1):"");
const cr=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,".");
let RUT_TAB="com";
function estPads(e){const t=(e.tipo||"");if(/Outpost/i.test(t))return"puesto: sin plataforma grande";if(e.pads&&!(e.pads.Large>0))return"sin plataforma grande";return""}
function rutas(){if(!D)return{R:[],M:[]};const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.pos),sup=[],dem=[],M=new Map();
  for(const s of S)for(const[en,e]of Object.entries(s.estaciones||{})){const m=e.mer;if(!m)continue;
    for(const c of m.barato||[])sup.push({n:c.n.toLowerCase(),p:c.p,s,en,t:m.t});
    if(e.f!=D.faccion&&e.f!="Caballeros de Sion")continue;
    const vis=new Set();for(const c of[...(m.vende||[]),...(m.alta||[])]){const n=c.n.toLowerCase();if(vis.has(n))continue;vis.add(n);dem.push({n,p:c.p,s,en,e,t:m.t});
      if(MINER.has(n)){const x=M.get(n)||{n,L:[]};x.L.push({p:c.p,d:c.d,s,en,e,t:m.t});M.set(n,x)}}
    for(const c of m.min||[]){const n=(c.n||"").toLowerCase().replace(/ /g,"").replace("voidopals","opal").replace("ltd","lowtemperaturediamond");if(!MINER.has(n)||vis.has(n))continue;vis.add(n);const x=M.get(n)||{n,L:[]};x.L.push({p:c.p,d:c.d,s,en,e,t:m.t});M.set(n,x)}}
  const B=new Map();
  for(const a of sup)for(const b of dem){if(a.n!=b.n||b.p<=a.p||(a.s===b.s&&a.en==b.en))continue;const d=Math.hypot(a.s.pos[0]-b.s.pos[0],a.s.pos[1]-b.s.pos[1],a.s.pos[2]-b.s.pos[2]);if(d>40)continue;
    const k=b.s.sys+"/"+b.en,r={n:a.n,g:b.p-a.p,a,b,d,t:Math.min(a.t,b.t),niv:nivImp(b.s.sys)||9};const o=B.get(k);if(!o||r.g>o.g)B.set(k,r)}
  const R=[...B.values()].sort((x,y)=>x.niv-y.niv||y.g-x.g);
  const MM=[...M.values()].map(x=>({...x,L:x.L.sort((a,b)=>b.p-a.p)})).sort((a,b)=>b.L[0].p-a.L[0].p);
  return{R,M:MM}}
function rutaLinea(r){const ed=Math.floor((now()-r.t)/86400),pd=estPads(r.b.e);
  return`<div class="rtL"><b>${r.niv==1?"◆ ":r.niv==2?"◇ ":""}<span class="avs" data-s="${esc(r.b.s.sys)}">${esc(r.b.s.sys)}</span></b> · ${esc(r.b.en)}${pd?` <span class="sub">(${pd})</span>`:""}
    <div>${esc(prod(r.n))}: compra en <span class="avs" data-s="${esc(r.a.s.sys)}">${esc(r.a.s.sys)}</span> (${esc(r.a.en)}) → <b style="color:#5adc78">+${cr(r.g)} cr/t</b> · ${c1(r.d)} ly · <span class="sub">precios de hace ${ed} día${ed==1?"":"s"}</span></div></div>`}
// v1.87: tabla de minerales (minerales.json de cdsn-datos) y qué se puede minar en los anillos de nuestros bastiones
let MINJ=null,MINJ_C=false;
function cargaMinJ(){if(MINJ||MINJ_C)return;MINJ_C=true;fetch(DATOS.replace("faccion.json","minerales.json")+"?"+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(j=>{MINJ=j;if(document.querySelector("#vHoy details.rutas"))pintaHoy()}).catch(()=>{MINJ_C=false})}
// v1.88: hotspots de edtools (hotspots_cerca.json, desde Catun): los de nuestros sistemas y los mejores cerca por mineral
let HOTJ=null,HOTJ_C=false,HOT_M="painite";
function cargaHotJ(){if(HOTJ||HOTJ_C)return;HOTJ_C=true;fetch(DATOS.replace("faccion.json","hotspots_cerca.json")+"?"+Math.floor(Date.now()/36e5)).then(r=>r.json()).then(j=>{HOTJ=j;if(document.querySelector("#vHoy details.rutas"))pintaHoy()}).catch(()=>{HOTJ_C=false})}
function hotHTML(){if(!HOTJ){cargaHotJ();return""}const M=HOTJ.m||{},T=(MINJ&&MINJ.m)||{},nom=k=>(T[k]||{}).es||prod(k);
  const S=new Set(Object.values(D.sistemas||{}).filter(s=>!s.fuera).map(s=>s.sys)),G=new Map();
  for(const[m,L]of Object.entries(M))for(const[d,sis,an,tipo,n,ls,pri,ovr]of L)if(S.has(sis)){if(!G.has(sis))G.set(sis,[]);G.get(sis).push({m,an,tipo,n,ls,pri,ovr})}
  const GS=[...G].sort((a,b)=>(nivImp(a[0])||9)-(nivImp(b[0])||9)||b[1].reduce((t,x)=>t+x.n,0)-a[1].reduce((t,x)=>t+x.n,0));
  let h=`<div class="rtK" style="margin-top:10px">🔥 HOTSPOTS EN NUESTROS SISTEMAS</div>`+GS.slice(0,R_.hotTodo?99:5).map(([sis,L])=>`<div class="rtL"><b>${nivImp(sis)?(nivImp(sis)==1?"◆ ":"◇ "):""}<span class="avs" data-s="${esc(sis)}">${esc(sis)}</span></b><div>${L.sort((a,b)=>b.ovr-a.ovr||b.n-a.n).map(x=>`${x.ovr?"⭐ ":""}${esc(nom(x.m))} <b>×${x.n}</b> en ${esc(x.an)} <span class="sub">(${esc(x.tipo)}${x.pri?", prístino":""}, ${cr(x.ls)} ls)</span>`).join(" · ")}</div></div>`).join("")+
    (GS.length>5&&!R_.hotTodo?`<button class="favb" id="hotTodo" style="margin:6px 0 0">Ver los ${GS.length} sistemas</button>`:"");
  const ks=Object.keys(M),L=(M[HOT_M]||[]).filter(x=>x[0]<=60).sort((a,b)=>b[7]-a[7]||b[4]-a[4]||a[0]-b[0]).slice(0,6);
  h+=`<div class="rtK" style="margin-top:10px">🧭 MEJORES HOTSPOTS CERCA (≤ 60 ly de Catun)</div><div class="rtTabs">${ks.map(k=>`<button data-hm="${k}" class="${k==HOT_M?"on":""}">${esc(nom(k))}</button>`).join("")}</div>`+
    L.map(([d,sis,an,tipo,n,ls,pri,ovr])=>`<div class="rtL">${ovr?"⭐ ":""}<b>${S.has(sis)?"🛡 ":""}<span class="avs" data-s="${esc(sis)}">${esc(sis)}</span></b> · ${esc(an)} · <b>×${n}</b> <span class="sub">(${esc(tipo)}${pri?", prístino":""}, ${c1(d)} ly, ${cr(ls)} ls)</span></div>`).join("")+
    `<div class="sub" style="margin-top:4px">×N = hotspots de ese mineral en el anillo (más, mejor). 🛡 = sistema donde está CDSN. Datos de edtools.cc.</div>`;
  return h}
function anillosHTML(){if(!MINJ){cargaMinJ();return""}const T=MINJ.m||{},val=MINJ.valiosos||[],L=[];
  for(const s of Object.values(D.sistemas||{}).filter(s=>!s.fuera&&nivImp(s.sys)).sort((a,b)=>nivImp(a.sys)-nivImp(b.sys))){
    for(const[an,a]of Object.entries(s.anillos||{})){const c=a.c,v=a.res=="Virgen",hot=Object.entries((s.hot||{})[an]||{}).filter(([k])=>k!="t");
      const las=val.filter(k=>T[k]&&T[k].laser.includes(c)&&v).map(k=>T[k].es),nuc=val.filter(k=>T[k]&&T[k].nucleo.includes(c)).map(k=>T[k].es);
      if(!las.length&&!nuc.length&&!hot.length)continue;
      L.push(`<div class="rtL"><b>${nivImp(s.sys)==1?"◆ ":"◇ "}<span class="avs" data-s="${esc(s.sys)}">${esc(s.sys)}</span></b> · anillo <b>${esc(an.replace(s.sys+" ","").replace(" Ring",""))}</b> <span class="sub">(${esc(c||"?")}${v?", prístino":a.res?", "+esc(a.res.toLowerCase()):""})</span>
        <div>${las.length?`🔦 Láser: ${esc(las.join(", "))}`:`<span class="sub">🔦 Láser: nada valioso${v?"":" (no es prístino)"}</span>`}${nuc.length?` · 💥 Núcleo: ${esc(nuc.join(", "))}`:""}</div>
        ${hot.length?`<div class="sub">🔥 Hotspots: ${hot.map(([k,n])=>esc((T[k.toLowerCase()]||{}).es||k)+" ×"+n).join(", ")}</div>`:""}</div>`)}}
  return L.length?`<div class="rtK" style="margin-top:10px">🪨 QUÉ SE PUEDE MINAR EN NUESTROS BASTIONES</div>`+L.slice(0,R_.anTodo?99:6).join("")+(L.length>6&&!R_.anTodo?`<button class="favb" id="anTodo" style="margin:6px 0 0">Ver los ${L.length} anillos</button>`:""):""}
function rutasHTML(){const{R,M}=rutas();if(!R.length&&!M.length)return"";
  const V=R_.rutTodo?R:R.slice(0,8);
  const com=V.map(rutaLinea).join("")+(R.length>V.length?`<button class="favb" id="rutTodo" style="margin:6px 0 0">Ver las ${R.length} rutas</button>`:"")+
    `<div class="sub" style="margin-top:6px">Vender con beneficio en una estación de CDSN sube nuestra influencia. Rutas de 40 ly o menos; una por estación, bastiones primero. Los precios solo se actualizan cuando alguien atraca con EDMC.</div>`;
  // v1.86: puntos de minería (solapes de hotspots) dentro de nuestros sistemas, arriba
  const OVD=[];try{const OV=new Map(((ANQ&&ANQ.overlaps)||[]).map(o=>[o.sys+"|"+o.m,o]));for(const[n,l]of Object.entries((ANQ&&ANQ.ovl_cerca)||{}))for(const o of l)if(o[0]==n&&o[2]<0.5){const x=OV.get(o[0]+"|"+o[1])||{};OVD.push({n,m:o[1],a:(x.anillo||"").replace(" ring "," "),nota:x.nota||""})}}catch(x){}
  const est=OVD.map(o=>`<div class="rtL" style="border-color:#ffd228"><b>⭐ ${nivImp(o.n)?(nivImp(o.n)==1?"◆ ":"◇ "):""}<span class="avs" data-s="${esc(o.n)}">${esc(o.n)}</span></b> · ${esc(prod(o.m.toLowerCase().replace(/ /g,"")))} en el anillo <b>${esc(o.a||"?")}</b><div class="sub">${esc(o.nota||"Solape de hotspots: rinde más que un hotspot normal")}</div></div>`).join("");
  const min=(est?`<div class="rtK" style="color:#ffd228;margin-top:4px">⭐ PUNTOS DE MINERÍA EN NUESTROS SISTEMAS</div>`+est:"")+hotHTML()+anillosHTML()+`<div class="rtK" style="margin-top:10px">💰 DÓNDE VENDER</div>`+M.slice(0,10).map(x=>{const b=x.L[0],ed=Math.floor((now()-b.t)/86400);
    return`<div class="rtL"><b>⛏ ${esc(prod(x.n))}</b>: hasta <b style="color:#ffd228">${cr(b.p)} cr/t</b> en ${nivImp(b.s.sys)?(nivImp(b.s.sys)==1?"◆ ":"◇ "):""}<span class="avs" data-s="${esc(b.s.sys)}">${esc(b.s.sys)}</span> · ${esc(b.en)} <span class="sub">${b.d?` · demanda <b>${cr(b.d)} t</b>`:""} · ${x.L.length} estaci${x.L.length==1?"ón nuestra lo compra":"ones nuestras lo compran"} · hace ${ed} día${ed==1?"":"s"}</span></div>`}).join("")+
    `<div class="sub" style="margin-top:6px">Lo minado cuenta entero como beneficio y es de lo que más sube nuestra influencia, pero <b>solo si se vende en una estación de CDSN</b> (a un portanaves no sube a nadie). No vendas de golpe más del 5 % de la demanda: la estación baja el precio. Láser: mejor en anillos prístinos; los hotspots, y sobre todo los solapes, multiplican el rendimiento.</div>`;
  const ab=matchMedia("(min-width:900px)").matches?" open":"";
  return`<details class="rutas"${ab}><summary><span class="rtK">📦 RUTAS COMERCIALES A CDSN</span> <span class="sub">· ${R.length} rutas · ${M.length} minerales ▾</span></summary>
  <div class="rtTabs"><button data-rt="com" class="${RUT_TAB=="com"?"on":""}">🚚 Comercio</button><button data-rt="min" class="${RUT_TAB=="min"?"on":""}">⛏ Minería</button></div>${RUT_TAB=="com"?com:min}</details>`}
// ---------- v1.85: balance de la semana (domingo y lunes en La Crónica; sin IA, con el historial del escucha) ----------
function balanceSemana(){if(!D)return"";   // v1.90: todos los días, los 7 días que acaban a las 12:00 (hora de España) de hoy, o de ayer si aún no son las 12
  const ref=new Date();ref.setHours(12,0,0,0);if(Date.now()<ref.getTime())ref.setDate(ref.getDate()-1);
  const T=Math.floor(ref.getTime()/1000),t7=T-7*86400;
  const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null);
  const V=S.map(s=>{const a=infEn(s,t7),b=infEn(s,T);return a==null||b==null?null:{s,a,b,d:b-a,n:nivImp(s.sys)}}).filter(Boolean);
  const B=V.filter(x=>x.n),sub=B.filter(x=>x.d>=0.5).sort((a,b)=>b.d-a.d),baj=B.filter(x=>x.d<=-0.5).sort((a,b)=>a.d-b.d);
  const sube=V.filter(x=>x.d>=0.5).sort((a,b)=>b.d-a.d).slice(0,5),baja=V.filter(x=>x.d<=-0.5).sort((a,b)=>a.d-b.d).slice(0,5);   // v2.44: los 5 que más suben y bajan van aquí (antes, en un cuadro aparte)
  const C=(D.conflictos_hist||[]).filter(c=>(c.fin||0)>t7&&(c.fin||0)<=T),gan=C.filter(c=>c.res=="ganado"),per=C.filter(c=>c.res=="perdido"),emp=C.filter(c=>c.res=="empate"),des=C.length-gan.length-per.length-emp.length;   // v2.46: los de resultado desconocido, aparte
  const N=(D.noticias||[]).filter(n=>(+n[0]||0)>t7&&(+n[0]||0)<=T),ob=N.filter(n=>n[2]=="obras"&&/terminada la obra/.test(n[1])).length,nob=N.filter(n=>n[2]=="obras"&&/nueva obra/.test(n[1])).length;
  const RS=(D.noticias||[]).filter(n=>n[2]=="resumen").map(n=>{const m=String(n[1]).replace(/\*\*/g,"").match(/(\d+) controlados · (\d+) sistemas/);return m?{t:+n[0],c:+m[1],s:+m[2]}:null}).filter(Boolean).sort((a,b)=>a.t-b.t);
  // suma de los cambios día a día de la semana; un salto de más de 10 en un día es una carga de datos (p. ej. lista de Inara), no un avance
  const RW=RS.filter(r=>r.t>t7-43200&&r.t<=T);let dc=0,dsis=0;for(let i=1;i<RW.length;i++){const a=RW[i].c-RW[i-1].c,b=RW[i].s-RW[i-1].s;if(Math.abs(a)<=10)dc+=a;if(Math.abs(b)<=10)dsis+=b}
  const r1=RW[RW.length-1]||RS.filter(r=>r.t<=T).pop();
  const ss=n=>`<span class="avs" data-s="${esc(n)}">${esc(n)}</span>`,dl=x=>`<div class="sub2">${x.n==1?"◆ ":x.n==2?"◇ ":""}${ss(x.s.sys)} <b style="color:${x.d>0?"#5adc78":"#ff6a50"}">${x.d>0?"+":""}${c1(x.d)}</b> <span class="sub">(${c1(x.b)} %)</span></div>`;
  const sg=v=>v>0?`<b style="color:#5adc78">+${v}</b>`:v<0?`<b style="color:#ff6a50">${v}</b>`:"=";
  let h=`<div class="balS"><div class="balK">📊 BALANCE DE LOS ÚLTIMOS 7 DÍAS · hasta las 12:00 del ${String(ref.getDate()).padStart(2,"0")}/${String(ref.getMonth()+1).padStart(2,"0")}</div>`;
  if(r1)h+=`<div>🛡 Controlamos <b>${r1.c}</b> sistemas (${sg(dc)}) · presentes en <b>${r1.s}</b> (${sg(dsis)})</div>`;
  h+=`<div>◆ Bastiones: <b style="color:#5adc78">${sub.length} suben</b> · <b style="color:#ff6a50">${baj.length} bajan</b> · ${B.length-sub.length-baj.length} estables</div>`;
  h+=C.length?`<div>⚔ Conflictos terminados: <b>${C.length}</b> · 🏆 ${gan.length} ganados · 💀 ${per.length} perdidos${emp.length?` · ➖ ${emp.length} empate${emp.length==1?"":"s"}`:""}${des?` · ❔ ${des} sin saber el resultado`:""}</div>`+
    (gan.length?`<div class="sub2">🏆 ${gan.slice(0,4).map(c=>ss(c.sys)+comoTxt(c)+(c.en_juego_rival?` (ganamos ${esc(c.en_juego_rival)})`:"")).join(" · ")}</div>`:"")+
    (per.length?`<div class="sub2">💀 ${per.slice(0,4).map(c=>ss(c.sys)+comoTxt(c)+(c.en_juego?` (perdimos ${esc(c.en_juego)})`:"")).join(" · ")}</div>`:""):`<div>⚔ Ningún conflicto terminado esta semana</div>`;
  if(ob||nob)h+=`<div>🏗️ Obras: <b>${ob}</b> terminada${ob==1?"":"s"} · ${nob} nueva${nob==1?"":"s"} en marcha</div>`;
  if(sube.length)h+=`<div style="margin-top:4px"><b style="color:#5adc78">📈 Los que más suben</b></div>`+sube.map(dl).join("");
  if(baja.length)h+=`<div style="margin-top:4px"><b style="color:#ff6a50">📉 Los que más bajan</b></div>`+baja.map(dl).join("");
  return h+`<div class="sub" style="margin-top:4px">Puntos de influencia en 7 días. Se rehace cada día a las 12:00 (hora de España).</div></div>`}
// ---------- v1.95: pilotos en nuestros sistemas (visitas anónimas de EDDN, últimos 7 días) ----------
function pilotosHTML(){if(!D)return"";const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera),dia=k=>new Date(Date.now()-k*86400000).toISOString().slice(0,10);
  const d7=new Set([...Array(7)].map((_,k)=>dia(k))),d14=new Set([...Array(7)].map((_,k)=>dia(k+7)));
  let tot=0,ant=0,rut=0;const H=Array(24).fill(0),V=[];
  for(const s of S){let v=0;for(const[d,n]of Object.entries(s.trafico||{})){if(d7.has(d))v+=n;else if(d14.has(d))ant+=n}tot+=v;V.push([s,v]);
    for(const[d,n]of Object.entries(s.rutas||{}))if(d7.has(d))rut+=n;
    for(const[d,L]of Object.entries(s.hdia||{}))if(d7.has(d))(L||[]).forEach((n,h)=>H[h]+=n||0)}
  if(!tot&&!rut)return"";
  const top=V.filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3),sin=V.filter(x=>!x[1]).sort((a,b)=>(nivImp(a[0].sys)||9)-(nivImp(b[0].sys)||9));
  const off=-new Date().getTimezoneOffset()/60;let bh=0,bv=-1;for(let h=0;h<24;h++){const v=H[h]+H[(h+1)%24]+H[(h+2)%24];if(v>bv){bv=v;bh=h}}
  const hl=h=>String(((h+off)%24+24)%24).padStart(2,"0")+":00",pc=ant?Math.round((tot-ant)/ant*100):null,ss=n=>`<span class="avs" data-s="${esc(n)}">${esc(n)}</span>`;
  return`<div class="dpC piC"><div class="dpK" style="color:#ffb020">👥 PILOTOS EN NUESTROS SISTEMAS · 7 DÍAS</div>
  <div class="dpL"><b>${cr(tot)}</b> visitas${pc!=null?` <span style="color:${pc>=0?"#5adc78":"#ff6a50"}">(${pc>=0?"+":""}${pc} % sobre la semana anterior)</span>`:""}</div>
  ${top.length?`<div class="dpL">🔝 ${top.map(([s,v])=>`${nivImp(s.sys)?(nivImp(s.sys)==1?"◆ ":"◇ "):""}${ss(s.sys)} ${v}`).join(" · ")}</div>`:""}
  ${bv>0?`<div class="dpL">🕘 Más movimiento: <b>${hl(bh)}–${hl(bh+3)}</b></div>`:""}
  ${rut?`<div class="dpL">🧭 ${cr(rut)} rutas de paso</div>`:""}
  ${sin.length?`<div class="dpL">📉 <span style="color:#c08aff">${sin.length} sistemas sin visitas</span>${sin.slice(0,3).length?`: ${sin.slice(0,3).map(([s])=>ss(s.sys)).join(", ")}${sin.length>3?"…":""}`:""}</div>`:""}
  <div class="sub" style="margin-top:4px">Anónimo: EDDN no da nombres. Un piloto que pasa por 3 sistemas cuenta 3 veces. Solo se ve a quien lleva EDMC o similar.</div></div>`}
// ---------- v1.79: «Desde el último parte»: lo que ha llegado del escucha después del último parte de la IA (sin tokens) ----------
function infEn(s,t){let v=null;for(const[x,i]of s.hinf||[]){if(x<=t)v=i;else break}return v}
let DP_AB=false;
function desdeParte(modo){if(!D)return modo=="hud"?{lab:"",panel:""}:"";let tp=0,ed="";try{for(const p of partesVisibles()){const t=p.t||p.publicar_t||0;if(t>tp){tp=t;ed=p.edicion||""}}}catch(e){}
  if(!tp)return modo=="hud"?{lab:"",panel:""}:"";const S=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null),tg=D.tick_global||0;
  const nuevos=S.filter(s=>(s.t||0)>tp),C=S.filter(s=>s.ctrl),alDia=C.filter(s=>(s.t||0)>tg).length;
  const cam=nuevos.map(s=>{const a=infEn(s,tp);return a==null?null:{s,a,d:s.inf-a}}).filter(x=>x&&Math.abs(x.d)>=1)
    .sort((x,y)=>(nivImp(x.s.sys)||9)-(nivImp(y.s.sys)||9)||Math.abs(y.d)-Math.abs(x.d));
  const N=(D.noticias||[]).filter(n=>n[2]!="escucha"&&(+n[0]||0)>tp),NC=N.filter(n=>n[2]=="conflictos").slice(-3).reverse();
  const nom={AM:"SITREP AM",PM:"SITREP PM",FLASH:"SITREP FLASH",ESP:"SITREP ESPECIAL"}[ed]||"último parte";
  const ss=n=>`<span class="avs" data-s="${esc(n)}">${esc(n)}</span>`,V=modo=="alm"?cam:cam.slice(0,6);
  const res=`${nuevos.length} sistema${nuevos.length==1?"":"s"} con datos nuevos · ${alDia} de ${C.length} controlados al día tras el tick`;
  const cuerpo=`<div class="dpL">${res}</div>`+
    (V.length?`<div class="dpL">${V.map(x=>`<span style="color:${x.d>0?"#5adc78":"#ff6a50"}">${x.d>0?"▲":"▼"}</span> ${nivImp(x.s.sys)?(nivImp(x.s.sys)==1?"◆ ":"◇ "):""}${ss(x.s.sys)} ${c1(x.a)} → ${c1(x.s.inf)} %`).join(" · ")}${cam.length>V.length?` · +${cam.length-V.length} más`:""}</div>`:`<div class="dpL sub">Sin cambios de influencia de 1 punto o más.</div>`)+
    NC.map(n=>`<div class="dpL">${negritas(n[1])}</div>`).join("")+
    `<div class="dpL sub">📰 ${N.length} noticia${N.length==1?"":"s"} nueva${N.length==1?"":"s"} en La Crónica</div>`;
  const tit=`📡 DESDE EL ${esc(nom)} (${hora(tp)})`;
  if(modo=="hud"){   // v2.00: dentro de la cabecera, plegado; rojo solo si importa (bajada >1 punto o alerta grave)
    const grave=cam.some(x=>x.d<-1)||nuevos.some(s=>(alerta(s)||[])[0]==2),nada=!nuevos.length&&!N.length;
    const k=nuevos.length||N.length,an=e=>`<span class="dpAn${e?" esp":""}"><i>📡</i></span>`;   // v2.01: dos antenas en espejo, se mueven si hay novedades
    const et=nada?`${an()} SIN NOVEDADES DESDE EL ÚLTIMO PARTE ${an(1)}`:`${an()} <b>${k} NOVEDAD${k==1?"":"ES"} DESDE EL ÚLTIMO PARTE <span class="dpFl">${DP_AB?"▴":"▾"}</span></b> ${an(1)}`;
    return{lab:`<span class="hudDp${nada?" nada":grave?" grave":""}"${nada?"":" data-dp"}>${et}</span>`,
      panel:nada?"":`<div class="dpP"${DP_AB?"":" hidden"}><div class="dpK">${tit}</div>${cuerpo}</div>`}}
  if(modo=="alm")return`<div class="dpC dpA"><div class="dpK">${tit}</div>${cuerpo}</div>`;
  const ab=matchMedia("(min-width:900px)").matches?" open":"";
  return`<details class="dpC ${modo=="hoy"?"dpF":""}"${ab}><summary><span class="dpK">${tit}</span> <span class="sub">· ${nuevos.length} con datos nuevos${cam.length?` · ${cam.length} cambio${cam.length==1?"":"s"}`:""} ▾</span></summary>${cuerpo}</details>`}
// ---------- v1.78: botón flotante de La Crónica y punto en el logo (lo leído se guarda en cada móvil) ----------
function visCro(){try{let v=+localStorage.getItem("cdsn_cro_v")||0;if(!v){v=now();localStorage.setItem("cdsn_cro_v",v)}return v}catch(e){return now()}}
function leidaCro(){try{localStorage.setItem("cdsn_cro_v",now())}catch(e){}botonCro()}
function botonCro(){const b=document.getElementById("fabCro"),pt=document.getElementById("logoPt");if(!b||!D)return;
  if(document.body.classList.contains("lectura"))try{localStorage.setItem("cdsn_cro_v",now())}catch(e){}
  const v=visCro(),N=(D.noticias||[]).filter(n=>n[2]!="escucha"&&(+n[0]||0)>v).length;
  let p=null;try{const ph=parteHoy();p=ph&&ph.sel}catch(e){}
  const tp=p?(p.t||p.publicar_t||0):0,pn=!!p&&tp>v&&now()-tp<86400,r=p?(p.roto||p.perdido?"alto":(p.riesgo||"medio")):"";
  const n=N+(pn?1:0),g=b.querySelector("span");g.textContent=n>99?"99+":n;g.hidden=!n;
  b.className=pn?"late "+r:n?"nuevo":"";b.title=pn?"La Crónica de Sion: parte nuevo de la IA":n?`La Crónica de Sion: ${n} noticia${n==1?"":"s"} nueva${n==1?"":"s"}`:"La Crónica de Sion";
  sitRevisa();if(pt)pt.hidden=!pn||SIT_T>0}   // v2.65: con los ojos verdes sobra el punto amarillo
document.getElementById("fabCro").onclick=()=>{vista("cro");scrollTo(0,0)};
document.getElementById("logoCro").onclick=()=>{if(SIT_T)return sitIr();vista("cro");scrollTo(0,0)};
// v2.34: el escudo de la barra de La Crónica vuelve a su portada, y el símbolo verde lleva a «¿Dónde está RAXXLA?»
const irCro=c=>{try{menuAbre(false)}catch(e){}vista("cro");CS=c;pintaCro();scrollTo(0,0)};
document.getElementById("blLogo").onclick=()=>SIT_T?sitIr():irCro("");
// v2.65: el escudo avisa del SITREP nuevo hasta que se lee (tocando el escudo o con el parte 5 s a la vista) o pasan 12 h.
// Lo leído se guarda aparte de cdsn_cro_v, que cambia solo con abrir La Crónica.
var SIT_T=0,SIT_VIS=0,SIT_ESC=0,SIT_IV=null;   // hora del parte sin leer; medios segundos a la vista; aviso escrito: 0 no, 1 escribiendo, 2 ya
const SIT_H=12*3600,sitEl=()=>document.querySelector("#vCro .fija.intel");
function sitPte(){let p=null;try{const H=parteHoy();p=H&&H.sel}catch(e){}if(!p)return 0;const t=Math.max(p.t||0,p.publicar_t||0);let v=0;try{v=+localStorage.getItem("cdsn_sit_v")||0}catch(e){}return t>v&&now()-t<SIT_H?t:0}
function sitRevisa(){const t=sitPte();if(t==SIT_T)return;const nuevo=t>SIT_T;SIT_T=t;SIT_VIS=0;
  document.querySelectorAll(".escB").forEach(e=>{e.classList.toggle("sit",!!t);if(!e.dataset.t)e.dataset.t=e.title;e.title=t?"SITREP recibido: toca para leerlo":e.dataset.t});
  if(nuevo&&SIT_ESC!=1)SIT_ESC=0;if(t&&!SIT_IV)SIT_IV=setInterval(sitMira,500);if(!t&&SIT_IV){clearInterval(SIT_IV);SIT_IV=null}}
function sitLeido(){try{localStorage.setItem("cdsn_sit_v",SIT_T)}catch(e){}botonCro();if(SIT_T){SIT_T=0;clearInterval(SIT_IV);SIT_IV=null;document.querySelectorAll(".escB").forEach(e=>{e.classList.remove("sit");e.title=e.dataset.t})}}
function sitIr(){irCro("");sitLeido();setTimeout(()=>{const d=sitEl();if(d){d.scrollIntoView({block:"start"});scrollBy(0,-60)}},60)}
function sitMira(){if(document.hidden)return;if(sitPte()!=SIT_T)return botonCro();
  const encima=(e,x,y)=>{const q=document.elementFromPoint(x,y);return!!q&&e.contains(q)};   // nada lo tapa (arranque, avisos, buscador)
  if(!SIT_ESC){const e=[...document.querySelectorAll(".escB")].find(x=>x.offsetWidth);if(!e)return;const r=e.getBoundingClientRect();if(r.bottom>0&&encima(e,r.left+r.width/2,r.top+r.height/2))sitEscribe();return}
  if(SIT_ESC<2)return;   // hasta que el aviso no ha salido, no cuenta como leído
  const d=sitEl();if(!d||!d.offsetHeight){SIT_VIS=0;return}
  const r=d.getBoundingClientRect(),a=Math.max(r.top,50),b=Math.min(r.bottom,innerHeight),alto=b-a;
  if(alto<Math.min(r.height*.9,innerHeight*.4)||!encima(d,r.left+r.width/2,a+alto/2)){SIT_VIS=0;return}
  if(++SIT_VIS>=10)sitLeido()}
function sitEscribe(){SIT_ESC=1;const N="CABALLEROS DE SION",S="SITREP RECIBIDO",B=[...document.querySelectorAll("#barLect>b,header>h1")];
  document.querySelectorAll(".escB").forEach(e=>{e.classList.add("fog");setTimeout(()=>e.classList.remove("fog"),600)});
  B.forEach(b=>{b.classList.add("sitB");b.innerHTML=N+'<span class="sitT" aria-hidden="true"><span></span></span>'});
  const pon=(t,p,c)=>B.forEach(b=>{const x=b.lastChild;x.classList.toggle("p",p);x.firstChild.innerHTML=t+(c?"<i>▮</i>":"")}),fin=()=>{B.forEach(b=>{b.classList.remove("sitB");b.textContent=N});SIT_ESC=2};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){pon(S,true,false);return setTimeout(fin,5000)}
  const pasos=[];for(let i=N.length;i>=0;i--)pasos.push([N.slice(0,i),false,true,28]);for(let i=1;i<=S.length;i++)pasos.push([S.slice(0,i),true,true,75]);
  for(let i=0;i<8;i++)pasos.push([S,true,i%2==1,400]);for(let i=S.length;i>=0;i--)pasos.push([S.slice(0,i),true,true,28]);for(let i=1;i<=N.length;i++)pasos.push([N.slice(0,i),false,true,60]);
  (function sig(){const q=pasos.shift();if(!q)return fin();pon(q[0],q[1],q[2]);setTimeout(sig,q[3])})()}
// v2.59: símbolo dibujado pieza a pieza para poder animarlo (la animación está en index.html, .raxS)
(function raxSimbolo(){const mz=(p,x,y)=>p.map(([a,b])=>[x?1000-a:a,y?1000-b:b]),
    A=[[273,107],[446,107],[446,266],[364,266],[325,336],[187,257]],B=[[132,350],[270,430],[230,500],[270,570],[132,650],[46,500]],
    PZ=[[A,-30,-52],[mz(A,1,0),30,-52],[mz(B,1,0),46,0],[mz(A,1,1),30,52],[mz(A,0,1),-30,52],[B,-46,0]];
  const verde=`<svg viewBox="0 0 1000 1000" aria-hidden="true"><g class="pz">${PZ.map(([p,x,y])=>`<polygon style="--x:${x}px;--y:${y}px" points="${p.join(" ")}"/>`).join("")}</g><polygon class="hx" points="379,290 621,290 742,500 621,710 379,710 258,500" fill="none" stroke="#000" stroke-width="12" stroke-dasharray="22 22"/><g fill="none" stroke="#000" stroke-width="12"><circle cx="500" cy="500" r="97"/><path class="ar" d="M431 381A137 137 0 0 1 569 381M363 500A137 137 0 0 0 431 619M637 500A137 137 0 0 1 569 619"/></g><circle class="pu" cx="500" cy="500" r="17"/></svg>`,
    sonda=`<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#1a1206" stroke-width="4"><path d="M8 40 24 30M40 24 56 14"/><rect x="3" y="36" width="14" height="12" transform="rotate(-32 10 42)" fill="#1a1206"/><rect x="47" y="8" width="14" height="12" transform="rotate(-32 54 14)" fill="#1a1206"/><circle cx="32" cy="27" r="8" fill="#1a1206"/><path d="M22 44Q34 54 46 42M34 36 36 47"/></g></svg>`;
  document.querySelectorAll(".raxS").forEach(b=>{b.innerHTML=`<i class="v">${verde}</i><i class="q" aria-hidden="true">?</i><i class="z">${sonda}</i>`;b.onclick=()=>rsParte()?sdIr():irCro("raxxla");
    b.onkeydown=e=>{if(e.key=="Enter"||e.key==" "){e.preventDefault();b.onclick()}}})})();
document.getElementById("blRes").onclick=()=>{vista("hoy");scrollTo(0,0)};
// v2.39: enlace fijo al buscador: escribe «BUSCADOR» letra a letra, 5 s con el cursor parpadeando, se borra y vuelta a empezar
document.querySelectorAll(".busIco").forEach(b=>b.onclick=()=>busAbre());   // v2.42: pantalla completa
(function busAnima(){const P="BUSCADOR",T=[...document.querySelectorAll(".busIco")],pon=(t,c)=>T.forEach(b=>{b.querySelector("b").textContent=t;b.querySelector("i").classList.toggle("off",!c)});
  if(!T.length)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){pon(P,true);return}
  let n=0,paso=0;const ciclo=()=>{if(n<P.length){n++;pon(P.slice(0,n),true);return setTimeout(ciclo,170)}
    if(paso<10){pon(P,paso%2==1);paso++;return setTimeout(ciclo,500)}
    n=0;paso=0;pon("",true);setTimeout(()=>{pon("",false);setTimeout(ciclo,500)},500)};
  pon("",true);setTimeout(ciclo,800)})();
setInterval(()=>{if(!document.hidden)cargaParte().then(botonCro)},10*60e3);setTimeout(()=>{cargaParte().then(botonCro)},4000);
// ---------- v1.28: Parte del dia (IA, cronica_ia.json de cdsn-datos; lo escribe tools/cronica.py a las 15:00) ----------
const PARTE_URL="https://raw.githubusercontent.com/ortemedder/cdsn-datos/main/cronica_ia.json";
var PARTE=null,PARTE_T=0,PARTE_M="",PARTE_ANT="";
const PARTE_NOM={haiku:"Claude Haiku 5.5",sonnet:"Claude Sonnet 5.5",opus:"Claude Opus 5.5"};
async function cargaParte(){if(PARTE&&Date.now()-PARTE_T<10*60e3)return;
  try{const r=await fresco(PARTE_URL);if(r.ok){PARTE=await r.json();PARTE_T=Date.now()}}catch(e){}}
function partesVisibles(){return((PARTE||{}).partes||[]).filter(p=>(p.publicar_t||0)<=now())}
function parteHoy(){const P=partesVisibles();if(!P.length)return null;
  const f=P.map(p=>p.fecha).sort().pop(),T=P.filter(p=>p.fecha==f);
  // v1.43: SITREP AM y PM: se enseña el más nuevo (PM antes que AM); el AM del mismo día va plegado debajo
  // v1.54: arriba el más nuevo (PM, AM o FLASH); los demás del mismo día van plegados debajo, del más nuevo al más viejo
  const ord=T.slice().sort((a,b)=>(b.t||0)-(a.t||0)),ed=ord[0].edicion||"",L=T.filter(p=>(p.edicion||"")==ed);
  const sel=L.find(p=>p.modelo==PARTE_M)||L.find(p=>p.modelo==(PARTE||{}).modelo)||L[0];
  const vistos=new Set([ed]),otros=[];for(const p of ord)if(p.edicion&&!vistos.has(p.edicion)){vistos.add(p.edicion);otros.push(p)}
  return{f,L,sel,otros}}
const SITREP={AM:"SITREP AM (Situation Report) // Parte Matutino",PM:"SITREP PM (Situation Report) // Parte Vespertino",FLASH:"🚨 SITREP FLASH // Parte Extraordinario",ESP:"📡 SITREP ESPECIAL // A petición del Almirante"},SITREP_C={ESP:"SITREP ESPECIAL // A PETICIÓN DEL ALMIRANTE",AM:"SITREP AM // PARTE MATUTINO",PM:"SITREP PM // PARTE VESPERTINO",FLASH:"SITREP FLASH // PARTE EXTRAORDINARIO"};
function marcaSis(t,dud){return esc(t||"").replace(/\[\[(.+?)\]\]/g,(m,n)=>{const raw=n.replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"');
  return(D&&(D.sistemas||{})[raw])?`<span data-s="${n}" style="color:#ff8c00;cursor:pointer;text-decoration:underline">${n}</span>`:`<b>${n}</b>${(dud||[]).includes(raw)?' <span title="La IA cita un sistema que no está en nuestros datos">⚠</span>':""}`})}
const CINTA=`<div class="cinta">Esta transcripción puede contener errores de desencriptado · STOP</div>`;
function parteRoto(p){return!!(p.roto||(!p.perdido&&(/^\s*\{/.test(p.entradilla||"")||(!(p.puntos||[]).length&&!(p.hacer||[]).length))))}
function ruido(t){return String(t).replace(/[aeiosrnt]/g,c=>Math.random()<.1?"▓▒░#%"[Math.floor(Math.random()*5)]:c)}
// v2.24: día y hora (Madrid) de llegada del parte en el pie, «el 19/12 a las 20:23»
function cuandoParte(t){const d=new Date(t*1000),o={timeZone:"Europe/Madrid"};return`el ${d.toLocaleDateString("es-ES",{...o,day:"2-digit",month:"2-digit"})} a las ${d.toLocaleTimeString("es-ES",{...o,hour:"2-digit",minute:"2-digit",hour12:false})}`}
// v2.75: gasto del mes al final del último parte de cada mes (campo «gasto_mes», lo pone tools/cronica.py c1.31)
function gastoHTML(g){if(!g||!g.mes)return"";const $=x=>(x||0).toFixed(2).replace(".",",")+" $",S=g.sonda,mod=L=>(L||[]).map(m=>esc(PARTE_NOM[m]||m)).join(" y "),
  fila=(t,n,q,m,c)=>`<div class="gaL"><span>${t}<small>${n} ${q}${n==1?"":"s"} · ${mod(m)}</small></span><b>${$(c)}</b></div>`,
  [a,m]=g.mes.split("-"),nom=new Date(+a,m-1,1).toLocaleDateString("es-ES",{month:"long"});
  return`<div class="gasto"><b class="gaT">🧾 CUENTAS DE ${esc(nom.toUpperCase())}</b>${fila("Partes diarios",g.partes,"parte",g.modelos,g.coste)}${S?fila("Sonda de RAXXLA",S.n,"búsqueda",S.modelos,S.coste)+`<div class="gaL gaS"><span>Total del mes</span><b>${$(g.coste+S.coste)}</b></div>`:""}</div>`}
// v2.44: en la portada (port), titular, «Qué hacer hoy» y oportunidad a la vista, y el análisis plegado; an = anuncio que va detrás
let ANA_AB=false,DIAS_AB=false;   // lo que el lector ha desplegado sigue así cuando la página se redibuja
function parteCuerpo(p,port,an){const d=p.dudosos,r=p.riesgo;
  const pie=`<div class="porF">${p.perdido?"Sin respuesta de":"Recibido de"} ${esc(PARTE_NOM[p.modelo]||p.modelo)}${p.t?" "+cuandoParte(p.t):""} · ${p.al_dia!=null?`sistemas con dato nuevo tras el tick: ${p.al_dia} de ${p.ctrl} · `:""}${(p.tokens_in||0).toLocaleString("es")} + ${(p.tokens_out||0).toLocaleString("es")} tokens · ${String(p.coste??"0").replace(".",",")} $${(d||[]).length?` · ⚠ sistemas dudosos: ${d.map(esc).join(", ")}`:""}${(p.cifras||[]).length?` · ⚠ cifras sin confirmar en los datos: ${p.cifras.map(esc).join(", ")}`:""}</div>`;
  if(p.perdido)return`<div class="hostil">📡 TRANSMISIÓN PERDIDA<small>NO SE RECIBIÓ EL PARTE DE HOY</small></div>`+pie;
  if(parteRoto(p)){const salva=(p.titular&&!/^parte del día$/i.test(p.titular)&&!/^\s*\{/.test(p.entradilla||""));
    return`<div class="hostil">⚠ TRANSMISIÓN INTERCEPTADA POR FUERZAS HOSTILES ⚠<small>POSIBLES DATOS ERRÓNEOS</small></div>`+
      (salva?`<div class="porT">${marcaSis(p.titular,d)}</div><div class="porE">${marcaSis(p.entradilla,d)}</div>`:"")+
      `<div class="danado">${esc(ruido(String(p.bruto||p.entradilla||"").slice(0,420)))}…[señal perdida]</div>`+CINTA+pie}
  const pun=(p.puntos||[]).length?`<div style="margin-top:8px">${p.puntos.map(x=>`<div style="margin:6px 0"><b style="color:#ffd228">▸ ${marcaSis(x.titulo,d)}</b><div class="porE" style="font-size:14px">${marcaSis(x.texto,d)}</div></div>`).join("")}</div>`:"";
  const ana=port&&pun?`<details class="anaP"${ANA_AB?" open":""}><summary>▸ Análisis completo (${p.puntos.length} punto${p.puntos.length==1?"":"s"})</summary>${pun}</details>`:pun;
  const hac=`${(p.hacer||[]).length?hacerHTML(p,d):""}
${p.oportunidad?`<div style="margin-top:8px"><b style="color:#66cbff">💡 OPORTUNIDAD</b><div class="porE" style="font-size:14px">${marcaSis(p.oportunidad,d)}</div></div>`:""}${p.raxxla?`<div class="parRax" data-c="raxxla"><b>🌀 DESDE EL CUADERNO DEL PADRINO</b><div class="porE" style="font-size:14px">${marcaSis(p.raxxla,d)}</div></div>`:""}`;
  return`<div class="porT">${marcaSis(p.titular,d)}</div>${r?`<div class="semaf"><i class="b ${r=="bajo"?"on":""}"></i><i class="m ${r=="medio"?"on":""}"></i><i class="a ${r=="alto"?"on":""}"></i> RIESGO ${esc(String(r).toUpperCase())}</div>`:""}
<div class="porE">${marcaSis(p.entradilla,d)}</div>
${port?hac+ana+(an||""):ana+hac}
${gastoHTML(p.gasto_mes)}${CINTA}${pie}`}
// v1.68: anuncios.txt -> [{t: titular, s: subtítulo, c: cuerpo, p: pie}]; bloques separados por ---;
// 1.ª línea = titular, líneas con ~ = subtítulo, «pie:» = pie, el resto = cuerpo (**negrita**). Uno distinto cada día.
function leeAnuncios(t,todos){return String(t||"").split(/^---\s*$/m).map(b=>b.split("\n").filter(l=>!l.trim().startsWith("#")).map(l=>l.trim()).filter(Boolean)).filter(L=>L.length)
  .map(L=>{const off=L.some(l=>/^\[off\]$/i.test(l)),fijo=L.some(l=>/^\[fijo\]$/i.test(l));L=L.filter(l=>!/^\[(off|fijo)\]$/i.test(l));const a={t:L[0]||"",s:"",c:[],p:"",off,fijo};for(const l of L.slice(1)){if(l.startsWith("~"))a.s=l.slice(1).trim();else if(/^pie:/i.test(l))a.p=l.slice(4).trim();else if(/^img:\s*[\w./-]+\.(jpe?g|png|webp|gif)$/i.test(l)&&!l.includes(".."))a.img=l.slice(4).trim();else if(/^cmdrs?:/i.test(l))a.cm=l.replace(/^cmdrs?:/i,"").split(/[,·]/).map(x=>x.trim()).filter(Boolean);else a.c.push(l)}return a})
  .filter(a=>a.t&&(todos||!a.off))}   // v1.71: [off] = apagado
function anuncioHTML(A,i,modo){if(!A&&!ON("anuncios"))return"";A=A||ANUN;if(!A.length)return"";const k=i!=null?i%A.length:rot(A.length,"anuncio"),a=A[k];
  const K=`<div class="anK">— ANUNCIO${modo?"":" · PUBLICIDAD OFICIAL DEL ALMIRANTAZGO"} —</div>`,C=a.c.length?`<div class="anC">${a.c.map(l=>anEnl(negritas(l))).join("<br>")}</div>`:"",P=a.p?`<div class="anP">${negritas(a.p)}</div>`:"";
  const V=ANUN.some(x=>x.t==a.t)?vzB("anu|"+a.t):"";
  const I=(c)=>a.img?`<img class="${c}" src="${esc(a.img)}" alt="${esc(sinMarcas(a.t))}" loading="lazy">`:"";
  if(modo=="a")   // v2.06: recuadro a una columna, al lado del texto
    return`<div class="anunc anA" data-an="${k}">${V}${K}<div class="anT">${negritas(a.t)}</div>${a.s?`<div class="anS">${negritas(a.s)}</div>`:""}${I("anI")}${C}${P}</div>`;
  if(modo=="b")   // v2.06: faja baja estilo clasificados; «leer más» lo despliega entero
    return`<details class="anunc anB" data-an="${k}"><summary>${I("anM")}<span>${K}<b class="anT">${negritas(a.t)}</b>${a.s?` <i>${negritas(a.s)}</i>`:""} <span class="anMas">▸ LEER MÁS</span></span></summary>${V}${I("anI")}${C}${P}</details>`;
  return`<div class="anunc">${V}${K}<div class="anT">${negritas(a.t)}</div>${a.s?`<div class="anS">${negritas(a.s)}</div>`:""}${I("anI")}${C}${P}</div>`}

// v2.29: enlaces dentro de la web en los anuncios: [texto](#raxxla) lleva a esa sección de La Crónica; [texto](#padrino) abre además la bitácora del Padrino
const anEnl=h=>h.replace(/\[([^\]]+)\]\(#([a-z]+)\)/g,(m,t,c)=>c=="padrino"||SECS.some(x=>x[0]==c)?`<a class="anLnk" href="#" data-c="${c}">${t}</a>`:t);
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest(".anLnk");if(!a)return;e.preventDefault();e.stopPropagation();
  const v=document.getElementById("tabLB");if(v&&!v.hidden){v.hidden=true;document.body.style.overflow=""}
  const c=a.dataset.c;CS=c=="padrino"?"raxxla":c;if(VACT!="cro")vista("cro");else pintaCro();scrollTo(0,0);if(c=="padrino")padAbre()},true);
// ---------- v2.08: 🗒 Tablón de anuncios: los anuncios donde salen comandantes de CDSN, clavados en un corcho ----------
function cmdrsAn(a){rxCmdr();const S=new Map();(a.cm||[]).forEach(n=>S.set(n.toLowerCase(),MIEM.get(n.toLowerCase())||n));
  if(RXC){const t=sinMarcas([a.t,a.s,...a.c].join(" "));RXC.lastIndex=0;let m;while((m=RXC.exec(t)))S.set(m[2].toLowerCase(),CM_NOM.get(m[2].toLowerCase().replace(/\s+/g," "))||m[2])}
  return[...S.values()]}
function tablonA(){return ANUN.map((a,i)=>({a,i,c:cmdrsAn(a)})).filter(x=>x.c.length)}
// ---------- v2.13: estado de los servidores de Frontier (D.servidor del escucha: {st:"ok"|"mant"|"caido", msg, desde, t, ant:{st, desde, fin}}) ----------
const SV_ANI=`<span class="svA">`,durTxt=s=>{s=Math.max(0,Math.round(s/60));return s<60?s+" min":Math.floor(s/60)+" h"+(s%60?" "+s%60+" min":"")};
const svLlave=`<span class="svI"><i class="svT">⚙</i><i class="svL">🔧</i></span>`,svNave=`<span class="svI"><i class="svE"></i><i class="svN">🚀</i></span>`,svEnch=`<span class="svI">🔌</span>`;
// v2.76: ¿llegan mensajes de toda la red? «eddn.ultimo» es solo el último de NUESTROS sistemas; se mira si sube el contador «msgs»
// entre subidas del escucha (lo apunta alertas.py a1.11 en alertas.json). Si alertas.json aún es de la subida anterior, se hace aquí la misma cuenta.
function eddnRed(){const e=D&&D.eddn,x=ALR&&ALR.eddn;if(!e||!x||!x.t||e.msgs==null)return null;
  if(D.t<=x.t)return x;
  const n=e.msgs>=x.msgs?e.msgs-x.msgs:e.msgs;return{t:D.t,msgs:e.msgs,n,min:Math.round((D.t-x.t)/60),ult:n?D.t:x.ult}}
const eddnCallado=()=>{const r=eddnRed();return r&&r.n===0&&r.t-r.ult>600?r:null};   // lo normal son miles de mensajes cada 15 min
function eddnCab(viejo){const e=D.eddn;if(!e)return"";const r=eddnRed(),q=eddnCallado();
  const[c,p,x,t]=viejo?["#b9a58c","⚪","","no se sabe: el escucha lleva más de 1 h sin subir datos"]:!e.ok?["#ff4632","🔴"," caído","DESCONECTADO"]:
    q?["#ff4632","🔴"," callado","conectado, pero no llega ningún mensaje de la red desde hace "+hace(q.ult)]:
    ["#5adc78","🟢","","funciona"+(r&&r.n?`: ${r.n.toLocaleString("es-ES")} mensajes de toda la red en ${r.min} min`:"")];
  return` · <span style="color:${c}" title="EDDN ${t}">${p} EDDN${x}</span>`+(e.ultimo?` · <span title="Último mensaje de uno de nuestros sistemas: ${hace(e.ultimo)}. Si es alto, nadie ha pasado por ellos con EDMC o similar">nuestro ${hace(e.ultimo)}</span>`:"")}
// v2.80: ⏱ antigüedad + EDDN + «nuestro», igual en la cabecera de las hojas y en la cinta de La Crónica
function estCab(){const viejo=D.t&&now()-D.t>3600;
  return`<span style="color:${viejo?"#ff4632":"#ff6ec8"}" title="${viejo?"El escucha no ha subido datos en más de 1 h":"Antigüedad de los datos"}">⏱ ${D.t?hace(D.t):"—"}${viejo?" ⚠":""}</span>`+eddnCab(viejo)}
function servEst(){const v=D&&D.servidor,q=eddnCallado();
  if(v&&v.st&&(D.t||now())-(v.t||0)<1800)return v;   // dato del escucha de menos de 30 min
  if(q&&D.eddn.ok)return{st:"eddn",desde:q.ult};   // EDDN callado: el juego puede estar caído
  return v&&v.st?{st:"?"}:null}
// v2.18: mantenimiento con gracia: mecánico, mensajes absurdos, barra trampa, minijuego de tuercas, casco en los escudos y luz roja por el borde
const MANT_MSG=["Ajustando el tick con un martillo…","Buscando Raxxla detrás del servidor 3…","Un thargoide se ha comido un cable de red.","Cambiando el aceite del motor de salto.","Reiniciando el BGS (otra vez).","Barriendo los restos de la última guerra.","Pidiendo permiso a Sirius Corporation para volver.","Contando las estaciones de Brewer, que no se escape ninguna.","Desatascando la cola de EDDN con el destornillador.","El becario ha tropezado con el enchufe de la galaxia.","Engrasando las bisagras de la Rueda Oscura.","Calibrando el escáner de MK1 EL PADRINO."],MANT_PB=[97,98,99,99.5,99.9,12,63,97];
let mantI=0,mantJ=0,mantN=0;
function mantModo(on){document.body.classList.toggle("mant",!!on);let l=document.getElementById("svLuz");
  if(on&&!l){l=document.createElement("div");l.id="svLuz";l.innerHTML=`<svg><rect class="b"/><rect class="h"/><rect class="l"/></svg>`;document.body.appendChild(l);luzMide()}
  if(!on&&l)l.remove()}
function luzMide(){const l=document.getElementById("svLuz");if(!l)return;const w=innerWidth,h=innerHeight,P=2*(w+h-10),d=Math.round(P*.07);
  l.querySelectorAll("rect").forEach(r=>{r.setAttribute("x",2.5);r.setAttribute("y",2.5);r.setAttribute("width",w-5);r.setAttribute("height",h-5);r.setAttribute("rx",10);
    if(r.classList.contains("b"))return;r.style.strokeDasharray=d+" "+P;if(r._a)r._a.cancel();
    if(!matchMedia("(prefers-reduced-motion:reduce)").matches)r._a=r.animate([{strokeDashoffset:0},{strokeDashoffset:-(P+d)}],{duration:3000,iterations:Infinity})})}
addEventListener("resize",luzMide);
setInterval(()=>{if(!document.body.classList.contains("mant"))return;mantI++;document.querySelectorAll(".svMsg").forEach(e=>e.textContent=MANT_MSG[mantI%MANT_MSG.length])},3500);
setInterval(()=>{if(!document.body.classList.contains("mant"))return;mantJ++;const v=MANT_PB[mantJ%MANT_PB.length];
  document.querySelectorAll(".svPb i").forEach(e=>e.style.width=v+"%");document.querySelectorAll(".svPt").forEach(e=>e.textContent=(v<50?"Vuelta a empezar… ":"Instalando paciencia… ")+String(v).replace(".",",")+" %")},2500);
const mantTxtN=()=>`Ayuda a los técnicos: aprieta tuercas · <b>${mantN}</b>${mantN>=25?" · Frontier te debe una":mantN>=10?" · ¡El servidor ha hecho clic!":""}`;
document.addEventListener("click",e=>{if(!e.target.closest(".svTu"))return;mantN++;document.querySelectorAll(".svCn").forEach(x=>x.innerHTML=mantTxtN())});
function servCab(){const v=servEst();mantModo(v&&v.st=="mant");if(!v||v.st=="?")return"";
  const f=(c,tit,txt)=>` · <span class="svC svS sv-${c}" title="${tit}"><i class="svO"></i>${txt}${servBloques()}</span>`,de=v.desde?" desde hace "+durTxt(now()-v.desde):"";   // v2.56: la misma barra que en La Crónica
  if(v.st=="ok")return f("ok","Servidores de Frontier en línea","Servidores o7");
  if(v.st=="mant")return f("mt",esc(v.msg||"Servidores de Frontier en mantenimiento"),"MANTENIMIENTO"+de);
  if(v.st=="caido")return f("ca","Los servidores de Frontier no responden","SIN RESPUESTA"+de);
  return` · <span class="svC" style="color:#ff6a50">${svEnch} EDDN sin mensajes de nadie desde hace ${durTxt(now()-v.desde)}: el juego puede estar caído</span>`}
// v2.54: barra de la franja de La Crónica: 12 bloques, uno por hora (la más antigua primero); cada bloque toma el peor estado de su hora
function servBloques(){const H=(D&&D.servidor&&D.servidor.hist)||[];if(!H.length)return"";
  const fin=H[H.length-1][0],L=H.filter(x=>fin-x[0]<12*3600),B=Array.from({length:12},()=>[]);
  L.forEach(([t,e])=>B[11-Math.floor((fin-t)/3600)].push(e));
  const hh=t=>new Date(t*1000).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}),pc=Math.round(100*L.filter(x=>x[1]=="ok").length/L.length);
  return`<span class="svQ" title="Comprobaciones de las últimas 12 h: ${pc} % en línea">${B.map((b,i)=>{const[c,x]=!b.length?["no","sin datos"]:b.some(e=>e!="ok"&&e!="mant")?["ca","sin respuesta"]:b.includes("mant")?["mt","mantenimiento"]:["ok","en línea"];
    return`<i class="sv-${c}" title="${hh(fin-(12-i)*3600)}–${hh(fin-(11-i)*3600)} · ${x}"></i>`}).join("")}</span>${pc} %`}
function servHud(){const v=servEst();if(!v||v.st=="?")return"";   // v2.13.1: también en la cinta de La Crónica (ahí no se ve la cabecera)
  const f=(c,tit,txt,b)=>`<span class="svS sv-${c}" title="${tit}"><i class="svO"></i>${txt}${b}</span>`;
  return v.st=="ok"?f("ok","Servidores de Frontier en línea",'SERVIDORES <span style="text-transform:none">o7</span>',servBloques()):v.st=="mant"?f("mt","Servidores de Frontier en mantenimiento","MANTENIMIENTO",servBloques()):v.st=="caido"?f("ca","Los servidores de Frontier no responden","SIN RESPUESTA",servBloques()):""}   // v2.80: «EDDN callado» ya lo dice estCab
function servBanda(){const v=servEst();if(!v)return"";const hh=t=>new Date(t*1000).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"});
  if(v.st=="mant"){mantModo(true);const pb=MANT_PB[mantJ%MANT_PB.length];
    return`<div class="svB svMant"><div class="svMec"><span>🚀</span><span class="svMa">🔨</span><span>👨‍🔧</span></div><div class="svTx"><b>FRONTIER EN MANTENIMIENTO</b>${v.desde?" · desde las "+hh(v.desde):""}${v.msg&&v.msg.length>6?` · <i>«${esc(v.msg)}»</i>`:""}
      <div class="svMsg">${MANT_MSG[mantI%MANT_MSG.length]}</div><div class="svPb"><i style="width:${pb}%"></i></div><div class="svPt">Instalando paciencia… ${String(pb).replace(".",",")} %</div>
      <div class="svJg"><button class="svTu" type="button" aria-label="Apretar tuerca">🔩</button><span class="svCn">${mantTxtN()}</span></div>
      <div class="sub">Mientras dure, no se puede jugar ni se mueve el BGS. Los datos de la web se quedan como estaban.</div></div></div>`}
  if(v.st=="caido"||v.st=="eddn")return`<div class="svB" style="border-color:#ff6a50">${svEnch}<div><b>${v.st=="caido"?"LOS SERVIDORES DE FRONTIER NO RESPONDEN":"EDDN SIN MENSAJES DE NADIE"}</b>${v.desde?" · desde las "+hh(v.desde):""}<br>${v.st=="caido"?"Puede ser una caída o un mantenimiento sin avisar.":"Puede que el juego esté caído."} Los datos de la web se quedan como estaban.</div></div>`;
  const a=v.ant;if(v.st=="ok"&&a&&a.st&&a.st!="ok"&&v.desde&&now()-v.desde<3*3600)
    return`<div class="svB" style="border-color:#5adc78">${svNave}<div><b>SERVIDORES DE VUELTA</b> · ${hh(v.desde)}${a.desde?` · ${a.st=="mant"?"el mantenimiento":"la caída"} ha durado ${durTxt(v.desde-a.desde)}`:""}</div></div>`;
  return""}
// ---------- v2.12: ¿DÓNDE ESTÁ RAXXLA? (en honor a MK1 EL PADRINO) · datos del escucha: D.raxxla = {n, sem, lista:[{id,t,tipo,nombre,sys,pos,pal}]} ----------
const RAX_CRED={portanaves:["🟢","broma de piloto","nombre puesto por un comandante o su escuadrón"],señal:["🟡","curioso","señal con una palabra de la leyenda"],senal:["🟡","curioso","señal con una palabra de la leyenda"]};
// v2.12.1: las estaciones y asentamientos los puede bautizar el arquitecto de la colonización -> 🟡; con «| ETIQUETA» de escuadrón -> 🟢
const raxCred=x=>{const t=(x.tipo||"").toLowerCase();if(/\|\s*\w{2,5}\s*$/.test(x.nombre||"")||t=="portanaves")return RAX_CRED.portanaves;
  if(t=="estacion"||t=="asentamiento")return["🟡","curioso","una estación puede bautizarla el arquitecto que colonizó el sistema"];
  return RAX_CRED[t]||["🔴","ANÓMALO","nombre puesto por el propio juego"]};
const raxTipo={portanaves:"portanaves",señal:"señal",senal:"señal",codice:"entrada del códice",estacion:"estación",asentamiento:"asentamiento",cuerpo:"cuerpo celeste"};
function raxCerca(pos){if(!pos)return null;let m=null;for(const s of Object.values(D.sistemas||{})){if(s.fuera||!s.inf||!s.pos)continue;const d=Math.hypot(s.pos[0]-pos[0],s.pos[1]-pos[1],s.pos[2]-pos[2]);if(!m||d<m.d)m={s,d}}return m}
// v2.19: fuera de RAXXLA lo que está en raxxla_excluir.txt y los cuerpos que solo llevan el nombre de su sistema (ej. «Soontill 1» en Soontill)
function raxVale(x){const n=(x.nombre||"").trim(),s=(x.sys||"").trim(),t=(x.tipo||"").toLowerCase();
  if(RAXEX.some(r=>r.test(n)||r.test(s+" · "+n)))return false;
  if(t=="cuerpo"&&s&&n.toLowerCase().startsWith(s.toLowerCase()))return false;return true}
// v2.35: las noticias de RAXXLA del escucha pasan por la misma lista de exclusión (antes solo se aplicaba en la sección)
function raxNotVale(n){if(n[2]!="raxxla")return true;const m=String(n[1]).match(/anomalía en \*\*(.+?)\*\*: (\S+) \*\*(.+?)\*\*/);
  if(!m)return true;const t={"cuerpo":"cuerpo","estación":"estacion","asentamiento":"asentamiento","portanaves":"portanaves","señal":"señal"}[m[2].toLowerCase()]||m[2].toLowerCase();
  return raxVale({sys:m[1],tipo:t,nombre:m[3]})}
function raxRojo(){const L=(((D&&D.raxxla)||{}).lista||[]).filter(raxVale),R=L.filter(x=>raxCred(x)[0]=="🔴"&&now()-(x.t||0)<7*86400);if(!R.length)return"";const x=R[0];
  return`<div class="raxR" data-c="raxxla">🔴 <b>RAXXLA: ANOMALÍA DETECTADA</b> · ${esc(raxTipo[x.tipo]||x.tipo)} «${esc(x.nombre)}» en ${esc(x.sys||"?")}${R.length>1?` y ${R.length-1} más`:""} · <u>abrir el cuaderno</u></div>`}
function raxxlaHTML(){const R=(D&&D.raxxla)||{},L=(R.lista||[]).filter(raxVale).sort((a,b)=>(b.t||0)-(a.t||0));
  let h=`<div class="rax"><div class="raxT">🌀 ¿DÓNDE ESTÁ RAXXLA?</div><div class="raxD">${AV("MK1 EL PADRINO",44)}<i>Sección en honor a <b>CMDR MK1 EL PADRINO</b> y su búsqueda de la verdad.</i></div>${padBoton()}
  <div class="raxQ"><b>¿Existe de verdad?</b> Raxxla es la leyenda más antigua de la galaxia. Desde la novela <i>The Dark Wheel</i> (1984), los pilotos la buscan: un mundo oculto, la entrada a algo más grande, quizá ligado a la Rueda Oscura. Frontier nunca ha dicho si existe. Nadie la ha encontrado… o nadie lo ha contado.</div>
  <div class="raxQ">Nuestro escucha atiende día y noche la red de datos de la galaxia. Cuando algo pronuncia su nombre —o el de la <b>Rueda Oscura</b>, <b>Omphalos</b> o <b>Soontill</b>—, lo anotamos aquí. Son <b>descodificaciones</b>: nombres de portanaves, señales o lugares que contienen esas palabras.</div>${sondaHTML()}${sondaLanza()}`;
  if(!L.length)return h+`<div class="raxV">📡 Sin interceptaciones todavía. Seguimos escuchando.</div>${raxPie()}</div>`;
  const t7=now()-7*86400,S7=L.filter(x=>(x.t||0)>t7&&x.pos);
  h+=`<div class="raxK">📓 CUADERNO DE INTERCEPTACIONES · ${R.n??L.length} desde que escuchamos · ${R.sem??L.filter(x=>(x.t||0)>t7).length} esta semana</div>`;
  const tarjeta=(x,i)=>{const c=raxCred(x),m=raxCerca(x.pos),f=new Date((x.t||0)*1000);
    return`<div class="raxI${c[0]=="🔴"?" raxA":""}"><div class="raxH">📡 INTERCEPTACIÓN #${String(x.id??L.length-i).padStart(4,"0")} · ${f.toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"})}/${f.getFullYear()+1286} ${hora(x.t||0)}</div>
     <div>${esc((raxTipo[x.tipo]||x.tipo||"señal").replace(/^./,m=>m.toUpperCase()))} «<b>${esc(x.nombre||"?")}</b>»${x.pal?` <span class="sub">· palabra: ${esc(x.pal)}</span>`:""}</div>
     <div>${x.sys?`Visto en <b>${esc(x.sys)}</b>`:"Sistema desconocido"}${m?(m.d<0.1?` · <span class="avs" data-s="${esc(m.s.sys)}">¡en un sistema nuestro!</span>`:` · a ${c1(m.d)} al de <span class="avs" data-s="${esc(m.s.sys)}">${esc(m.s.sys)}</span>${nivImp(m.s.sys)==1?" ◆":nivImp(m.s.sys)==2?" ◇":""}`):""}</div>
     <div>Credibilidad: ${c[0]} <i>${c[1]}</i></div>
     <div class="raxG">Anotado en el cuaderno de MK1 EL PADRINO. ${c[0]=="🔴"?"Esto no lo ha escrito un piloto. Nos vemos en el puente.":"La verdad sigue ahí fuera."}</div></div>`};
  // v2.20: compacto: 🔴 en tarjeta; 🟡 y 🟢 en una línea por nombre (repetidos juntos con ×N), 3 a la vista y el resto plegado
  const fch=t=>{const f=new Date((t||0)*1000);return f.toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit"})},nrm=n=>(n||"").replace(/\s+/g," ").trim();
  const ROJ=L.filter(x=>raxCred(x)[0]=="🔴");
  h+=`<div class="raxK">🔴 ANOMALÍAS · ${ROJ.length}</div>`+(ROJ.length?ROJ.map(tarjeta).join(""):`<div class="raxQ sub">Ninguna. Raxxla sigue sin aparecer.</div>`);
  const grupo=(tit,ico,F)=>{const G=new Map();for(const x of L.filter(F)){const k=nrm(x.nombre).toLowerCase();const g=G.get(k);if(g)g.n++;else G.set(k,{x,n:1})}
    if(!G.size)return"";const A=[...G.values()],n=A.reduce((a,g)=>a+g.n,0);
    const fila=({x,n})=>{const m=raxCerca(x.pos);return`<div class="raxF"><span>${ico}</span><span><b>${esc(nrm(x.nombre))}</b> <span class="sub">· ${x.sys?esc(x.sys):"sistema desconocido"}${n>1?` · ×${n}`:""}</span></span><span class="sub" title="${m?`a ${c1(m.d)} al de ${esc(m.s.sys)}`:""}">${fch(x.t)}</span></div>`};
    return`<div class="raxK">${tit} · ${n} ${n==1?"avistamiento":"avistamientos"}${A.length<n?` · ${A.length} distintos`:""}</div>`+A.slice(0,3).map(fila).join("")+
      (A.length>3?`<details class="raxM"><summary>Ver ${A.length-3==1?"el restante":`los ${A.length-3} restantes`}</summary>${A.slice(3).map(fila).join("")}</details>`:"")};
  h+=grupo("🟡 ESTACIONES Y SEÑALES","🏢",x=>raxCred(x)[0]=="🟡");
  h+=grupo("🟢 PORTANAVES","🚀",x=>raxCred(x)[0]=="🟢");
  h+=raxMapa(L,S7);
  if(S7.length){const c=[0,1,2].map(k=>S7.reduce((a,x)=>a+x.pos[k],0)/S7.length),m=raxCerca(c);
    h+=`<div class="raxK">🧭 TRIANGULACIÓN DE LA SEMANA</div><div class="raxQ">Centro de los ecos: a ${c1(Math.hypot(...c))} al de Sol${m?`, a ${c1(m.d)} al de ${esc(m.s.sys)}`:""}. Calculado con ${S7.length} ${S7.length==1?"interceptación":"interceptaciones"}.<br><i>Conclusión del Almirantazgo: Raxxla sigue sin aparecer. Seguimos escuchando.</i></div>`}
  return h+redHTML()+raxPie()+`</div>`}
// v2.33: 📡 PARTE SEMANAL DE LA SONDA (público con «parte_sonda» en ⚙ Ajustes): lo escribe la IA tras cada búsqueda en la red
// (raxxla_parte.json en cdsn-datos). Sin costes ni nada técnico. El último, abierto; los anteriores, plegados.
let SONDA=[];
const sondaVer=()=>AJ.parte_sonda===true;   // estricto, como el archivo de la red
const SD_NIV=["","Silencio en todas las frecuencias","Eco débil","Señal intermitente","Señal fuerte","¡Contacto!"];
const SD_MES=["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"];
function sdFechas(p){const f=s=>{const[a,m,d]=String(s||"").split("-").map(Number);return a?{a:a+1286,m:SD_MES[m-1],d}:null},A=f(p.desde),B=f(p.hasta);
  if(!B)return"";if(!A)return`${B.d} ${B.m} ${B.a}`;return A.m==B.m&&A.a==B.a?`DEL ${A.d} AL ${B.d} ${B.m} ${B.a}`:`DEL ${A.d} ${A.m} AL ${B.d} ${B.m} ${B.a}`}
// ---------- v2.61: el parte de la sonda es una TRANSMISIÓN INTERCEPTADA: llega cifrada, entre ruido, y se descifra con un botón ----------
// Los signos son letra propia (cdsn-cifra.woff2, la hace tools/cifra.py: van en las letras A a X).
const SD_AB=new Set(),sdNiv=p=>Math.max(1,Math.min(5,+p.nivel||1)),sdNum=p=>String(p.n||0).padStart(3,"0");   // SD_AB: transmisiones ya descifradas en esta visita
const SD_PZ=["","Una pieza encendida","Dos piezas encendidas","Tres piezas encendidas","Cuatro piezas encendidas","Cinco piezas encendidas"];
const SD_SIM=(()=>{const mz=(p,x,y)=>p.map(([a,b])=>[x?1000-a:a,y?1000-b:b]),A=[[273,107],[446,107],[446,266],[364,266],[325,336],[187,257]],B=[[132,350],[270,430],[230,500],[270,570],[132,650],[46,500]];
  return[mz(A,1,0),mz(B,1,0),mz(A,1,1),mz(A,0,1),B,A].map(p=>p.join(" "))})();   // la última (arriba a la izquierda) no se enciende nunca
function sdSimbolo(n){return`<svg class="sdXs" viewBox="0 0 1000 1000" role="img" aria-label="Símbolo de Raxxla: ${SD_PZ[n].toLowerCase()} de seis">${SD_SIM.map((p,i)=>`<polygon points="${p}" class="${i<n?"on":""}"/>`).join("")}<g><polygon points="379,290 621,290 742,500 621,710 379,710 258,500" stroke-dasharray="22 22"/><circle cx="500" cy="500" r="97"/><path d="M431 381A137 137 0 0 1 569 381M363 500A137 137 0 0 0 431 619M637 500A137 137 0 0 1 569 619"/><circle class="pu" cx="500" cy="500" r="12"/></g></svg>`}
function sdFrase(p){const f=x=>{const[a,m,d]=String(x||"").split("-").map(Number);return a?{a:a+1286,m:new Date(2000,m-1,1).toLocaleDateString("es-ES",{month:"long"}),d}:null},A=f(p.desde),B=f(p.hasta);if(!B)return"";
  return A?`Captada entre el ${A.d}${A.m==B.m?"":` de ${A.m}`}${A.a==B.a?"":` de ${A.a}`} y el ${B.d} de ${B.m} de ${B.a}.`:`Captada el ${B.d} de ${B.m} de ${B.a}.`}
const sdDom=u=>{try{const h=new URL(u).hostname.replace(/^www\./,"");return/^https?:$/.test(new URL(u).protocol)?h:""}catch(e){return""}};
const sdEnl=(u,t)=>sdDom(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${t(sdDom(u))}</a>`:"";
function sdCabeza(p,viva){const n=sdNiv(p);return`${viva?`<canvas width="640" height="430" aria-hidden="true"></canvas>`:""}<div class="sdXt"><span>RX-${sdNum(p)}</span><span>Sonda de Sion</span></div>${sdSimbolo(n)}
  <div class="sdXi"><h3>Transmisión ${sdNum(p)}</h3><p class="sdXc">${sdFrase(p)}<br>${SD_PZ[n]}. ${SD_NIV[n]}.</p>`}
// viva: con ruido y cifrada hasta que se pulsa el botón. Sin viva (buscador y transmisiones anteriores): se lee directamente.
function sdPagina(p,viva){const ng=typeof negritas=="function"?negritas:esc,foro=u=>u=="forums.frontier.co.uk"?"en el foro":"en "+esc(u);
  const pistas=(T,L,U,c)=>(L||[]).length?`<div class="${c}"><h4>${T}</h4>${L.map((x,i)=>`<div class="sdXd">${ng(x)}${sdEnl((U||[])[i],h=>`Ir a la señal, ${foro(h)}\u00a0↗`)}</div>`).join("")}</div>`:"",E=p.enlaces||{},N=[...(p.nuevas||[]),...(p.actualizadas||[])];
  const hay=[...(p.abiertas_url||[]),...(p.cerradas_url||[]),...Object.values(E)].some(sdDom);if(viva)setTimeout(sdArranca);
  return`<div class="sdX${viva?" viva":""}${viva&&!SD_AB.has(p.n)?" cif":""}" data-n="${+p.n||0}">${sdCabeza(p,viva)}
  <div class="sdXo">Origen: <b style="width:118px"></b><br>Destinatario: <b style="width:60px"></b> <b style="width:84px"></b></div>
  ${viva?`<div class="sdXz"><div class="sdXg" aria-hidden="true"></div><button type="button" data-sdab>Descifrar la transmisión</button></div>`:""}
  <div class="sdXa">${vzB("son|"+p.n)}<p class="sdXp" tabindex="-1">${ng(p.senal||"")}</p>${pistas("Puertas entreabiertas",p.abiertas,p.abiertas_url,"")}${pistas("Puertas selladas",p.cerradas,p.cerradas_url,"no")}
  ${N.length?`<div class="sdXf"><h4>La señal original</h4>${N.map(t=>sdEnl(E[t],h=>`${ng(t)}<span>${esc(h)}\u00a0↗</span>`)||`<div class="sdXd">${ng(t)}</div>`).join("")}</div>`:""}${hay?`<p class="sdXn">Lo que hay al otro lado está casi siempre en inglés.</p>`:""}
  ${p.frase?`<div class="sdXq">${AV("MK1 EL PADRINO",60)}<div><q>${esc(p.frase)}</q><span>MK1 El Padrino</span></div></div>`:""}
  <p class="sdXe">Fin de la transmisión.<br>La sexta pieza no se ha encendido nunca.</p></div></div></div>`}
// El ruido: un solo reloj para todas las transmisiones vivas que estén a la vista
let sdReloj=0;const sdQuieto=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function sdArranca(){clearInterval(sdReloj);const L=[...document.querySelectorAll(".sdX.viva")].map(e=>({e,m:null}));if(!L.length)return;
  const pasa=()=>{if(document.hidden)return;let vivo=false;for(const o of L){if(!o.e.isConnected)continue;vivo=true;const b=o.e.getBoundingClientRect();if(!b.width||b.bottom<0||b.top>innerHeight)continue;
      if(!o.m){o.m=sdMonta(o.e);o.m();if(sdQuieto())o.fin=true}else if(!o.fin)o.m()}if(!vivo)clearInterval(sdReloj)};
  pasa();sdReloj=setInterval(pasa,90)}
function sdMonta(e){const R=Math.random,cv=e.querySelector("canvas"),x=cv.getContext("2d"),g=()=>String.fromCharCode(65+(R()*24|0)),Z=e.querySelector(".sdXg"),PZ=[...e.querySelectorAll(".sdXs>polygon")],niv=PZ.filter(p=>p.classList.contains("on")).length;
  const EN=[0,1,2,3,4].slice(0,niv),br=PZ.map((_,i)=>i<niv?1:0);let k=0,F=[],PAL=[],aso=null,banda=-9;e.sdDes=-1;
  const fila=(y,t)=>{x.fillStyle="#020504";x.fillRect(0,y,640,2);for(let i=0;i<640;i+=2){const f=i/640,h=Math.exp(-Math.pow((f-.5-.03*Math.sin(t/18))*3.1,2)),l=[.13,.31,.72,.88].some(a=>Math.abs(f-a-.004*Math.sin(t/9+a*40))<.004)&&Math.sin(t/5+f*30)>-.2,v=R()*R()*(.12+.5*h)+(l?.38*R():0);
      if(v>.05){x.fillStyle=`rgba(${20+60*v|0},${120+130*v|0},${95+90*v|0},${Math.min(.85,v)})`;x.fillRect(i,y,2,2)}}};
  for(let y=0;y<430;y+=2)fila(y,-y/2);
  if(Z&&Z.offsetWidth){const N=Math.max(18,Math.floor(Z.offsetWidth/10.6)),L=[""];for(const w of (e.dataset.txt||e.querySelector(".sdXp").textContent).split(" ")){const u=L[L.length-1];if((u+" "+w).trim().length>N)L.push(w);else L[L.length-1]=(u+" "+w).trim()}
    const LL=L.slice(0,+e.dataset.filas||10);Z.style.gridTemplateColumns=`repeat(${N},1fr)`;Z.innerHTML="<i></i>".repeat(N*LL.length);
    F=[...Z.children].map((c,i)=>({c,x:i%N,y:i/N|0,r:LL[i/N|0][i%N]||"",s:R()<.12?"":g(),o:.45+.55*R(),u:R()}));
    LL.forEach((l,y)=>{for(const m of l.matchAll(/\p{L}{6,}/gu))PAL.push([y,m.index,m[0].length])})}
  return()=>{k++;
    // los lados encendidos van saltando entre cinco piezas; siempre hay tantos como el nivel
    if(niv<5&&k%11==0){const lib=[0,1,2,3,4].filter(i=>!EN.includes(i));EN.push(lib[R()*lib.length|0]);EN.shift()}
    PZ.forEach((p,i)=>{const d=EN.includes(i)?1:0;br[i]+=(d-br[i])*.42;let v=br[i];if(d&&!sdQuieto()&&R()<.06)v*=.45;p.style.fill=`rgb(${4+43*v|0},${17+207*v|0},${12+154*v|0})`;p.style.stroke=v>.5?"#b9ffe6":"#2a7a60"});
    if(!e.classList.contains("cif"))return;
    x.drawImage(cv,0,0,640,428,0,2,640,428);fila(0,k);
    // de vez en cuando asoma una palabra de verdad; una interferencia barre las líneas
    if(k%26==8&&PAL.length)aso=[...PAL[R()*PAL.length|0],k+9];if(aso&&k>aso[3])aso=null;if(R()<.09)banda=0;else if(banda>-5)banda+=1.3;
    const golpe=R()<.05,q=e.sdDes<0?0:(e.sdDes++)/22;
    for(const f of F){const c=f.c,st=c.style;if(q&&f.u<q*1.25-.025*f.y){if(f.d)continue;f.d=1;c.textContent=f.r;c.className="l";st.opacity=1;st.transform="";continue}
      const v=R(),b=Math.abs(f.y-banda)<.8;if(v<.05)f.s="";else if(v<(b?.7:.13))f.s=g();if(R()<.12)f.o=R()<.25?.08:.4+.6*R();
      const as=aso&&f.y==aso[0]&&f.x>=aso[1]&&f.x<aso[1]+aso[2]&&R()>.12;c.textContent=as?f.r:f.s;c.className=as?"l":b||v<.03?"f":"";st.opacity=as?1:golpe?.25*f.o:f.o;st.transform=b?`translateX(${(R()*8-4).toFixed(1)}px)`:""}
    if(q>1.35)sdAbre(e)}}
function sdAbre(e){e.classList.remove("cif");e.querySelector(".sdXp")?.focus({preventScroll:true});vzTodoPinta()}
function sdDescifra(e){const n=+e.dataset.n;if(!e.classList.contains("cif")||e.sdDes>0)return;SD_AB.add(n);const b=e.querySelector("[data-sdab]");if(sdQuieto()||e.sdDes===undefined)return sdAbre(e);e.sdDes=1;b.textContent="Descifrando…";b.disabled=true}
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-sdab],[data-sdgo]");if(!b)return;const e=b.closest(".sdX");if(b.matches("[data-sdab]"))return sdDescifra(e);sdIr()});
// abre RAXXLA por la transmisión y la descifra
function sdIr(){irCro("raxxla");setTimeout(()=>{const d=document.querySelector("#vCro .sonda .sdX.viva");if(!d)return;d.scrollIntoView({block:"start"});scrollBy(0,-70);setTimeout(()=>sdDescifra(d),500)},60)}
// ---------- v2.62: SEÑAL ENTRANTE: 48 h después de cada transmisión, el símbolo de RAXXLA de la cabecera avisa ----------
// Ciclo de 8 s: ruido, destello, ondas de radar y símbolo limpio. Alrededor, 16 luces: se apaga una cada 3 h. En el ordenador, además, un cartel.
const RS_H=48;let rsReloj=0;
const rsFin=p=>(p.t||Date.parse(p.fecha+"T05:00:00Z")/1000)+RS_H*3600;   // los partes sin hora («t», desde r1.9) cuentan desde las 6:00
const rsQueda=()=>{const u=sondaVer()&&SONDA[0];return u?Math.min(RS_H,Math.ceil((rsFin(u)-Date.now()/1000)/3600)):0};
const rsParte=()=>rsQueda()>0?SONDA[0]:null;
function rsRevisa(){const h=rsQueda(),si=h>0,tx=si?`Transmisión ${sdNum(SONDA[0])} de la sonda: la señal se pierde en ${h} h. Toca para descifrarla`:"¿Dónde está RAXXLA?";
  document.querySelectorAll(".raxS").forEach(b=>{b.classList.toggle("sen",si);b.title=tx;b.setAttribute("aria-label",tx);
    if(si&&!b.querySelector("canvas"))b.insertAdjacentHTML("beforeend",'<canvas aria-hidden="true"></canvas><u class="rsP"></u>')});
  const c=document.getElementById("blSen");c.hidden=!si;c.title=tx;c.onclick=sdIr;
  if(!si){clearInterval(rsReloj);rsReloj=0}else if(sdQuieto()){clearInterval(rsReloj);rsReloj=0;rsPinta(5.8)}   // movimiento reducido: quieto, con la cuenta atrás
  else if(!rsReloj)rsReloj=setInterval(()=>{if(!document.hidden)rsPinta(performance.now()/1000%8)},80)}
setInterval(rsRevisa,60e3);
function rsPinta(t){const h=rsQueda();document.querySelectorAll(".raxS.sen").forEach(b=>{if(b.clientWidth)rsDibuja(b.querySelector("canvas"),b.clientWidth,t,h)});
  const c=document.getElementById("blSen");if(c.clientWidth)rsCartel(c,t,h)}
const rsPz=SD_SIM.map(p=>new Path2D("M"+p+"Z")),rsO=document.createElement("canvas");
function rsDibuja(c,S,t,h){const R=Math.random,D=Math.min(3,window.devicePixelRatio||1),W=S*2.3,px=Math.round(W*D);if(c.width!=px)c.width=c.height=px;
  const x=c.getContext("2d"),n=t<2?1:t<2.4?1-(t-2)/.4:t<4.5?0:t<4.8?.5:t<7?0:Math.min(1,(t-7)/.7),roto=n>.4;   // n: cuánto ruido hay
  x.setTransform(D,0,0,D,px/2,px/2);x.clearRect(-W/2,-W/2,W,W);
  for(const t0 of[2.3,2.85,3.4]){const q=(t-t0)/1.3;if(q>0&&q<1){x.strokeStyle=`rgba(61,255,176,${(1-q)*.95})`;x.lineWidth=S*.075*(1-q*.5);x.beginPath();x.arc(0,0,S*(.55+q*.55),0,7);x.stroke()}}
  // el símbolo se dibuja aparte para poder cortarlo en tiras
  const P=Math.round(S*D);rsO.width=rsO.height=P;const y=rsO.getContext("2d"),fl=Math.max(0,1-Math.abs(t-2.5)/.45);
  y.fillStyle=roto?"#06231a":`rgb(${5+45*fl|0},${138+117*fl|0},${99+77*fl|0})`;y.beginPath();y.roundRect?y.roundRect(0,0,P,P,P*.23):y.rect(0,0,P,P);y.fill();y.scale(P/1000,P/1000);
  for(const p of rsPz){y.fillStyle=!roto?"#000":R()<.45?"#0b4a35":R()<.12?"#fff":"#2dffa8";y.fill(p)}
  y.strokeStyle=roto?"#2dffa8":"#000";y.lineWidth=34;y.beginPath();y.arc(500,500,100,0,7);y.stroke();
  y.fillStyle=roto?"#fff":`rgba(255,255,255,${n?.35:.68+.32*Math.sin(t*5)})`;y.beginPath();y.arc(500,500,52,0,7);y.fill();
  if(n>.1)for(let i=0;i<1000;i+=125)for(let j=0;j<1000;j+=125)if(R()<.2*n){y.fillStyle=R()<.5?"#020504":R()<.5?"#d8ffe9":"#1fae7c";y.fillRect(i,j,125,69)}
  if(n>.1)for(let u=0;u<P;){const a=Math.min(P-u,Math.max(1,Math.round(P*(.07+R()*.16)))),dx=R()<.6*n?(R()-.5)*S*.5*n:0;x.drawImage(rsO,0,u,P,a,-S/2+dx,-S/2+u/D,S,a/D);u+=a}
  else{x.shadowColor=`rgba(45,255,168,${.55+.45*fl})`;x.shadowBlur=S*(.18+.4*fl)*D;x.drawImage(rsO,-S/2,-S/2,S,S);x.shadowBlur=0}
  const viv=Math.ceil(h/3),col=h<=6?"#ff5a46":h<=24?"#ffc83c":"#7dffc8";
  for(let i=0;i<16;i++){const a=-Math.PI/2-(i+.5)/8*Math.PI,on=i<viv;x.globalAlpha=!on?.28:i==viv-1&&Math.sin(t*Math.PI*2)<0?.2:1;x.fillStyle=on?col:"#5d6b64";x.beginPath();x.arc(Math.cos(a)*S*.76,Math.sin(a)*S*.76,S*(on?.052:.036),0,7);x.fill()}x.globalAlpha=1}
// el cartel llega cifrado, se lee «SEÑAL RECIBIDA» y pasa a la cuenta atrás
function rsCartel(c,t,h){const uno=t<4.65,s=uno?"SEÑAL RECIBIDA":`SE PIERDE EN ${h} H`,q=t<1.2?0:t<2.4?(t-1.2)/1.2:t<4.3?1:uno?1-(t-4.3)/.35:t<5.1?(t-4.65)/.45:t<7.3?1:1-(t-7.3)/.5;
  const H=[...s].map((l,i)=>l==" "||(i+.5)/s.length<q?l:`<i><u>${String.fromCharCode(65+Math.random()*24|0)}</u></i>`).join("");if(c._h!=H)c.innerHTML=c._h=H;
  c.classList.toggle("ca",!uno);c.style.opacity=t>2.5&&t<3.7&&Math.floor((t-2.5)/.3)%2?.35:1}
// v2.44: entero en la portada solo el día en que sale; el resto de la semana, una línea que lleva a él.
const sondaHoy=()=>sondaVer()&&SONDA.length&&SONDA[0].fecha==new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"})?SONDA[0]:null;
function sondaPortada(){if(!sondaVer()||!SONDA.length)return"";const u=SONDA[0];
  if(!sondaHoy())return`<div class="sdAv" data-c="raxxla">📡 <b>Transmisión ${sdNum(u)} de la sonda</b> · ${esc(SD_NIV[sdNiv(u)])} · <u>${SD_AB.has(u.n)?"leerla otra vez":"descifrarla"}</u></div>`;
  setTimeout(sdArranca);   // v2.61: el día que sale, solo el símbolo, un trozo cifrado y el botón
  return`<section class="sonda"><div class="sdX viva cif" data-filas="3" data-n="${+u.n||0}" data-txt="${esc(u.senal||"")}">${sdCabeza(u,true)}<div class="sdXz"><div class="sdXg" aria-hidden="true"></div><button type="button" data-sdgo>${SD_AB.has(u.n)?"Volver a la transmisión":"Descifrar la transmisión"}</button></div></div></div></section>`}
// v2.52: el lanzamiento (21-dic, del anuncio de la sonda), siempre el último de la lista: el origen de la misión. Fijo aquí para que siga aunque se quite el anuncio.
const SD_LANZA=[
 "Sala de control del escuadrón, hora de despegue. **MK1 El Padrino**, director del Proyecto RAXXLA, levantó el brazo, apuntó a la galaxia y dijo solo una palabra: «Suéltenla». Y la sonda salió disparada hacia lo desconocido con más ilusión que combustible.",
 "Lleva a bordo un escáner de última generación, una fotocopia del cuaderno del Padrino (el original no lo suelta ni para ducharse) y un termo de café por si se encuentra a alguien al llegar.",
 "En la sala, todo el mundo señalaba la ventana: unos a la sonda, otros a la galaxia y uno, por pura costumbre, a la cafetera. Los técnicos juran que la consola marcó «SEÑAL: QUIZÁ», que en el idioma del Padrino es casi un sí.",
 "El único que se perdió el despegue fue el compañero del rincón, sentado en el último modelo de **Kerwin Len Dao Co.**, instalado dentro de la sala de control «por si la misión se alargaba». Asegura que lo siguió en directo por la tableta y con mejor imagen que nadie. Nadie le ha pedido más detalles.",
 "**Misión:** recorrer la galaxia escuchando cada señal rara, cada transmisión cortada y cada rumor de taberna, y volver con lo que encuentre. Si vuelve con las manos vacías, el Padrino ya tiene la respuesta preparada: «Otro sitio descartado. Ya queda menos»."
];
function sondaLanza(){return`<section class="sonda sdLz"><div class="sdP"><div class="sdSel">EXP. RX-000<br>CLASIFICACIÓN: ABIERTA</div><div class="sdT">🚀 LANZAMIENTO DE LA SONDA</div><div class="sdS">ORIGEN DE LA MISIÓN · 21 DIC 3312</div><div class="sdFil">✦ ⋆ ✧ ⋆ ✦</div>
  <h3>¡LANZADA LA SONDA! RUMBO: RAXXLA</h3><div class="sdLzS">El Padrino señala, la sala aplaude y uno se lo pierde en el baño</div><a class="sdLzI" href="anuncio-sonda-hd.jpg" target="_blank" rel="noopener" title="Ver el dibujo en grande"><img src="anuncio-sonda.jpg" alt="Lanzamiento de la sonda rumbo a Raxxla" loading="lazy"></a>
  ${vzB("lan")}<details><summary>leer la crónica del lanzamiento</summary>${SD_LANZA.map(l=>`<p>${negritas(l)}</p>`).join("")}</details><div class="sdLzP">Rumbo: desconocido · Combustible: optimismo · Retorno: cuando haya noticias</div></div></section>`}
function sondaHTML(forzar){if(!(forzar||sondaVer())||!SONDA.length)return"";const[u,...v]=SONDA;
  return`<section class="sonda">${sdPagina(u,true)}${v.length?`<details class="sdH"><summary>Transmisiones anteriores · ${v.length}</summary>${v.map(p=>`<details class="sdO"><summary>Transmisión ${sdNum(p)} · ${sdFechas(p)} · ${SD_NIV[sdNiv(p)]}</summary>${sdPagina(p)}</details>`).join("")}</details>`:""}</section>`}
// v2.21/v2.22: BITÁCORA DE MK1 EL PADRINO: botón con su retrato y, al abrirla, 4 secciones (dossier, sistemas, hipótesis, espectrogramas con imágenes y audios)
const PAD_MEDIA="";
// v2.25: 🛰 ARCHIVO DE LA RED (🔒 secreto, en preparación): lo que Claude encuentra en la red sobre Raxxla (raxxla_red.txt en cdsn-datos).
// Se edita en el Almirantazgo (🌀 Raxxla › 🛰 Archivo de la red). En la web solo sale si en ⚙ Ajustes «raxxla_red» está a true.
let RED=[];
const RED_TIPO={canon:["📜","Canon","#7a3a10"],desarrolladores:["🛠","Frontier","#1f5f8b"],comunidad:["👥","Comunidad","#4c6b22"],pista:["🔎","Pista","#8b1f1f"],prensa:["📰","Prensa","#555"]};
const redLee=t=>t.split(/^---\s*$/m).filter(b=>!/^\s*\[off\]\s*$/mi.test(b)).map(b=>b.split("\n").filter(l=>!l.trim().startsWith("#")).join("\n").trim()).filter(Boolean).map(b=>{const[a,...r]=b.split("\n"),F=[],X=[];let tipo="",nu="",ac="";
  for(const l of r){const m=l.match(/^\s*(tipo|fuente|nuevo|actualizado)\s*:\s*(\S.*)$/i),k=m&&m[1].toLowerCase();if(k=="tipo")tipo=m[2].trim().toLowerCase();else if(k=="fuente")F.push(m[2].trim());else if(k=="nuevo")nu=m[2].trim();else if(k=="actualizado")ac=m[2].trim();else X.push(l)}
  const k=a.indexOf(" · ");return{f:k>0?a.slice(0,k).trim():"",t:(k>0?a.slice(k+3):a).trim(),tipo,fu:F,x:X.join("\n").trim(),nu,ac}});   // v2.27: marcas nuevo/actualizado de la última búsqueda
const redVer=()=>AJ.raxxla_red===true;   // estricto: si falta en ajustes.json, sigue en secreto
function redFicha(e){const ng=typeof negritas=="function"?negritas:esc,[i,n,c]=RED_TIPO[e.tipo]||["🛰",e.tipo||"Red","#555"];
  const dom=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch(x){return u}};
  return`<article class="redF"><div class="redM"><span class="redT" style="background:${c}">${i} ${esc(n)}</span>${e.nu?`<span class="redT redNu">🆕 NUEVO</span>`:e.ac?`<span class="redT redNu">🔄 ACTUALIZADO ${esc(e.ac.slice(0,5))}</span>`:""}${e.f?`<span>${esc(e.f)}</span>`:""}</div><h3>${ng(e.t)}</h3>${e.x?`<p>${ng(e.x).replace(/\n/g,"<br>")}</p>`:""}${e.fu.length?`<div class="redFu">${e.fu.filter(u=>/^https?:\/\//i.test(u)).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener">🔗 ${esc(dom(u))}</a>`).join("")}</div>`:""}</article>`}
function redHTML(){if(!redVer()||!RED.length)return"";
  return`<details class="redD"><summary>🛰 <b>ARCHIVO DE LA RED</b> · ${RED.length} ${RED.length==1?"ficha":"fichas"}${(n=>n?` · <b style="color:#ffd228">${n} 🆕</b>`:"")(RED.filter(e=>e.nu||e.ac).length)} · lo que se dice de Raxxla fuera del escuadrón</summary><div class="redL">${RED.map(redFicha).join("")}</div></details>`}   // los archivos están en la propia web (carpeta padrino/)
// v2.23: «nueva entrada» del Padrino: cambia el contenido de su cuaderno respecto a lo último que viste en este navegador
function padFirma(){let h=0;const t=PAD_SEC.map(([k])=>PADRINO[k].map(e=>e.t+"|"+e.x+"|"+e.m.map(m=>m[1]).join(",")).join("§")).join("¶");for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return t.length?String(h):""}
function padNuevo(){const f=padFirma();if(!f)return false;let v="";try{v=localStorage.getItem("cdsn_pad_visto")||""}catch(e){}return v!=f}
function padVisto(){try{localStorage.setItem("cdsn_pad_visto",padFirma())}catch(e){}}
function padAviso(){return padNuevo()?`<div class="padAv" data-c="raxxla">📓 <b>MK1 EL PADRINO ha actualizado su cuaderno</b> · <u>abrir la bitácora</u></div>`:""}
function padBoton(){const n=PAD_SEC.reduce((a,[k])=>a+PADRINO[k].length,0),u=PADRINO.dos[0]||PADRINO.sis[0]||PADRINO.hip[0]||PADRINO.esp[0];
  return`<button class="padB" type="button" aria-label="Abrir la bitácora de MK1 EL PADRINO">${padNuevo()?`<span class="padNu">NUEVO</span>`:""}<img src="padrino-bitacora.jpg" alt="" loading="lazy"><span class="padBt"><span class="padBk">📓 BITÁCORA DE</span><b>MK1 EL PADRINO</b><span class="padBs">${n?`${n} ${n==1?"anotación":"anotaciones"} · ${u?esc(sinMarcas(u.t)):""}`:"Cuaderno de a bordo"}</span><span class="padBa">Dossier · Sistemas · Hipótesis · Espectrogramas ›</span></span></button>`}
function padTexto(x){const ng=typeof negritas=="function"?negritas:esc;   // [[Sistema]] = enlace a su ficha
  return ng(x).replace(/\[\[([^\]]+)\]\]/g,(m,n)=>{const k=Object.keys((D&&D.sistemas)||{}).find(z=>z.toLowerCase()==n.trim().toLowerCase());return k?`<a href="#" class="padS" data-ps="${esc(k)}">${esc(k)}</a>`:`<span class="padS">${n}</span>`}).replace(/\n/g,"<br>")}
function padMedia(m){const u=f=>/^https?:/i.test(f)?f:PAD_MEDIA+f.replace(/^\/+/,"");
  return m.length?`<div class="padMd">${m.map(([t,f])=>t=="audio"?`<div class="padAu"><span>🔊 ${esc(f.split("/").pop())}</span><audio controls preload="none" src="${esc(u(f))}"></audio></div>`:`<a href="${esc(u(f))}" target="_blank" rel="noopener" class="padIm"><img src="${esc(u(f))}" alt="${esc(f.split("/").pop())}" loading="lazy"></a>`).join("")}</div>`:""}
function padPinta(){const v=document.getElementById("padLB");if(!v)return;const ng=typeof negritas=="function"?negritas:esc,L=PADRINO[PAD_TAB]||[];
  v.querySelector(".padTabs").innerHTML=PAD_SEC.map(([k,n])=>`<button data-pt="${k}" class="${k==PAD_TAB?"on":""}">${n}${PADRINO[k].length?` <small>${PADRINO[k].length}</small>`:""}</button>`).join("");
  v.querySelector(".padE").innerHTML=L.length?L.map(e=>`<article>${vzB("pad|"+PAD_TAB+"|"+e.t)}<h3>${ng(e.t)}</h3>${e.x?`<p>${padTexto(e.x)}</p>`:""}${padMedia(e.m)}</article>`).join(""):`<p class="padV">${PAD_TAB=="esp"?"Aún no hay grabaciones ni espectrogramas. El Padrino sigue escuchando.":"Las páginas de esta sección siguen en blanco. El Padrino aún está en ello."}</p>`}
function padAbre(){let v=document.getElementById("padLB");if(!v){v=document.createElement("div");v.id="padLB";document.body.appendChild(v)}
  if(!PADRINO[PAD_TAB].length){const k=PAD_SEC.find(([k])=>PADRINO[k].length);if(k)PAD_TAB=k[0]}
  v.innerHTML=`<div class="padC" role="dialog" aria-label="Bitácora de MK1 EL PADRINO"><button class="tabX padX" aria-label="Cerrar">✕</button>
    <div class="padH"><img src="padrino-bitacora.jpg" alt="CMDR MK1 EL PADRINO en su cabina"><div class="padHt"><span>📓 BITÁCORA DE</span><strong class="padN">MK1 EL PADRINO</strong><i>Cuaderno de a bordo de la búsqueda de Raxxla</i></div></div>
    <div class="padTabs" role="tablist"></div><div class="padE"></div>
    <div class="padF">— Fin de las anotaciones · La verdad sigue ahí fuera —</div></div>`;
  padPinta();v.hidden=false;document.body.style.overflow="hidden";padVisto();const nu=document.querySelector(".padNu");if(nu)nu.remove()}
function padCierra(){const v=document.getElementById("padLB");if(v){v.hidden=true;document.body.style.overflow="";v.querySelectorAll("audio").forEach(a=>a.pause())}}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".padB")){padAbre();return}const v=document.getElementById("padLB");if(!v||v.hidden)return;
  const t=e.target.closest(".padTabs button");if(t){PAD_TAB=t.dataset.pt;v.querySelectorAll("audio").forEach(a=>a.pause());padPinta();v.querySelector(".padTabs").scrollIntoView({block:"nearest"});return}
  const ps=e.target.closest("[data-ps]");if(ps){e.preventDefault();padCierra();abreFicha(ps.dataset.ps);return}
  if(e.target.closest(".padX")||e.target==v)padCierra()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")padCierra()});
// v2.23: mapa de los ecos: vista desde arriba de la galaxia (x, z), con escala raíz para que quepan la burbuja y los ecos lejanos
function raxMapa(L,S7){const P=L.filter(x=>x.pos);if(!P.length)return"";const W=360,C=W/2,RM=Math.max(1000,...P.map(x=>Math.hypot(x.pos[0],x.pos[2])))*1.05;
  const xy=p=>{const d=Math.hypot(p[0],p[2]);if(d<1e-6)return[C,C];const r=Math.sqrt(d/RM)*(C-20);return[C+p[0]/d*r,C-p[2]/d*r]};
  const rr=d=>Math.sqrt(d/RM)*(C-20),an=[100,1000,10000,40000].filter(d=>d<RM);
  const nos=Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf&&s.pos).map(s=>xy(s.pos));
  const col={"🔴":"#ff4632","🟡":"#ffd228","🟢":"#5adc78"};
  let g=`<svg class="raxMap" viewBox="0 0 ${W} ${W}" role="img" aria-label="Mapa de los ecos de Raxxla"><circle cx="${C}" cy="${C}" r="${C-14}" class="rmF"/>`+
    an.map(d=>`<circle cx="${C}" cy="${C}" r="${rr(d).toFixed(1)}" class="rmA"/><text x="${C+3}" y="${(C-rr(d)-3).toFixed(1)}" class="rmT">${d>=1000?d/1000+" mil":d} al</text>`).join("")+
    nos.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" class="rmN"/>`).join("")+
    P.map(x=>{const[a,b]=xy(x.pos),c=raxCred(x)[0];return`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${c=="🔴"?5:3.4}" fill="${col[c]}" class="rmP"><title>${esc((x.nombre||"").replace(/\s+/g," "))} · ${esc(x.sys||"?")}</title></circle>`}).join("");
  if(S7.length){const c=[0,1,2].map(k=>S7.reduce((a,x)=>a+x.pos[k],0)/S7.length),[a,b]=xy(c);g+=`<g class="rmC"><line x1="${a-7}" y1="${b}" x2="${a+7}" y2="${b}"/><line x1="${a}" y1="${b-7}" x2="${a}" y2="${b+7}"/><circle cx="${a}" cy="${b}" r="9"/></g>`}
  g+=`<text x="${C}" y="${C+4}" class="rmS">Sol</text></svg>`;
  return`<div class="raxK">🗺 MAPA DE LOS ECOS</div><div class="raxMw">${g}<div class="rmL"><span><i style="background:#d9a441"></i>Nuestros sistemas</span><span><i style="background:#5adc78"></i>Portanaves</span><span><i style="background:#ffd228"></i>Estaciones y señales</span><span><i style="background:#ff4632"></i>Anomalías</span><span><i class="rmLc">✚</i>Triangulación</span></div><div class="sub">Vista desde arriba de la galaxia. La escala se aprieta hacia fuera para que quepan nuestra burbuja y los ecos más lejanos.</div></div>`}
function raxPie(){return`<div class="raxP">🟢 broma de piloto: nombres que pone un comandante · 🟡 curioso: señales con palabras de la leyenda · 🔴 ANÓMALO: la palabra la pone el propio juego (códice o cuerpo celeste). Las estaciones cuentan como 🟡 porque las puede bautizar quien coloniza el sistema.<br>Ninguna interceptación demuestra nada: son nombres que contienen la palabra. Si un día sale un 🔴, irá a portada.</div>`}
function tablonHTML(F){const T=F||tablonA();if(!T.length)return sinNovedad("tablon");
  const g=i=>((i*37)%7-3)*.6;   // inclinación de cada hoja, siempre la misma
  return`<div class="tabl"><div class="tablK">🗒 TABLÓN DE ANUNCIOS · LOS COMANDANTES DE CDSN EN LA PRENSA</div>${T.map((x,j)=>`<div class="tabH" data-tbl="${x.i}" style="transform:rotate(${g(j)}deg)"><span class="tabC">📌</span>${vzB("anu|"+x.a.t)}${x.a.img?`<img src="${esc(x.a.img)}" alt="${esc(sinMarcas(x.a.t))}" loading="lazy">`:""}<b>${negritas(x.a.t)}</b>${x.a.s?`<i>${negritas(x.a.s)}</i>`:""}<span class="tabN">${x.c.map(n=>`<span class="tabP">${esc(n)}</span>`).join("")}</span></div>`).join("")}</div>`}
// v2.08: al tocar un anuncio del tablón, sale el original: el dibujo a tamaño completo (…-hd.jpg si existe) y el anuncio entero
function tablonAbre(i){const a=ANUN[i];if(!a)return;let v=document.getElementById("tabLB");if(!v){v=document.createElement("div");v.id="tabLB";document.body.appendChild(v)}
  const hd=a.img?a.img.replace(/(\.\w+)$/,"-hd$1"):"";
  v.innerHTML=`<div class="tabLBc"><button class="tabX" aria-label="Cerrar">✕</button>${a.img?`<img src="${esc(hd)}" data-lo="${esc(a.img)}" alt="${esc(sinMarcas(a.t))}">`:""}${anuncioHTML([{...a,img:""}],0)}</div>`;
  const im=v.querySelector("img");if(im)im.onerror=()=>{if(im.src.indexOf(im.dataset.lo)<0)im.src=im.dataset.lo};
  v.hidden=false;document.body.style.overflow="hidden"}
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest("[data-tbl]");if(c&&c.closest(".tabl")){tablonAbre(+c.dataset.tbl);return}
  const v=document.getElementById("tabLB");if(v&&!v.hidden&&(e.target===v||e.target.closest(".tabX"))){v.hidden=true;document.body.style.overflow=""}});
document.addEventListener("keydown",e=>{const v=document.getElementById("tabLB");if(e.key=="Escape"&&v&&!v.hidden){v.hidden=true;document.body.style.overflow=""}});
function anuncioN(j){   // v2.06: varios a la vez, sin repetir · v2.07: los 📌 fijos del almirante van primero (en el recuadro)
  const n=ANUN.length;if(n<=j)return null;const F=[],R=[];ANUN.forEach((a,i)=>(a.fijo?F:R).push(i));
  if(!F.length)return(rot(n,"anuncio")+j)%n;
  const f=F[rot(F.length,"anuncio")],resto=[...F.filter(i=>i!=f),...R];
  return j==0?f:resto.length?resto[(rot(resto.length,"anuncioR")+j-1)%resto.length]:null}
// ---------- v1.70: BITÁCORA (panel como el de servicios de las estaciones) ----------
// bitacora.txt: entradas que empiezan con ---; líneas «clave: valor» (fecha, icono, titulo, sistema, quien, id) y debajo el texto.
// «# descartada: id» = propuesta automática que el almirante no quiere.
function leeBitacora(t){const des=new Set(),E=[];
  for(const l of String(t||"").split("\n")){const m=l.match(/^#\s*descartada:\s*(.+)$/);if(m)des.add(m[1].trim())}
  for(const b of String(t||"").split(/^---\s*$/m).slice(1)){const e={fecha:"",icono:"📖",titulo:"",sistema:"",quien:"",id:"",texto:""},X=[];
    for(const l of b.split("\n")){if(l.trim().startsWith("#"))continue;if(!X.length&&/^\s*\[off\]\s*$/i.test(l)){e.off=true;continue}const m=!X.length&&l.match(/^(fecha|icono|titulo|sistema|quien|id):\s*(.*)$/i);if(m)e[m[1].toLowerCase()]=m[2].trim();else if(l.trim()||X.length)X.push(l)}
    e.texto=X.join("\n").trim();if(e.titulo||e.texto)E.push(e)}
  E.sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));return{des,E}}
const fGal=f=>{const m=String(f||"").match(/^(\d{4})-(\d\d)-(\d\d)/);return m?`${m[3]}.${m[2]}.${+m[1]+1286}`:esc(f||"")};
function bitPanel(e,sig){return`<div class="bz"><div class="bsc"><div class="bpn">
<div class="btop"><div><div class="bca">Conectado a</div><div class="bnm">Bitácora CDSN</div><div class="bsb">${e.sistema?`<span data-s="${esc(e.sistema)}" class="bsys">${esc(e.sistema)}</span> · `:""}Entrada ${fGal(e.fecha)}</div></div><div class="best">Estado de registro<b>APROBADO</b></div>${vzB("bit|"+e.fecha+"|"+e.titulo)}</div>
<div class="bmsg"><div class="bav">${esc(e.icono||"📖")}</div><div><div class="bmt">${negritas(e.titulo||"")}</div><div class="bmx">${negritas(e.texto||"").replace(/\n/g,"<br>")}</div></div></div>
<div class="bpie"><div class="binf">${e.quien?`${e.id?"REGISTRADO":"PROTAGONISTA"} · ${esc(e.quien)}`:"ARCHIVO DEL ALMIRANTAZGO"}</div>${sig?'<button class="bbtn" data-bsig="1">▸ Siguiente</button>':""}</div>
</div><div class="bled"><i></i><i></i><i></i><i></i></div></div></div>`}
function bitCard(){if(!BIT.length||!ON("bitacora"))return"";const e=BIT[(rot(BIT.length,"bitacora")+BIT_OFF)%BIT.length];
  return`<div id="bitC" class="bitW"><div class="bitK">📖 DE LA BITÁCORA <a href="#" data-bver="1">· ver todas (${BIT.length})</a></div>${bitPanel(e,BIT.length>1)}</div>`}
// cada 5 min cambian anuncio, dibujo y bitácora sin redibujar la página (fundido suave)
let SLOT_V=SLOT();
setInterval(()=>{if(SLOT()==SLOT_V)return;SLOT_V=SLOT();BIT_OFF=0;
  const fade=el=>{el.classList.remove("rotF");void el.offsetWidth;el.classList.add("rotF")};
  document.querySelectorAll(".anunc[data-an]").forEach((a,j)=>{if(a.open)return;const m=a.classList.contains("anA")?"a":"b",q=m=="a"?0:(a.closest(".fija.intel")?1:2),k=anuncioN(q);if(k==null)return;a.outerHTML=anuncioHTML(null,k,m)});
  document.querySelectorAll(".anunc[data-an]").forEach(fade);
  const im=document.querySelector(".cart img");if(im){im.src=LLAMADA[rot(LLAMADA.length,"llamada")];fade(im)}
  const b=document.getElementById("bitC");if(b){b.outerHTML=bitCard();const n=document.getElementById("bitC");if(n)fade(n)}},20000);
document.addEventListener("click",e=>{if(e.target.closest("[data-bsig]")){BIT_OFF++;const b=document.getElementById("bitC");if(b){b.outerHTML=bitCard();const n=document.getElementById("bitC");n&&n.classList.add("rotF")}return}
  if(e.target.closest("[data-bver]")){e.preventDefault();CS="bitacora";pintaCro();const c=document.querySelector(".csec");if(c)c.scrollIntoView({behavior:"smooth"})}});
function parteHTML(){if(!PARTE)return"";const H=parteHoy();if(!H)return"";
  const hoy=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"}),pub=H.sel.publicar_t||0;
  const tarde=H.f<hoy&&now()>pub+86400;   // ya deberia haber salido el de hoy
  const nu=H.sel.numero?` · PARTE N.º ${H.sel.numero}${H.sel.edicion?" · "+H.sel.edicion:""}`:"";
  let h=`<div class="fija intel${H.sel.edicion=="FLASH"?" intelF":""}"><div class="intelK"><span>${H.sel.edicion=="FLASH"?"🚨":H.sel.edicion=="ESP"?"📡":"🛰"} ${H.sel.edicion?SITREP_C[H.sel.edicion]||H.sel.edicion:"INFORME DE INTELIGENCIA"} · ${esc(diaTit(pub).toUpperCase())}${H.sel.edicion?"":nu}${tarde?' · <span style="color:#ffd228">EL DE HOY LLEGA CON RETRASO</span>':""}</span>${vzB(vzSit(H.sel))}</div>${sello(H.sel,pub)}`;
  if(H.L.length>1)h+=`<div class="vper" style="margin:6px 0;display:flex;flex-wrap:wrap;gap:4px">${H.L.map(p=>`<button data-pm="${esc(p.modelo)}" class="${p===H.sel?"on":""}">${esc(PARTE_NOM[p.modelo]||p.modelo)}</button>`).join("")}</div><div class="sub" style="margin-bottom:4px">Prueba: el mismo parte escrito por ${H.L.length} modelos, para elegir.</div>`;
  const sinAn=parteRoto(H.sel)||H.sel.perdido;   // v2.06: un recuadro al lado del parte y una faja al final
  const an=sinAn?"":anuncioHTML(null,anuncioN(0),"a"),movil=matchMedia("(max-width:600px)").matches;   // v2.44: en el móvil, detrás del análisis; en pantallas anchas sigue al lado del texto
  h+=(movil?"":an)+parteCuerpo(H.sel,true,movil?an:"")+`<div style="clear:both"></div>`+(sinAn||movil||anuncioN(1)==null?"":anuncioHTML(null,anuncioN(1),"b"));   // en el móvil, sin la segunda faja: quedarían dos anuncios seguidos
  for(const q of H.otros){const r=q.roto||q.perdido?"interceptado":"riesgo "+(q.riesgo||"medio"),ha=new Date((q.t||q.publicar_t)*1000);
    h+=`<details class="sitam"><summary>▸ ${SITREP[q.edicion]||q.edicion} · ${String(ha.getHours()).padStart(2,"0")}:${String(ha.getMinutes()).padStart(2,"0")} · ${esc(r)}</summary>${vzB(vzSit(q))}${parteCuerpo(q)}</details>`}
  const ant=[...new Set(partesVisibles().map(p=>p.fecha))].sort().reverse().filter(f=>f!=H.f).slice(0,14);
  if(ant.length)h+=`<details style="margin-top:8px"><summary class="sub" style="cursor:pointer">Partes anteriores (${ant.length})</summary>${ant.map(f=>{const L=partesVisibles().filter(p=>p.fecha==f),p=L.find(x=>x.modelo==(PARTE||{}).modelo)||L[0];
    return`<div style="margin:6px 0"><span data-pa="${f}" style="cursor:pointer"><b>${esc(f.split("-").reverse().join("/"))}</b> · ${marcaSis(p.titular,p.dudosos)} ${PARTE_ANT==f?"▾":"▸"}</span>${PARTE_ANT==f?`<div style="margin:6px 0 0 8px">${vzB(vzSit(p))}${parteCuerpo(p)}</div>`:""}</div>`}).join("")}</details>`;
  return h+`</div>`}
function parteFranja(){if(!PARTE)return"";const H=parteHoy();if(!H)return"";
  return`<div class="pfr" style="cursor:pointer;border:1px solid #66cbff;border-radius:8px;padding:8px 10px;margin-bottom:10px;background:rgba(102,203,255,.07)">🧠 <b style="color:#66cbff">Parte del día:</b> ${marcaSis(H.sel.titular,[]).replace(/data-s="[^"]*"/g,"")} <span class="sub">· leer en La Crónica ➜</span></div>`}

// ---------- v1.30: sello SIGINT (tira descifrada; color y palabra segun el riesgo; letras con fallos al azar) ----------
function sello(p,t){   // v1.40: cinta baja: sello mini + linea principal + pie pequeno (sin letras con fallos)
  const r=p.roto||p.perdido?"alto":(p.riesgo||"medio"),pal={alto:"CRÍTICO",medio:"VIGILANCIA",bajo:"NOMINAL"}[r]||"VIGILANCIA";
  const d=new Date(t*1000),f=`${String(d.getDate()).padStart(2,"0")}.${String(d.getMonth()+1).padStart(2,"0")}.${d.getFullYear()+1286}`;
  const hh=x=>{const z=new Date(x*1000);return String(z.getHours()).padStart(2,"0")+":"+String(z.getMinutes()).padStart(2,"0")};
  const p0=(p.puntos||[])[0]||{},t0=(p0.titulo||"").split(":")[0];   // v1.45: el foco tiene que ser un sistema
  const foco=((`${p0.titulo||""} ${p0.texto||""} ${p.titular||""}`).match(/\[\[(.+?)\]\]/)||[])[1]||(D&&(D.sistemas||{})[t0]?t0:"")||(Object.keys((D||{}).sistemas||{}).find(n=>(p0.titulo||"").includes(n))||"");
  const gr=D?Object.values(D.sistemas||{}).filter(s=>!s.fuera&&s.inf!=null&&alerta(s)[0]==2).length:0;
  const rec=p.t||t,mod=String(p.modelo||"").toUpperCase();
  const pie=[`PARTE N.º ${p.numero||1}`,`RECIBIDO ${hh(rec)}${mod?` <span class="sigM">${esc(mod)}</span>`:""}`,foco?`⌖ ${esc(foco.toUpperCase())}`:"",`▲ ${gr}`,window.TG?`◷ ${hh(window.TG)}`:"","STOP"].filter(Boolean).join(" · ");
  let k=0;for(const c of String(p.fecha||t))k=(k*31+c.charCodeAt(0))%997;
  return`<div class="sig ${r}"><img class="sigI" src="sello-cdsn.png" alt="" style="transform:rotate(${-5-k%8}deg)"><div class="sigX"><div class="sigL">SIGINT // CDSN // ${pal} // ${f}</div><div class="sigP">${pie}</div></div></div>`}

// ---------- v1.29: La Cronica renovada (numeracion, noticia fija al final, pie, voz) ----------
function edicion(){const ini=(PARTE||{}).inicio;if(!ini)return null;   // AÑO (año galáctico - 3311) y N.º continuo desde el primer parte
  const hoy=new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"});
  return[Number(hoy.slice(0,4))+1286-3311,Math.round((Date.parse(hoy)-Date.parse(ini))/864e5)+1]}
// v1.62: estampado del sello y la firma: distinto en cada comunicado (ángulo, posición, tinta, desgaste), pero siempre igual para el mismo
function estampa(txt){let h=2166136261;for(const c of String(txt))h=Math.imul(h^c.charCodeAt(0),16777619);
  const R=()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return(h>>>0)/4294967296};
  const rot=-18+R()*26,dx=Math.round(-6+R()*12),dy=Math.round(-5+R()*10),op=(.78+R()*.17).toFixed(2),br=(.9+R()*.2).toFixed(2);
  const seed=Math.floor(R()*999),fq=(.55+R()*.35).toFixed(2),ang=Math.floor(R()*360),claro=(.45+R()*.35).toFixed(2);
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><defs><linearGradient id="l" gradientTransform="rotate(${ang} .5 .5)"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="${claro}"/></linearGradient><filter id="f"><feTurbulence type="fractalNoise" baseFrequency="${fq}" numOctaves="2" seed="${seed}"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.6 -.45"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs><rect width="200" height="200" fill="url(#l)" filter="url(#f)"/></svg>`;
  const m=`url('data:image/svg+xml,${encodeURIComponent(svg)}')`;   // comillas simples: va dentro de style="..."
  return{sello:`transform:translate(${dx}px,${dy}px) rotate(${rot.toFixed(1)}deg);opacity:${op};filter:brightness(${br});-webkit-mask-image:${m};mask-image:${m};-webkit-mask-size:100% 100%;mask-size:100% 100%`,
    firma:`transform:rotate(${(-5+R()*4).toFixed(1)}deg);opacity:${(.86+R()*.12).toFixed(2)}`}}
// v2.50: comunicado entero en PDF: hoja limpia (#hojaPdf) y la impresión del navegador («Guardar como PDF»)
const pdfBtn=t=>`<button type="button" class="pdfB" data-pdf="${esc(t)}">📄 Guardar en PDF</button>`;
async function pdfCom(t){const F=FIJA.find(f=>f[0]==t),H=F?null:hemLee().find(x=>x.tit==t);if(!F&&!H)return;
  const tx=F?F[1]:H.txt,I=(F?F[2]:H.I)||[],f=s=>fechaJuego(s).replace(/^[^,]+, /,"");
  const cab=l=>l.length<110&&/\p{Lu}{3}/u.test(l)&&l==l.toUpperCase();   // línea en mayúsculas = título de apartado
  let h=document.getElementById("hojaPdf");if(!h){h=document.createElement("div");h.id="hojaPdf";document.body.append(h)}
  h.innerHTML=`<div class="hpC"><b>LA CRÓNICA DE SION</b><span>Diario del BGS de Caballeros de Sion · ${esc(H?(f(H.desde)==f(H.hasta)?f(H.desde):`del ${f(H.desde)} al ${f(H.hasta)}`):fechaJuego(now()))}</span></div><div class="hpK">COMUNICADO DEL ALMIRANTE · OFICIAL</div><h1>${negritas(t)}</h1>${I.map(i=>`<img class="hpI" src="${esc(i)}" alt="">`).join("")}${tx.split("\n").filter(l=>l.trim()).map(l=>l.trim().includes("\t")?`<table><tr>${l.trim().split(/\t+/).map(c=>`<td>${negritas(c.trim())}</td>`).join("")}</tr></table>`:cab(l.trim())?`<h2>${negritas(l.trim())}</h2>`:`<p>${negritas(l)}</p>`).join("").replace(/<\/table><table>/g,"")}<div class="hpF"><div><img src="firma.png" alt="Ortem Ed Der"><img src="pie-firma.png" alt="Almirante, Caballeros de Sión"></div><img src="sello-tinta.png" alt=""></div><div class="hpP">ortemedder.github.io/cdsn-web</div>`;
  await Promise.race([Promise.all([...h.querySelectorAll("img")].map(m=>m.decode().catch(()=>m.remove()))),new Promise(r=>setTimeout(r,4000))]);
  const tit=document.title,fin=()=>{document.body.classList.remove("imprime");document.title=tit;removeEventListener("afterprint",fin)};
  document.body.classList.add("imprime");document.title="Crónica de Sion - "+sinMarcas(t).replace(/[\\/:*?"<>|]+/g," ").slice(0,80).trim();   // nombre que propone para el archivo
  addEventListener("afterprint",fin);print()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-pdf]");if(b){e.preventDefault();e.stopPropagation();pdfCom(b.dataset.pdf)}});
function fijas(arriba){if(!FIJA.length||!ON("comunicados"))return"";const F=FIJA.filter(f=>!!f[3]==!!arriba).reverse();if(arriba&&!F.length)return"";   // v1.58: el último escrito, arriba; recortado; los demás plegados
  // v1.61: bando clavado (papel usado y rasgado, chincheta y sello del almirante)
  const ROT=[-1.2,.9,-.6,1.3,-1],uno=([t,x,I,,ci],corta,i,pq)=>{const E=estampa(t);return`<div class="bandoW${pq?" pq":""}" style="transform:rotate(${ROT[i%ROT.length]}deg)"><i class="chin"></i><div class="fija bando"><div class="porK">📌 COMUNICADO DEL ALMIRANTE · OFICIAL</div>${vzB("com|"+t)}<div class="porT">${negritas(t)}</div>${fijImg(I)}${ci?cintaHTML():""}${x?`<div class="porE${corta?" fijC":""}">${negritas(x).replace(/\n/g,"<br>")}</div>${corta?'<span class="fijL">▸ leer completo</span>':""}`:""}${pdfBtn(t)}<div class="firmaA" style="${E.firma}"><img src="firma.png" alt="Firma: Ortem Ed Der">${pq?'<div class="firmaC">ALMIRANTE · CDSN</div>':'<img class="pieF" src="pie-firma.png" alt="Almirante — Caballeros de Sión · Veritas est vita">'}</div><img class="selloA" src="sello-tinta.png" alt="Sello del almirante Ortem Ed Der" title="Almirante Ortem Ed Der" style="${E.sello}"></div></div>`};
  const larga=f=>f[1]&&(f[1].length>220||f[1].split("\n").length>2);if(arriba)return F.map((f,i)=>uno(f,larga(f),i,false)).join("");
  let h=F.length?uno(F[0],larga(F[0]),0,false):"";
  h+=`<div class="fijM">${F.length>1?`<details><summary>📌 Más comunicados (${F.length-1})</summary>${F.slice(1).map((f,i)=>uno(f,false,i+1,true)).join("")}</details>`:""}<a href="#" class="fijH">📜 Hemeroteca</a></div>`;
  return h}
document.addEventListener("click",e=>{const d=e.target.closest&&e.target.closest("[data-dp]");if(!d)return;   // v2.00: novedades de la cabecera
  DP_AB=!DP_AB;document.querySelectorAll(".dpP").forEach(p=>p.hidden=!DP_AB);document.querySelectorAll(".dpFl").forEach(f=>f.textContent=DP_AB?"▴":"▾")});
document.addEventListener("click",e=>{const l=e.target.closest(".fijL");if(l){const c=l.previousElementSibling;const ab=c.classList.toggle("abierto");l.textContent=ab?"▴ recoger":"▸ leer completo";return}
  const hm=e.target.closest(".fijH");if(hm){e.preventDefault();const x=document.querySelector(".heme");if(x)x.scrollIntoView({behavior:"smooth",block:"start"})}});
function mandosHTML(){return CARGOS.length&&ON("cargos")?`<div class="mandos"><b>CABALLEROS DE SION</b><dl>${CARGOS.slice(0,4).map(c=>`<dt>${esc(c.g.length>1?c.p:c.u)}</dt><dd>${c.g.map(esc).join(", ")}</dd>`).join("")}</dl></div>`:""}   // v2.79: mancheta
function pieCro(){return mandosHTML()+`<div class="pie"><img src="icon-192.png" alt="">REDACCIÓN: ESCUCHAS DE SION · IMPRESO EN MELVIN CITY · NDABANGLUYA<img src="icon-192.png" alt=""></div>`}
// ---------- v2.71: ESCUCHAR: cada mensaje lleva su 🔊 (vzB) y al final de La Crónica se lee entera (vzTodoHTML) ----------
// Lee la voz del propio móvil u ordenador. La clave del botón («com|título», «not|hora|texto»…) dice qué mensaje es; el texto se busca al tocar.
const vzHay="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const vzB=k=>vzHay&&k?`<button type="button" class="vzB" data-vz="${esc(k)}" aria-label="Escuchar este mensaje" title="Escuchar">🔊</button>`:"";
const vzSit=p=>p.perdido||parteRoto(p)?"":`sit|${p.fecha}|${p.modelo}|${p.edicion||""}|${p.publicar_t||0}`;
// de texto de la web a texto para la voz: sin iconos, marcas ni enlaces, y con las abreviaturas dichas enteras
function vzHabla(t){t=String(t||"").trim();if(/\p{Lu}{4}/u.test(t)&&t==t.toUpperCase())t=t.toLowerCase().replace(/\p{L}/u,m=>m.toUpperCase());
  return t.replace(/\*\*/g,"").replace(/\[\[(.+?)\]\]/g,"$1").replace(/\[([^\]]+)\]\(#[a-z]+\)/g,"$1").replace(/https?:\/\/\S+/g,"enlace en la web")
   .replace(/[\p{Extended_Pictographic}\uFE0F\u200D◆◇▸•★⌖▲▼■●]/gu,"").replace(/\t+/g,", ")
   .replace(/\b[oO0]7\b/g,"saludo").replace(/(\d) al\b/g,"$1 años luz").replace(/\bCDSN\b/g,"Caballeros de Sion").replace(/\bCMD[RT]\b/gi,"comandante").replace(/\bBGS\b/g,"B G S").replace(/\bEDMC\b/g,"E D M C")
   .replace(/(d[ií]a \d\d?)\/(\d)/gi,"$1 de $2").replace(/\b(\d\d?)\/(\d\d?)\b(?!\/)/g,"$1 del $2").replace(/(^|[\s(])[-−](\d)/g,"$1menos $2").replace(/\b(\d)-(\d)\b(?!-)/g,"$1 a $2").replace(/_/g," ").replace(/ · /g,", ").replace(/[«»"“”]/g,"")
   .replace(/\p{Lu}{4,}/gu,m=>m.toLowerCase()).trim()}
// frases cortas: algunos navegadores cortan las largas
function vzTrozos(L){const o=[];for(const l of L)for(let f of vzHabla(l).split(/\n+|(?<=[.!?…:;])(?<!^\d+\.)\s+/)){
  while(f.length>200){let c=f.lastIndexOf(", ",200);if(c<60)c=f.lastIndexOf(" ",200);if(c<1)c=200;o.push(f.slice(0,c+1));f=f.slice(c+1)}
  if(/[\p{L}\p{N}]/u.test(f))o.push(f.trim())}return o}
// de una clave, el título de la barra y lo que se lee
function vzMsj(k){const[q,...r]=k.split("|"),x=r.join("|"),m=(n,L)=>({k,n,T:vzTrozos(L)});
  if(q=="com"){const F=FIJA.find(f=>f[0]==x),H=F?null:hemLee().find(h=>h.tit==x);return F||H?m("Comunicado del almirante",["Comunicado del almirante.",x,...(F?F[1]:H.txt||"").split("\n")]):null}
  if(q=="sit"){const p=partesVisibles().find(p=>vzSit(p)==k);if(!p)return null;
    return m("SITREP",["Informe de inteligencia.",p.titular,p.entradilla,...(p.puntos||[]).flatMap(x=>[x.titulo+".",x.texto]),...((p.hacer||[]).length?["Qué hacer hoy.",...p.hacer.map((x,i)=>`${i+1}. ${x}`)]:[]),...(p.oportunidad?["Oportunidad.",p.oportunidad]:[]),p.raxxla||"","Fin del informe."])}
  if(q=="not"){const n=NFILA.find(n=>n[0]+"|"+n[1]==x);return n?m("Noticia de las "+hora(n[0]),[n[1],...String(n[5]||"").split("\n")]):null}
  if(q=="hoy"){const N=vzHoy();return N.length?m("Noticias de hoy",["Noticias de hoy.",...vzJunta(N)]):null}
  if(q=="son"){const p=SONDA.find(p=>p.n==x),pi=(t,L)=>(L||[]).length?[t,...L]:[];return p?m("Transmisión "+sdNum(p)+" de la sonda",[`Transmisión ${+p.n} de la sonda.`,p.senal,...pi("Puertas entreabiertas.",p.abiertas),...pi("Puertas selladas.",p.cerradas),p.frase||"","Fin de la transmisión."]):null}
  if(q=="lan")return m("Lanzamiento de la sonda",["Lanzamiento de la sonda. Rumbo: Raxxla.",...SD_LANZA]);
  if(q=="bit"){const e=BIT.find(e=>e.fecha+"|"+e.titulo==x);return e?m("Bitácora",["De la bitácora.",e.titulo,...String(e.texto||"").split("\n"),e.quien?`${e.id?"Registrado":"Protagonista"}: ${e.quien}.`:""]):null}
  if(q=="anu"){const a=ANUN.find(a=>a.t==x);return a?m("Anuncio",["Anuncio.",a.t,a.s||"",...a.c,a.p||""]):null}
  if(q=="pad"){const e=(PADRINO[r[0]]||[]).find(e=>e.t==r.slice(1).join("|"));return e?m("Cuaderno del Padrino",[e.t,...String(e.x||"").split("\n")]):null}
  if(q=="fla"){const F=flashes();return F.length?m("FLASH",["Atención.",...F.map(([s,a])=>`${s.sys}: ${a[1]}. ${a[2]}.`)]):null}
  return null}
const vzHoy=()=>{const d=t=>new Date(t).toLocaleDateString("sv-SE",{timeZone:"Europe/Madrid"}),h=d(Date.now());return CS?[]:NFILA.filter(n=>d(n[0]*1000)==h)};
// noticias iguales, juntas: «Expansión pendiente en Ariminimi, Kalenile y Burr»
function vzJunta(N){const G=new Map();for(const n of N){const m=sinMarcas(n[1]).match(/^(.+?): (.+ (?:pendiente|activo))$/),k=m?m[2]:n[0]+"|"+n[1];if(!G.has(k))G.set(k,{t:n[1],s:[]});if(m)G.get(k).s.push(m[1])}
  return[...G].map(([k,g])=>g.s.length>1?`${k} en ${g.s.slice(0,-1).join(", ")} y ${g.s.at(-1)}.`:g.t)}
// apartados de «escuchar La Crónica entera», en el orden de la página; la sonda, solo si ya se ha descifrado
const VZ_SEC=[["com","Comunicado del almirante"],["fla","Avisos FLASH"],["sit","SITREP"],["son","Transmisión de la sonda"],["bit","Bitácora"],["not","Noticias de hoy"],["anu","Anuncio"]];
let VZ_NO=new Set(),VZ_AB=false;try{VZ_NO=new Set(JSON.parse(localStorage.getItem("cdsn_voz_no")||"[]"))}catch(e){}
function vzClaves(){const v=document.getElementById("vCro"),H=PARTE&&parteHoy(),F=ON("comunicados")&&FIJA.length?FIJA.filter(f=>f[3]).at(-1)||FIJA.at(-1):null,u=sondaVer()&&SONDA[0],q=p=>v.querySelector(`.vzB[data-vz^="${p}|"]`)?.dataset.vz;
  return{com:F&&"com|"+F[0],fla:"fla",sit:H&&vzSit(H.sel),son:u&&SD_AB.has(u.n)&&"son|"+u.n,bit:q("bit"),not:"hoy",anu:q("anu")}}
function vzLista(){const C=vzClaves();return VZ_SEC.map(([s,n])=>({s,n,m:C[s]?vzMsj(C[s]):null})).filter(x=>x.m&&x.m.T.length)}
const vzMin=m=>{const s=m.reduce((a,x)=>a+x.T.join(" ").length,0)/14;return s<50?"menos de 1 min":Math.round(s/60)+" min"};
function vzTodoHTML(){return vzHay?`<div class="vzT"><button type="button" data-vztodo>🔊 Escuchar La Crónica entera</button><p></p><details${VZ_AB?" open":""}><summary>Elegir qué se lee</summary><div class="vzE"></div></details></div>`:""}
function vzTodoPinta(){const c=document.querySelector(".vzT");if(!c)return;const L=vzLista(),S=L.filter(x=>!VZ_NO.has(x.s));
  c.querySelector("p").textContent=S.length?`${S.length} apartado${S.length==1?"":"s"} · ${vzMin(S.map(x=>x.m))} aprox. Lo lee la voz de tu móvil u ordenador.`:"Marca al menos un apartado.";
  c.querySelector(".vzE").innerHTML=L.map(x=>`<label><input type="checkbox" data-vze="${x.s}"${VZ_NO.has(x.s)?"":" checked"}><span>${esc(x.n)}</span><small>${vzMin([x.m])}</small></label>`).join("")}
// reproductor: se dice frase a frase y se recuerda por dónde va; la pausa del navegador falla en Android
let VZ_L=[],vzI=0,vzJ=0,vzVel=1,vzTok=0,vzVa=false,vzMal=false,vzRel=0,vzU=null,vzLuz=null;
function vzCalla(){vzTok++;clearTimeout(vzRel);vzVa=false;if(vzHay)speechSynthesis.cancel();if(vzLuz){vzLuz.release().catch(()=>{});vzLuz=null}}
function vzCierra(){vzCalla();VZ_L=[];vzMal=false;vzPinta()}
// mientras lee, la pantalla no se apaga sola: al bloquearse el móvil, la voz se puede cortar
async function vzDespierta(){if(vzLuz||!navigator.wakeLock)return;try{const l=await navigator.wakeLock.request("screen");if(!vzVa||vzLuz)return l.release();vzLuz=l;l.addEventListener("release",()=>{if(vzLuz==l)vzLuz=null})}catch(e){}}
function vzMarca(ir){const m=VZ_L[vzI];let P=null;document.querySelectorAll(".vzOn").forEach(e=>e.classList.remove("vzOn"));
  if(m){const b=[...document.querySelectorAll(".vzB")].find(b=>b.dataset.vz==m.k&&b.getClientRects().length);P=b?b.closest(".cron,.fija,.bz,.anunc,.tabH,.sdX,.sdLz,.hemeI,.flash,.padE article")||b:m.k=="hoy"?document.querySelector("#vCro .crol"):null}
  if(P){P.classList.add("vzOn");if(ir)P.scrollIntoView({block:"start",behavior:sdQuieto()?"auto":"smooth"})}
  if(!ir)vzTodoPinta()}
function vzPinta(){let o=document.getElementById("vzBar");const m=VZ_L[vzI];document.body.classList.toggle("vzAb",!!m);
  if(!o){if(!m)return;o=document.createElement("div");o.id="vzBar";o.setAttribute("role","region");o.setAttribute("aria-label","Lector en voz alta");
    o.innerHTML=`<div class="vzQ"><b></b><span></span></div><div class="vzF"></div><div class="vzP"><i></i></div><div class="vzC"><button type="button" data-vzo="an" aria-label="Anterior">⏮</button><button type="button" data-vzo="pl" class="vzS"></button><button type="button" data-vzo="si" aria-label="Siguiente">⏭</button><button type="button" data-vzo="ve" aria-label="Velocidad"></button><button type="button" data-vzo="ce" aria-label="Cerrar">✕</button></div>`;document.body.append(o)}
  o.hidden=!m;if(!m)return vzMarca();
  o.querySelector(".vzQ b").textContent=m.n;o.querySelector(".vzQ span").textContent=VZ_L.length>1?`${vzI+1} de ${VZ_L.length}`:"";
  o.querySelector(".vzF").textContent=vzMal?"No suena la voz. Abre la web en Chrome o mira si tu móvil tiene instalada una voz en español.":m.T[vzJ]||"";
  o.querySelector(".vzP i").style.width=100*vzJ/m.T.length+"%";o.querySelector(".vzS").textContent=vzVa?"Pausa":"Seguir";o.querySelector("[data-vzo=ve]").textContent=String(vzVel).replace(".",",")+"×"}
function vzFalla(){vzCalla();vzMal=true;vzPinta()}
function vzDice(){let m=VZ_L[vzI];if(!m)return vzCierra();
  if(vzJ>=m.T.length){vzI++;vzJ=0;if(!(m=VZ_L[vzI]))return vzCierra();vzMarca(true)}
  const yo=++vzTok,S=speechSynthesis,V=S.getVoices(),u=vzU=new SpeechSynthesisUtterance(m.T[vzJ]),v=V.find(v=>/^es[-_]ES/i.test(v.lang))||V.find(v=>/^es/i.test(v.lang));
  u.lang="es-ES";if(v)u.voice=v;u.rate=vzVel;u.onstart=()=>{if(yo==vzTok)clearTimeout(vzRel)};u.onend=()=>{if(yo==vzTok){vzJ++;vzDice()}};u.onerror=()=>{if(yo==vzTok)vzFalla()};
  vzVa=true;vzMal=false;vzPinta();S.speak(u);clearTimeout(vzRel);vzRel=setTimeout(()=>{if(yo==vzTok)vzFalla()},8000);vzDespierta()}
function vzToca(L){L=L.filter(m=>m&&m.T.length);if(!L.length)return;vzCalla();VZ_L=L;vzI=vzJ=0;vzMarca(L.length>1);vzDice()}
function vzSalta(d){const s=vzVa;vzCalla();if(d<0&&vzJ>2)vzJ=0;else{vzI=Math.max(0,vzI+d);vzJ=0}if(!VZ_L[vzI])return vzCierra();vzMarca(true);s?vzDice():vzPinta()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-vz],[data-vztodo],[data-vzo]");if(!b)return;e.preventDefault();e.stopPropagation();const d=b.dataset;
  if(d.vz){const m=VZ_L[vzI];if(m&&m.k==d.vz&&VZ_L.length==1){if(vzVa){vzCalla();vzPinta()}else vzDice();return}return vzToca([vzMsj(d.vz)])}   // tocar otra vez el mismo: pausa o sigue
  if(!d.vzo)return vzToca(vzLista().filter(x=>!VZ_NO.has(x.s)).map(x=>x.m));
  if(d.vzo=="pl"){if(vzVa){vzCalla();vzPinta()}else vzDice()}else if(d.vzo=="an")vzSalta(-1);else if(d.vzo=="si")vzSalta(1);else if(d.vzo=="ce")vzCierra();
  else{vzVel=vzVel==1?1.25:vzVel==1.25?1.5:1;if(vzVa){vzCalla();vzDice()}else vzPinta()}},true);
document.addEventListener("change",e=>{const k=e.target.dataset&&e.target.dataset.vze;if(!k)return;e.target.checked?VZ_NO.delete(k):VZ_NO.add(k);try{localStorage.setItem("cdsn_voz_no",JSON.stringify([...VZ_NO]))}catch(x){}
  vzTodoPinta();document.querySelector(`[data-vze="${k}"]`)?.focus()});
document.addEventListener("toggle",e=>{if(e.target.parentNode&&e.target.parentNode.classList&&e.target.parentNode.classList.contains("vzT")){VZ_AB=e.target.open;if(VZ_AB)vzTodoPinta()}},true);
addEventListener("pagehide",()=>{if(vzVa){vzCalla();vzPinta()}});
if(vzHay)speechSynthesis.getVoices();   // algunos navegadores cargan las voces a la segunda

// ---------- v1.56: ACCESO: ALMIRANTAZGO (alm.js se carga solo al abrir …/#almirantazgo) ----------
function almRuta(){if(location.hash=="#almirantazgo"){if(window.ALM)ALM.abre();else if(!document.getElementById("almJs")){const s=document.createElement("script");s.id="almJs";s.src="alm.js?v="+VERSION;document.body.appendChild(s)}}else if(window.ALM)ALM.cierra()}
addEventListener("hashchange",almRuta);almRuta();

// ---------- v1.67: aviso de NUEVA VERSIÓN (satélite emitiendo). Mira cada 10 min y al volver a la app ----------
let NVV="";
async function miraVersion(){if(document.hidden||NVV||!ON("nueva_version"))return;
  try{const t=await(await fetch("app.js",{cache:"no-cache"})).text();const m=t.match(/const VERSION="(v[\d.]+)"/);
    if(m&&m[1]!=VERSION){NVV=m[1];const b=document.createElement("button");b.id="nuevaV";b.innerHTML=`<span class="sat">🛰<i></i><i></i><i></i></span><span><b>Nueva versión ${esc(NVV)}</b><br><small>toca para actualizar</small></span>`;
      b.onclick=async()=>{b.disabled=true;b.querySelector("small").textContent="actualizando…";
        try{await Promise.all(["./","index.html","app.js","alm.js","sw.js"].map(u=>fetch(u,{cache:"reload"}).catch(()=>{})));   // v1.73: renueva también la caché del navegador
          const r=await navigator.serviceWorker?.getRegistration();if(r)await r.update();const K=await caches.keys();await Promise.all(K.map(k=>caches.delete(k)))}catch(x){}
        location.reload()};document.body.appendChild(b)}}catch(x){}}
setTimeout(miraVersion,6000);setInterval(miraVersion,10*60*1000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)miraVersion()});

// ---------- v2.70: 🎄 AMBIENTE NAVIDEÑO («navidad» en ajustes.json: 0 apagado, 1 luces, 2 guirnalda, 3 nevada) ----------
// Todo son SVG y CSS, sin imágenes. Solo se ve del 1 de diciembre al 6 de enero, aunque el ajuste siga puesto.
const navToca=(d=new Date())=>d.getMonth()==11||(d.getMonth()==0&&d.getDate()<=6);
const navNivel=()=>navToca()&&[1,2,3].includes(AJ.navidad)?AJ.navidad:0;   // estricto: si falta en ajustes.json, apagado
const NAVC=["#ff3b30","#ffc23c","#37d67a","#4aa8ff"];
const navAz=s=>()=>((s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296));   // azar repetible
const navDefs=`<defs>${NAVC.map((c,i)=>`<radialGradient id="nvG${i}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".35" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}
<linearGradient id="nvR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0402f"/><stop offset=".5" stop-color="#c81a1a"/><stop offset="1" stop-color="#7d0a10"/></linearGradient>
<linearGradient id="nvH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9cf74"/><stop offset="1" stop-color="#4b7a35"/></linearGradient>
<radialGradient id="nvB" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eef0dc"/><stop offset="1" stop-color="#a9ad8c"/></radialGradient>
<radialGradient id="nvO" cx=".35" cy=".3"><stop offset="0" stop-color="#fff1b8"/><stop offset=".45" stop-color="#e9a52a"/><stop offset="1" stop-color="#7a4a08"/></radialGradient>
<radialGradient id="nvJ" cx=".35" cy=".3"><stop offset="0" stop-color="#ffb3a6"/><stop offset=".4" stop-color="#d42020"/><stop offset="1" stop-color="#6a0610"/></radialGradient></defs>`;
// lazo de cinta roja centrado en el nudo
const navLazo=(x,y,e)=>`<g transform="translate(${x},${y}) scale(${e})"><path d="M-3 3C-10 16-20 26-22 42l8-4 5 7C-8 30-1 18 2 5Z" fill="url(#nvR)"/><path d="M3 3C10 16 18 24 21 39l-8-3-4 7C8 29 2 18-2 5Z" fill="url(#nvR)"/>
<path d="M0 0C-10-17-31-20-34-9-37 4-18 12 0 2Z" fill="url(#nvR)"/><path d="M0 0C10-17 31-20 34-9 37 4 18 12 0 2Z" fill="url(#nvR)"/><path d="M-5-1C-14-9-26-11-28-6-29 1-16 4-5 1ZM5-1C14-9 26-11 28-6 29 1 16 4 5 1Z" fill="#6d0810"/><path d="M-31-11C-24-18-12-12-5-4M31-11C24-18 12-12 5-4" fill="none" stroke="#ff9a86" stroke-width="1.3" opacity=".8"/><rect x="-6" y="-6" width="12" height="12" rx="4" fill="#dd2a22" stroke="#7d0a10"/></g>`;
// ramillete de muérdago colgado de una cinta; (x,y) es de donde cuelga, l el largo de la cinta
const navMuer=(x,y,l,e)=>{const h=(a,k)=>`<path transform="rotate(${a}) scale(${k})" d="M0 0C-7 9-8 24-3 33 0 37 4 36 6 31 9 21 6 8 0 0Z" fill="url(#nvH)" stroke="#36592a" stroke-width=".8"/><path transform="rotate(${a}) scale(${k})" d="M0 2C1 12 1 22 1 30" stroke="#d3e8a4" stroke-width=".8" fill="none" opacity=".7"/>`;
 return `<g class="mu"><path d="M${x} ${y}V${y+l+4}" stroke="#c81a1a" stroke-width="${2.6*e}"/><g transform="translate(${x},${y+l}) scale(${e})"><path d="M0 0C-3 8-10 13-13 19M0 0C3 8 10 13 13 19M0 0V22" stroke="#6b8a45" stroke-width="2.4" fill="none"/>
 ${h(62,.8)}${h(-62,.8)}<g transform="translate(-12,16)">${h(48,.86)}${h(8,.9)}</g><g transform="translate(12,16)">${h(-48,.86)}${h(-8,.9)}</g><g transform="translate(0,14)">${h(22,.95)}${h(-22,.95)}</g>
 ${[[-13,19,4.6],[-6,23,4.8],[13,19,4.6],[6,22,4.4],[0,28,5],[-1,17,4.2]].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="url(#nvB)"/><circle cx="${b[0]}" cy="${b[1]+b[2]*.55}" r=".7" fill="#6b6a4a"/>`).join("")}</g>${navLazo(x,y+l,.42*e)}</g>`};
// curva colgante: w ancho, n ondas, y0 alto, c caída
const navY=(x,w,n,y0,c)=>{const t=(x/w*n)%1;return y0+c*4*t*(1-t)};
const navLuces=(w,n,y0,c,sep,e)=>{let p=`M0 ${y0}`,s="";for(let x=4;x<=w;x+=4)p+=`L${x} ${navY(x,w,n,y0,c).toFixed(1)}`;let i=0;
 for(let x=sep/2;x<w;x+=sep,i++){const y=navY(x,w,n,y0,c),k=i%4,a=((i*37)%26)-13;s+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a}) scale(${e})"><rect x="-2.3" y="-1" width="4.6" height="5" rx="1" fill="#1d3a24"/><path d="M-3.2 4C-5 9-2.4 14 0 15.5 2.4 14 5 9 3.2 4Z" fill="${NAVC[k]}" opacity=".32"/><g class="lz l${k}"><circle cy="9" r="21" fill="url(#nvG${k})"/><path d="M-3.2 4C-5 9-2.4 14 0 15.5 2.4 14 5 9 3.2 4Z" fill="${NAVC[k]}"/><ellipse cx="-1" cy="8" rx="1.1" ry="2.6" fill="#fff" opacity=".85"/></g></g>`}
 return `<path d="${p}" fill="none" stroke="#20402a" stroke-width="${2*e}"/>`+s};
// guirnalda de pino con cinta enrollada, bolas y bayas
const navGuir=(w,n,y0,c,g)=>{const r=navAz(7),P=["#12351d","#1d5a2e","#2c7a3e","#4c9a52"].map(k=>[k,""]);
 for(let x=-4;x<w+4;x+=1.5)for(let k=0;k<4;k++){const y=navY(Math.max(0,Math.min(w-.01,x)),w,n,y0,c),a=(r()-.5)*2.5+(r()<.5?Math.PI:0),l=g*(k==3?.55:.75+r()*.45),j=(r()-.5)*g*.5;P[k][1]+=`M${x.toFixed(1)} ${(y+j).toFixed(1)}l${(Math.cos(a)*l*.8).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}`}
 let s=P.map(([k,d])=>`<path d="${d}" stroke="${k}" stroke-width="1.3" stroke-linecap="round" fill="none"/>`).join("");
 const q=g*4.2;for(let x=q*.6;x<w-q*.3;x+=q){const y=navY(x,w,n,y0,c),y2=navY(Math.min(w-.01,x+g),w,n,y0,c);s+=`<path d="M${x-g*.5} ${y-g*.8}C${x+g*.1} ${y-g*.7} ${x+g*.5} ${y2+g*.3} ${x+g*.9} ${y2+g*.95}L${x+g*1.45} ${y2+g*.75}C${x+g} ${y2} ${x+g*.6} ${y-g*.7} ${x+g*.1} ${y-g*.98}Z" fill="url(#nvR)"/>`}
 let i=0;for(let x=q*1.35;x<w-q*.5;x+=q*2,i++){const y=navY(x,w,n,y0,c);s+=`<circle cx="${x}" cy="${y+g*.75}" r="${g*.48}" fill="url(#${i%2?"nvO":"nvJ"})"/><rect x="${x-1.6}" y="${y+g*.15}" width="3.2" height="3" fill="#d9b25a"/>`}
 return s};
const navNieve=(w,h,s)=>{const r=navAz(s);let p=`M0 ${h}V${h*.5}`,x=0;while(x<w){const d=Math.min(w-x,16+r()*34),y=h*(.35+r()*.35);p+=`Q${x+d/2} ${h*(-.15+r()*.4)} ${x+d} ${y}`;x+=d}p+=`V${h*.75}`;while(x>0){const d=Math.min(x,14+r()*26);p+=`q${-d/2} ${h*(r()*.9)} ${-d} 0`;x-=d}return `<path d="${p}Z" fill="#f4f8ff"/><path d="M2 ${h*.72}H${w-2}" stroke="#b9cbe6" stroke-width="1.5" opacity=".6"/>`};
const navSvg=(el,css,w,h,s)=>{if(getComputedStyle(el).position=="static")el.style.position="relative";
  el.insertAdjacentHTML("beforeend",`<svg class="nvd" aria-hidden="true" style="${css}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`)};
// tira de luces (1) o guirnalda con luces (2 y 3) de ancho W; muer = también el muérdago, en el ordenador
function navTira(W,nv,mo,muer){
  const on=mo?3:5,g=mo?8:12,y0=nv==1?3:g*.8,c=nv==1?(mo?10:15):(mo?11:17);
  let s=nv>1?navGuir(W,on,y0,c,g):"";s+=navLuces(W,on,nv==1?y0:y0+g*.35,c,mo?20:27,mo?.72:.95);
  if(nv==1)s+=navLazo(mo?12:22,6,mo?.42:.6)+navLazo(W-(mo?12:22),6,mo?.42:.6);
  else for(let i=0;i<=on;i++)s+=navLazo(Math.max(mo?14:24,Math.min(W-(mo?14:24),W*i/on)),y0+2,mo?.42:.68);
  if(muer&&!mo)for(const x of[W*.153,W*.847])s+=navMuer(x,navY(x,W,on,y0,c),nv==1?24:18,1.05);
  return s}
function navPon(){
  const nv=navNivel(),B=document.body;
  document.querySelectorAll(".nvd,.navN").forEach(e=>e.remove());B.classList.toggle("navOn",nv>0);if(!nv)return;
  const mo=innerWidth<680;B.style.setProperty("--navA",(nv==1?(mo?32:34):(mo?40:48))+"px");B.style.setProperty("--navH",(mo?32:46)+"px");
  B.insertAdjacentHTML("beforeend",`<svg class="nvd" aria-hidden="true" style="left:0;top:0" width="0" height="0">${navDefs}</svg>`);
  const hd=document.querySelector("header");if(hd.clientWidth)navSvg(hd,"left:0;top:100%;z-index:2",hd.clientWidth,60,navTira(hd.clientWidth,nv,mo));   // las demás hojas
  const cab=document.querySelector("#vCro .cab"),W=cab?cab.clientWidth:0;
  if(W){
    navSvg(cab,"left:0;top:0;z-index:2",W,150,navTira(W,nv,mo,true));
    if(mo)cab.querySelectorAll(".cabE").forEach(k=>navSvg(k,"left:0;top:100%;z-index:2",k.clientWidth,50,navMuer(k.clientWidth/2,-3,7,.72)));   // en el móvil, colgado de cada escudo
    if(nv>1)document.querySelectorAll("#vCro .bandoW").forEach(b=>{const t=mo?46:128;   // cinta de regalo en los comunicados
      navSvg(b,"right:0;top:"+(mo?2:4)+"px;z-index:3",t,t,`<path d="M${t*.2} 0H${t*.42}L${t} ${t*.58}V${t*.8}Z" fill="#c81a1a"/><path d="M${t*.235} 0H${t*.26}L${t} ${t*.74}V${t*.765}ZM${t*.36} 0H${t*.385}L${t} ${t*.615}V${t*.64}Z" fill="#f0c060"/>${navLazo(t*.655,t*.345,mo?.36:.95)}`)});
    const hud=cab.querySelector(".hud");if(nv>2&&hud)navSvg(hud,"left:-2px;top:-11px",hud.offsetWidth+2,12,navNieve(hud.offsetWidth+2,12,5));
  }
  if(nv>2){const r=navAz(11);let f="";
    for(let i=0,N=mo?40:95;i<N;i++){const d=(2.5+r()*(mo?3.5:4.5)).toFixed(1);f+=`<i style="left:${(r()*100).toFixed(1)}%;width:${d}px;height:${d}px;opacity:${(.35+r()*.5).toFixed(2)};--v:${((r()-.5)*70).toFixed(0)}px;animation-duration:${[12,15,18][i%3]}s;animation-delay:-${(r()*18).toFixed(1)}s"></i>`}
    B.insertAdjacentHTML("beforeend",`<div class="navN" aria-hidden="true">${f}</div>`)}
}
// se vuelve a poner cuando se repinta La Crónica, cambia el ancho (girar el móvil) o se cambia de hoja
{let q=0;const pide=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;if(navNivel()||document.body.classList.contains("navOn"))navPon()})},an=new Map();
 new MutationObserver(pide).observe(document.getElementById("vCro"),{childList:true});
 const R=new ResizeObserver(E=>{for(const e of E){const w=Math.round(e.contentRect.width);if(an.get(e.target)!==w){an.set(e.target,w);pide()}}});
 R.observe(document.querySelector("header"));R.observe(document.getElementById("vCro"))}
