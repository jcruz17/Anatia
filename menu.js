// Menú de la Sony a7 V (ILCE-7M5) con los nombres en español y el orden de la guía de ayuda oficial de Sony, consultada en diciembre de 2026.
// Pestaña: [nombre, icono, color, grupos]. Grupo: [nombre, para qué sirve, ítems]. Un ítem que empieza con * solo aparece en modo video.
const MENU=[
['Mi Menú','<path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.8-5.3-2.8-5.3 2.8 1.1-5.8-4.3-4.1 5.9-.8z"/>','#56595f',[['Ajuste Mi Menú','Tu propia lista con lo que más usás, hasta 42 ítems.',['Añadir elemento','Ordenar elemento','Borrar un elemento','Borrar una página','Borrar todo','Mostrar de Mi Menú']]]],
['Principal','<path d="M3 11.5L12 4l9 7.5h-2.5V20h-13v-8.5z" fill="currentColor"/>','#6f7a75',[['Ajustes de toma','Un resumen de cómo está la cámara ahora. Tocá un valor para cambiarlo. Es el camino más corto. En la cámara se ve como una grilla de valores, no como una lista.',['Modo de toma actual','Velocidad y apertura','Compensación de exposición','ISO actual','Modo manejo actual','Balance blanco actual','Modo de enfoque actual','Área de enfoque actual']]]],
['Toma','<path d="M3.5 8h4L9 5.5h6L16.5 8h4v11h-17z"/><circle cx="12" cy="13.2" r="3.4"/>','#d8405f',[
['Calid. img/grab.','Cómo se guarda cada foto: formato, calidad y forma.',['Conm JPEG/HEIF','Ajustes calidad img','Relación aspecto','*Formato archivo','*Ajustes de vídeo','*Aj. cám. len+ráp','*Ajust. time-lapse','*Prior áng visión 4K','*Ajuste de toma Log','*Ajustes proxy','Toma','RR exposic. larga','RR ISO Alta','Imágenes fij. HLG','Rango color','Compens. objetiv.']],
['Soporte','La palabra que usa Sony para la tarjeta de memoria.',['Formatear','Ajust soport grab','Recuper. BD imág']],
['Archivo','Nombres de archivo, carpetas y datos de autor.',['Aj. archiv./carpet.','Selec. carpeta grab.','Carpeta nueva','Información IPTC','Inform. de copyright','Inscrib. núm. serie','*Ajustes archivo']],
['Modo de toma','Guardar una configuración completa y recuperarla.',['*T. ctrl Exposición','Recup. ajust. cám.','Mem. ajustes cám','Modo de toma','Sel. el soporte','Reg ajuste toma pers']],
['Modo de manejo','Una foto, una ráfaga o el temporizador.',['Modo manejo','Límite modo manejo','Veloc. capt. cont.','Aj aum vel capt cont','Ajustes precaptura','Ajustes de Variación','Func. capt. interv.']],
['Toma RAW comp','Une varios RAW en la computadora.',['Ajustes toma con RR','Aj. toma para HDR']],
['Obturad./silenc.','Cómo dispara la cámara y si hace ruido.',['Aj. modo silenc.','Tipo de obturador','e-Prim. cortin. obtur.','Visual. inicio capt.','Liber. sin objetivo','Liberar sin tarj. mem.','Ajust. sin parpadeo']],
['Grabac. sonido','Solo para video.',['*Grabación de sonido','*Nivel grabac. audio','*Tiempo Salid. Audio','*Aj. reduc. ruido aud.','*Ajust. son. zapata']],
['TC/UB','Código de tiempo. Solo para video.',['*Time Code Preset','*User Bit Preset','*Time Code Format','*Time Code Run','*Time Code Make','*User Bit Time Rec']],
['Estabiliz. de img','Compensa el temblor de tu mano. No congela a quien se mueve.',['SteadyShot','Adaptac. SteadyS.','Distanc. focal','*Estabiliz. encuadre']],
['Zoom','Zoom digital y zoom con motor.',['Zoom','Rango del Zoom','Tecla pers. vel. z.','Vel. zoom remota']],
['Visualizac. toma','Ayudas que ves en pantalla. No salen en la foto.',['Vis. lín. cuadrícul.','Tipo lín. cuadríc.','Ajust. vis. en directo','*Vis. resalt dur GR.']],
['Visual. marcador','Marcas en pantalla para recortar después con otra forma.',['Marcador aspecto','Tipo marc. aspecto','Nivel marc. aspecto','*Visual. marcador','*Marcador central','*Zona seguridad','*Guía de encuadre']],
['Opción de toma','Extras.',['*Autodisparador','*Ajust. encuadre auto','*Crea auto img fija','*desp cr. img fija','Selección/nota capt.']]]],
['Exposición/color','<path d="M4 4h16v16H4z"/><path d="M20 4v16H4z" fill="currentColor" stroke="none"/><path d="M6.5 9h5M9 6.5v5"/><path d="M13.5 16h4.5" stroke="#7b3fa8"/>','#7b3fa8',[
['Exposición','Quién controla el ISO y hasta dónde.',['Aj. temporiz. BULB','*Auto obtur. lento','ISO','Límite rango ISO','ISO AUTO VO mín.','*Aj. c. aut./manual']],
['Compens. expos.','Pedir una foto más clara o más oscura.',['Compensar exp.','Paso exposición','Ajuste están. exp.']],
['Medición','En qué parte de la escena mide la luz.',['Modo medición','Cara en multimed.','Punto med. punt.','AEL con obturad.']],
['Flash','Solo si tenés un flash externo.',['Modo flash','Compensac. flash','Ajust.comp.exp.','Flash inalámbrico','Reducción ojos rojos','Ajustes flash externo','Reg. ajust toma flash']],
['Balance blancos','Que el blanco se vea blanco.',['Balance blanco','Ajuste prior AWB','Bloq.AWB dispar.','*WB sin vibracion.','Tam cuad cap WB']],
['Color/tono','El estilo de color de tus JPEG.',['Opt. gama diná.','Aspecto creativo','Perfil de imagen','*Seleccionar LUT','*Gestionar LUT usuar.','Efecto piel suave']],
['Visualizac. cebra','Rayas que avisan qué zonas están muy claras.',['Visualizac. cebra','Nivel de cebra']]]],
['Enfoque','<text x="1" y="11">AF</text><text x="9" y="20">MF</text>','#5b45c4',[
['AF/MF','Cuándo enfoca la cámara.',['Modo de enfoque','Ajuste prior en AF-S','Ajuste prior en AF-C','Nivel AF para cruce','Seg AF cambio veloc','Iluminador AF','Manejo abertura AF','Enfoq/zoom predet','AF c/obturador','Enf. m. d. tpo compl.','*Vel. transición AF','*S. camb motiv. AF','*Ayuda de AF']],
['Área de enfoque','En qué parte de la pantalla busca.',['Área de enfoque','Lím. área enfoque','Conm.áreaAF V/H','Col. cuadro enfoq.','Registro área AF','Borr. área AF reg','Desact. Aut. Área AF','Vis. área dur seguim.','Visual. área AF-C','Área detección fase','Circ. punto enfoq.','Cant mov cdro AF']],
['Reconoc. motivo','Motivo es a quién o qué le sacás la foto. La cámara puede reconocerlo.',['Rec. motivo en AF','Dest. reconocim.','Aj. conm. dest rec','Selecc. ojo d./izq.','Vis. cuadro rec. m.','Registro rostros','Priorid. rostro reg.']],
['Asistencia enfoq.','Ayudas para enfocar a mano.',['*Mapa de enfoque','Amplif. autom. MF','Amplific. enfoque','Tiemp. aum. enf.','Aum. inic. enfoq.','AF en ampl. enfoq']],
['Visualiz. resalte','Pinta los bordes nítidos cuando enfocás a mano.',['Visualizac. resalte','Nivel de resalte','Color de resalte']]]],
['Reproducc.','<path d="M3.5 5h17v14h-17z"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>','#1f63c9',[
['Objet. de reprod.','Qué fotos ves y en qué orden.',['Aj. repr. var. tarjetas','Aj. visualiz. var. sop.','Cond. filtro reprod.','Orden de imágenes']],
['Aumento','Ampliar para revisar el foco.',['Aumentar','Aum. aumento inic','Aum. posic. inicial']],
['Selección/nota','Marcar tus mejores fotos.',['Proteger','Valoración','Ajust. val.(tecl. pers)','Marca de clip']],
['Borrar','Borrar fotos de la tarjeta.',['Borrar','Borrar puls. 2 vec.','Confirm.Borrar','Borrar ranura 1/2','Posic inic al ejecutar']],
['Editar','Cambios simples sin computadora.',['Recortar','Rotar','Copiar','Toma fotográfica','Crear imagen fija','desp cr. img fija','C. JPEG/HEIF']],
['Visualización','Pasar fotos solas.',['Repr. cont. interv.','Veloc. repr. interv','Diapositivas']],
['Opción reprod.','Cómo se muestran las fotos.',['Índice imágenes','Mostrar como grupo','Rotación visualizac.','Vis. cuadro enfoq.','Visual. marc. asp.','Visual. img h especif.','Ajuste salto imagen']]]],
['Red','<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c-5.5 5-5.5 12 0 17M12 3.5c5.5 5 5.5 12 0 17"/>','#24803a',[
['Conex./t. rem.','Tu teléfono, tu computadora y la cámara.',['Conex. smartphone','Función toma remota','Sel. en cám. y env.','Rest. estado transf','Conex. dur. APAG.','Ajuste toma remota']],
['Transferenc. FTP','Mandar fotos a un servidor. Lo usa la prensa.',['Func. transfer. FTP']],
['Transmitir','Video en vivo.',['Transmitir por red','Transm. por USB']],
["Creators' Cloud",'La nube de Sony. Depende del país.',['Conexión a nube','Información de nube']],
['Wi-Fi','Conectar la cámara a una red.',['Conectar por Wi-Fi','WPS Push','Conf. punto acceso','Banda de frec. Wi-Fi','Muestra info Wi-Fi','Rest. SSID/Cntrsñ']],
['Bluetooth','La conexión con el teléfono o un control remoto.',['Función Bluetooth','Emparejamiento','Gest. disp. emparej.','M. a dist. Bluetooth','Mostr. direcc. dispos.']],
['LAN con cable','Red por cable.',['Ajuste direcc. IP','Muestra info LAN cbl']],
['USB LAN/c. con.','Red a través del USB.',['Conexión USB LAN','Desconex. USB LAN','Conex. compartida','Desc conex. compart','USB LAN/cnx comp.']],
['Opción de red','Conexiones en general.',['Modo avión','Edit. Nombre Dispos.','Import. certific. raíz','Ajust. autent. acceso','Info. autent. acceso','Ajustes Wi-Fi Direct','Restablecer conf. red']]]],
['Ajustes','<path d="M3.5 9h17v10.5h-17zM9 9V5.5h6V9M3.5 13.5h17M10.5 12h3v3h-3z"/>','#8a5a2b',[
['Área/fecha','Idioma, zona horaria y hora.',['Idioma','Aj. área/fecha/hora','Selector NTSC/PAL']],
['Rest/guard ajust','Volver a cero o guardar todo.',['Restablecer ajuste','Guard./carg. ajustes']],
['Personal. operac.','Qué hace cada botón y cada dial.',['Ajuste t. pers./dial','Aj. Tecla person.','Ajustes menú Fn','DISP (visual. pant)','Ajust dif imgs fij/víd','*REC bot. disparad.','Rotación anillo zoom']],
['Personalizar dial','Más opciones para los diales.',['Ajuste t. pers./dial','Ajustes de Mi dial','Rotación de Av/Tv','Anillo func.(objetiv.)','Bloq. part. funcional.']],
['Operación táctil','Qué podés tocar en la pantalla.',['Operación táctil','Pantall./almoh. táctil','Ajust. pantalla táctil','Ajust. almohad.táctil','Sensibilidad táctil']],
['Accesibilidad','Lectura en voz alta y pantalla más grande.',['Lector de pantalla','Aumentar la pantalla','Aj. ctrl dial de modo']],
['Visor/monitor','Cómo se ven la pantalla y el visor.',['Sel. visor/monitor','Brillo de monitor','Brillo del visor','Temper. color visor','Calidad visual','Vel. transm. visor','Dir. volteo monitor','Visualización vertical']],
['Opción de visual.','Qué aparece antes y después de disparar.',['Ajust. visual. TC/UB','Asist. visual. Gamma','T.asist. vis. Gamma','Visualizar LUT','Vis. temporiz capt','Visual. tomas rest.','Rev.automática','Pant. sel. modo toma']],
['Opc. ajuste enrg.','Batería.',['Monitor brillo bajo','Monitor apagado','Ahorro de energía','Ahorr. en. con mon.','Temp. APAGA auto']],
['Opción sonido','Volumen y pitidos.',['Vol. reprod./monit.','Monit. sonido 4ch','Señal audio (toma)','Señ. aud. (inicio/fin)','Vol. señales audio']],
['USB','Conexión y carga por USB.',['M. cnx USB (PORT1)','M. cnx USB (PORT2)','Ajuste USB LUN','Alimentación USB']],
['Salida externa','Ver la cámara en un televisor.',['Resolución HDMI','Aj. salida HDMI','Mostrar infor. HDMI','CTRL.POR HDMI']],
['Opción ajustes','Mantenimiento.',['Modo luz de vídeo','Función antipolvo','Asign. auto. píxeles','Asignación píxeles','Versión','Mostr. núm. de serie','Aviso de privacidad','Logotip. certificación']]]]];

// Ítem: [qué hace, qué poner para empezar]
const ITEM={
'Conm JPEG/HEIF':['Elige entre dos formatos de foto ya terminada.','JPEG, porque se abre en todos lados.'],
'Ajustes calidad img':['Reúne formato de archivo, tipo de RAW, calidad y tamaño.','Formato archivo: JPEG/HEIF. Calidad JPEG: Fina. Tamaño: L. Para un viaje importante, RAW & JPEG.'],
'Relación aspecto':['La forma de la foto.','3:2, que usa todo el sensor. Recortás después.'],
'Compens. objetiv.':['Corrige defectos típicos del lente, como esquinas oscuras.',''],
'RR ISO Alta':['Suaviza el ruido en los JPEG con ISO alto.',''],
'Formatear':['Borra todo lo que hay en la tarjeta, incluso las fotos protegidas y los ajustes M1 a M4.','Hacelo solo después de copiar tus fotos a dos lugares.'],
'Ajust soport grab':['Decide en qué tarjeta se guardan las fotos.','Con dos tarjetas, grabar en las dos a la vez te da una copia de seguridad.'],
'Recuper. BD imág':['Repara el índice de la tarjeta si las fotos no aparecen.',''],
'Mem. ajustes cám':['Guarda cómo está la cámara ahora en un número del dial. Por ejemplo, 1 para retratos.','Cuando ya tengas una configuración que te guste.'],
'Recup. ajust. cám.':['Trae los ajustes que guardaste en un número.',''],
'Modo manejo':['Captura única, continua (ráfaga), autodisparador y variación de exposición.','Captura contin. para chicos y acción. Captura única para el resto.'],
'Veloc. capt. cont.':['Cuántas fotos por segundo hace cada nivel de ráfaga.','Una velocidad media alcanza y te deja menos fotos para revisar.'],
'Ajustes precaptura':['Guarda fotos de un instante antes de apretar el botón.','Más adelante, para saltos y risas.'],
'Aj. modo silenc.':['Saca fotos sin ruido. Usa el obturador electrónico y apaga los pitidos.','Desactivar. Activalo en un acto o con un bebé dormido.'],
'Tipo de obturador':['Mecánico o electrónico. Con el electrónico no hay flash y, con luces LED, pueden aparecer franjas.','Obturad. mecán. es una opción segura.'],
'Liberar sin tarj. mem.':['Permite disparar aunque no haya tarjeta.','Desactivar, así nunca sacás fotos que no se guardan.'],
'Liber. sin objetivo':['Permite disparar sin lente, o con lentes que la cámara no reconoce.',''],
'Ajust. sin parpadeo':['Evita diferencias de luz bajo tubos y luces LED.','Probalo si en interiores tus fotos salen con franjas.'],
'SteadyShot':['Estabilizador. Ayuda con el temblor de tu mano a velocidades lentas.','Activar. Con trípode, Desactivar.'],
'Vis. lín. cuadrícul.':['Muestra líneas para componer y mantener derecho el horizonte.','Activar.'],
'Tipo lín. cuadríc.':['Qué grilla se ve.','La de tercios.'],
'Ajust. vis. en directo':['Si la pantalla muestra cómo va a quedar la exposición antes de disparar.','Con el efecto activado, ves la foto antes de sacarla.'],
'Autodisparador':['Espera unos segundos antes de disparar.','Para salir vos también.'],
'ISO':['Cuánto se aclara la señal.','ISO AUTO.'],
'Límite rango ISO':['El mínimo y el máximo que puede usar la cámara.','De 100 a 12800.'],
'ISO AUTO VO mín.':['VO es velocidad de obturación. En los modos P y A, sube el ISO antes que bajar de esta velocidad.','1/250 para personas en movimiento. 1/60 para escenas quietas.'],
'Compensar exp.':['Aclara (+) u oscurece (−). De fábrica está en el dial trasero derecho, que hay que desbloquear.','0. Volvé a 0 después de usarla.'],
'Modo medición':['Multi mide toda la imagen. Puntual mide un círculo chico. Iluminación cuida las zonas claras.','Multi.'],
'Balance blanco':['Corrige el color de la luz.','Automático.'],
'Aspecto creativo':['Estilos de color: ST es estándar, PT suaviza la piel, NT es más neutro y VV es más intenso.','ST, o PT para retratos.'],
'Perfil de imagen':['Pensado para video y edición de color.','Dejalo apagado.'],
'Visualizac. cebra':['Marca con rayas las zonas muy claras.','Más adelante, cuando te preocupen los cielos quemados.'],
'Modo de enfoque':['AF toma sencilla bloquea el foco. AF continuo lo sigue. Enfoque man. lo hacés vos.','AF continuo, porque las personas se mueven.'],
'AF c/obturador':['Enfoca al apretar el botón hasta la mitad.','Dejalo activado.'],
'Iluminador AF':['Una lucecita que ayuda a enfocar a oscuras.','Apagala si molesta a quien fotografiás.'],
'Área de enfoque':['Ancho usa toda la pantalla. Punto usa un recuadro. Seguimiento sigue a quien elegiste, y necesita AF continuo.','Seguimiento: punto L.'],
'Rec. motivo en AF':['Da prioridad al motivo que reconoce, como una cara o un ojo.','Activar.'],
'Dest. reconocim.':['Qué busca: Automático, Humano, Animal/ave, Animal, Ave, Insecto, Coche/tren o Avión.','Humano.'],
'Selecc. ojo d./izq.':['Qué ojo enfoca.','Automático.'],
'Registro rostros':['Guarda caras para darles prioridad en un grupo.','Más adelante.'],
'Amplific. enfoque':['Agranda la imagen para enfocar a mano con precisión.',''],
'Visualizac. resalte':['Pinta de color los bordes nítidos.','Útil solo con enfoque manual.'],
'Proteger':['Evita que borres una foto sin querer. Formatear la borra igual.',''],
'Valoración':['Le pone estrellas a una foto.','Marcá tu top 3 en la misma cámara.'],
'Borrar':['Borra una o varias fotos.','Mejor elegí en una pantalla grande, con calma.'],
'Aumentar':['Agranda la foto que estás mirando.','Usalo para comprobar los ojos.'],
'Recortar':['Recorta la foto en la cámara.',''],
'Diapositivas':['Pasa las fotos solas, una detrás de otra.',''],
'Conex. smartphone':['Empareja la cámara con la app Creators’ App del teléfono.','Activá Bluetooth y seguí los pasos en las dos pantallas.'],
'Sel. en cám. y env.':['Elegís fotos en la cámara y las mandás al teléfono.',''],
'Modo avión':['Apaga todas las conexiones.','Desactivar. Si el teléfono no conecta, revisá esto primero.'],
'Idioma':['El idioma del menú.','Español, así coincide con esta guía.'],
'Aj. área/fecha/hora':['Zona y hora que quedan guardadas en cada foto.','Cambiá la zona cuando viajes.'],
'Restablecer ajuste':['Reponer ajustes de cámara vuelve atrás los ajustes de toma. Inicializar vuelve atrás todo. Ninguna borra tus fotos.','Solo si algo quedó raro y no encontrás la causa.'],
'Ajuste t. pers./dial':['Cambia qué hace cada botón y cada dial al sacar fotos.','Dejá los de fábrica durante el primer mes.'],
'Ajustes menú Fn':['Elige los 12 atajos que aparecen al apretar Fn.','Sumá Área de enfoque, Dest. reconocim. y Modo manejo si no están.'],
'Operación táctil':['Permite tocar la pantalla, también en el menú.','Activar.'],
'Brillo de monitor':['Manual va de −2 a +2. Tpo soleado es muy brillante.','Manual en 0. Tpo soleado, solo al sol.'],
'Calidad visual':['Qué tan fina se ve la imagen en pantalla. No cambia tus fotos.','Estándar.'],
'Ahorro de energía':['Cuánto tarda en dormirse si no la usás.','1 min.'],
'Señal audio (toma)':['Pitidos al enfocar y al disparar.','Como te guste.'],
'Función antipolvo':['Incluye Limpieza del sensor, que sacude el polvo.','Usala si ves la misma manchita en varias fotos.'],
'Versión':['Muestra la versión del programa de la cámara.','Miralo cada tanto por si hay una actualización.'],
'Añadir elemento':['Elegís un ítem y queda en tu lista.','Sumá Formatear, ISO AUTO VO mín., Área de enfoque y Dest. reconocim.'],
'Mostrar de Mi Menú':['Hace que MENU se abra directo en tu lista.','Activalo cuando tu lista esté armada.'],
'Modo de toma actual':['A, P, S, M y los demás. Lo elegís con el dial de arriba.','A, prioridad de apertura.'],
'Velocidad y apertura':['Los dos números principales de tu foto.','En modo A elegís la apertura y la cámara pone la velocidad.'],
'Compensación de exposición':['Más clara o más oscura.','0.'],
'Toma':['Elige entre usar todo el sensor o solo el centro (APS-C).','Todo el sensor.'],
'RR exposic. larga':['Limpia el ruido de las fotos de varios segundos. Tarda el doble.',''],
'Copiar':['Copia fotos de una tarjeta a la otra.','Buena copia de seguridad cuando estás de viaje.'],
'Rotar':['Gira una foto.',''],
'Índice imágenes':['Muestra 9 o 30 fotos juntas.','9.'],
'Mostrar como grupo':['Junta cada ráfaga en una sola miniatura.','Activalo si sacás muchas ráfagas.'],
'Vis. cuadro enfoq.':['Muestra dónde enfocó la cámara cuando revisás la foto.','Activar. Ayuda mucho para aprender.'],
'Guard./carg. ajustes':['Guarda todos los ajustes de la cámara en la tarjeta.','Hacelo cuando la tengas a tu gusto.'],
'DISP (visual. pant)':['Elige qué pantallas aparecen al apretar DISP.','Dejá una con histograma y otra limpia.'],
'Bloq. part. funcional.':['Bloquea diales y botones para no moverlos sin querer.',''],
'Rev.automática':['Muestra cada foto unos segundos después de sacarla.','Desactivar mientras jugás con chicos, para no perderte el próximo gesto.'],
'Monitor apagado':['Cuánto tarda en apagarse solo la pantalla.',''],
'Sel. visor/monitor':['Si se usa el visor, la pantalla o cambia sola al acercar el ojo.','Automático.'],
'Brillo del visor':['La luz del visor.','Automático.'],
'Alimentación USB':['Permite usar la cámara conectada a un cargador.','Automático.'],
'Mostr. núm. de serie':['El número de serie, útil para garantía o seguro.','']};
const PUESTA=['Ajustes calidad img','Liberar sin tarj. mem.','Vis. lín. cuadrícul.','SteadyShot','ISO','Límite rango ISO','ISO AUTO VO mín.','Modo de enfoque','Área de enfoque','Rec. motivo en AF','Dest. reconocim.','Añadir elemento'];
const RETOS=[['Vas a usar una tarjeta nueva y querés dejarla vacía.','Formatear'],['Querés que la cámara busque personas y no animales.','Dest. reconocim.'],['Tu foto sale movida: la cámara tiene que mantener al menos 1/250.','ISO AUTO VO mín.'],['Querés ver líneas para mantener derecho el horizonte.','Vis. lín. cuadrícul.'],['Vas a un acto y no querés hacer ruido.','Aj. modo silenc.'],['Querés sacar una ráfaga.','Modo manejo'],['Querés pasar fotos al teléfono por primera vez.','Conex. smartphone'],['La cámara tiene que seguir a alguien que corre.','Modo de enfoque']];
function donde(it){for(let t=0;t<MENU.length;t++)for(let g=0;g<MENU[t][3].length;g++)if(MENU[t][3][g][2].some(x=>x===it||x==='*'+it))return[t,g];return null}
const menuVista=()=>`<header class="band head"><h1>Menú de la Sony a7 V</h1><p>Recorrelo acá como en la cámara. Elegí una pestaña, un grupo y un ítem, y te explico para qué sirve.</p><input id="mbus" type="search" placeholder="Buscar: ISO, tarjeta, foco…" aria-label="Buscar en el menú"></header>
<section class="band sim"><div class="simbox"><div id="mres" aria-live="polite"></div><div class="chips modo" role="group" aria-label="Dial de foto o video"><button data-modo="0">Foto</button><button data-modo="1">Video</button></div><div class="cuerpo"><div class="lcdm"><div class="mc"><span id="mt1"></span><span id="mp"></span></div><div class="mt" role="group" aria-label="Pestañas"></div><div class="mg"></div><div class="mi"></div><div class="mf" aria-hidden="true"><span>◐ Página</span><span class="cer"><i>MENU</i> Cerrar</span></div></div></div><div class="mdet" aria-live="polite"></div><p class="leyenda"><i class="pto"></i>Lo que conviene conocer primero</p></div></section>
<section class="band"><h2>Cómo moverte en la cámara</h2><div class="pts" style="margin-top:20px"><div><h3>MENU</h3><p>Abre todo. Te movés con la rueda de control: arriba, abajo, izquierda y derecha. El centro elige, y MENU vuelve atrás.</p></div><div><h3>Fn</h3><p>Doce atajos sin entrar al menú. Elegí con la rueda y cambiá el valor con el dial delantero.</p></div><div><h3>Mi Menú</h3><p>Tu lista propia. Sobre cualquier ítem, apretá el botón de borrar y elegí Añadir a Mi Menú.</p></div></div></section>
<section class="band practica"><h2>Puesta a punto en 12 pasos</h2><p>Antes, poné el dial de arriba en A. Tocá cada paso para ver dónde está, y marcalo cuando lo tengas.</p><div class="puesta"></div></section>
<section class="band"><h2>¿Dónde está?</h2><p id="reto" class="preg" aria-live="polite"></p><div id="rop"></div></section>
<section class="band next"><p class="save" style="margin-top:0">Los nombres salen de la guía de ayuda en español de Sony para la ILCE-7M5. Algunos ítems cambian según el lente, el modo y la versión del programa de la cámara. Los íconos son una versión simplificada.</p></section>`;
function menuArranca(V){let t=2,g=0,it='Ajustes calidad img',r=0,vid=0;const $=s=>V.querySelector(s),ico=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`;
 const nor=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),lim=x=>x.replace('*','');
 const fotoNo=['Conm JPEG/HEIF','Ajustes calidad img','Relación aspecto','RR exposic. larga','RR ISO Alta','Imágenes fij. HLG','Rango color','Aj. archiv./carpet.','Selec. carpeta grab.','Carpeta nueva','Información IPTC','Inform. de copyright','Reg ajuste toma pers','Modo manejo','Límite modo manejo','Veloc. capt. cont.','Aj aum vel capt cont','Ajustes precaptura','Ajustes de Variación','Func. capt. interv.','Ajustes toma con RR','Aj. toma para HDR','Tipo de obturador','e-Prim. cortin. obtur.','Visual. inicio capt.','Liberar sin tarj. mem.','Ajust. vis. en directo','Tipo marc. aspecto','Nivel marc. aspecto','Selección/nota capt.','Aj. temporiz. BULB','ISO AUTO VO mín.','AEL con obturad.','Modo flash','Compensac. flash','Ajust.comp.exp.','Flash inalámbrico','Reducción ojos rojos','Ajustes flash externo','Reg. ajust toma flash','Bloq.AWB dispar.','Ajuste prior en AF-S','Ajuste prior en AF-C','Nivel AF para cruce','Seg AF cambio veloc','Iluminador AF','Manejo abertura AF','AF c/obturador','Enf. m. d. tpo compl.','Conm.áreaAF V/H','Registro área AF','Borr. área AF reg','Desact. Aut. Área AF','Vis. área dur seguim.','Visual. área AF-C','Área detección fase','Amplif. autom. MF','AF en ampl. enfoq'];
 const ve=G=>G[2].filter(x=>vid?!fotoNo.includes(x):x[0]!=='*').map(lim),gs=T=>T[3].filter(G=>ve(G).length);
 const d=(cual)=>{const T=MENU[t],L=gs(T),G=L[g],I2=ve(G);let pag=1,tot=0;MENU.forEach((x,i)=>{const n=gs(x).length;tot+=n;if(i<t)pag+=n});
  $('.lcdm').style.setProperty('--c',T[2]);$('#mt1').textContent=T[0];$('#mp').textContent=(pag+g)+'/'+tot;
  $('.mt').innerHTML=MENU.map((x,i)=>`<button data-t="${i}" style="background:${x[2]}" aria-pressed="${i===t}" aria-label="${x[0]}">${ico(x[1])}</button>`).join('');
  $('.mg').innerHTML=L.map((x,i)=>`<button data-g2="${i}" aria-pressed="${i===g}"><i>${i+1}</i><span>${x[0]}</span></button>`).join('');
  $('.mi').innerHTML=I2.map(x=>`<button data-it="${x}" aria-pressed="${x===it}"><span>${x}</span>${PUESTA.includes(x)?'<i class="pto"></i>':''}</button>`).join('');
  V.querySelectorAll('[data-modo]').forEach((x,i)=>x.setAttribute('aria-pressed',i===vid));
  if(cual)for(const c of ['.mg','.mi']){const q=$(c),s=q.querySelector('[aria-pressed=true]');q.scrollTop=s?Math.max(0,s.offsetTop-q.offsetTop-q.clientHeight/2+20):0}
  const I=ITEM[it],en=I2.includes(it);
  $('.mdet').innerHTML=`<p class="ruta">MENU › ${T[0]} › ${G[0]}${en?' › '+it:''}</p>`+(en?`<h3>${it}</h3><p>${I?I[0]:G[1]+' Este ítem es avanzado: por ahora dejalo como está.'}</p>${I?.[1]?`<p class="reco"><b>Para empezar:</b> ${I[1]}</p>`:''}`:`<h3>${G[0]}</h3><p>${G[1]}</p>`)};
 const ir=x=>{const p=donde(x);if(!p)return;const G=MENU[p[0]][3][p[1]];vid=G[2].includes('*'+x)?1:0;t=p[0];g=gs(MENU[t]).indexOf(G);it=x;d(true)};
 const pu=()=>$('.puesta').innerHTML=PUESTA.map((x,i)=>{const p=donde(x),h=AVANCE.ok('menu-'+(i+1));return `<div class="${h?'done':''}"><button data-ok="${i+1}" aria-pressed="${h}" aria-label="${x}, listo">${TICK}</button><button data-ir="${x}"><b>${x}</b><span>${ITEM[x][1]}</span><small>${MENU[p[0]][0]} › ${MENU[p[0]][3][p[1]][0]}</small></button></div>`}).join('');
 const reto=()=>{const R=RETOS[r%RETOS.length],ok=donde(R[1]),op=[ok];for(let k=1;op.length<3;k++){const q=donde(RETOS[(r+k)%RETOS.length][1]);if(!op.some(o=>o[0]===q[0]&&o[1]===q[1]))op.push(q)}op.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  $('#reto').textContent=R[0];$('#rop').innerHTML=`<div class="q">${op.map(o=>`<button data-re="${o[0]===ok[0]&&o[1]===ok[1]?1:0}">${MENU[o[0]][0]} › ${MENU[o[0]][3][o[1]][0]}</button>`).join('')}<p aria-live="polite"></p><button class="btn sec otra" data-otra hidden>Otra pregunta</button></div>`};
 V.querySelectorAll('.band').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset;
  if(k.modo){vid=+k.modo;g=0;it='';d(true)}
  else if(k.t){t=+k.t;g=0;it='';d(true);$(`[data-t="${t}"]`).focus({preventScroll:true})}
  else if(k.g2){g=+k.g2;it='';const y=$('.mg').scrollTop;d();$('.mg').scrollTop=y;$('.mi').scrollTop=0;$(`[data-g2="${g}"]`).focus({preventScroll:true})}
  else if(k.it){it=k.it;const y=$('.mi').scrollTop,z=$('.mg').scrollTop;d();$('.mi').scrollTop=y;$('.mg').scrollTop=z;$('.mi [aria-pressed=true]').focus({preventScroll:true})}
  else if(k.ir){ir(k.ir);$('#mbus').value='';$('#mres').innerHTML='';$('.sim').scrollIntoView({block:'start'})}
  else if(k.ok){AVANCE.marcar('menu-'+k.ok,!AVANCE.ok('menu-'+k.ok));pu();$(`[data-ok="${k.ok}"]`).focus({preventScroll:true})}
  else if('re' in k){const R=RETOS[r%RETOS.length],b1=k.re==='1';b.classList.add(b1?'si':'no');$('#rop p').innerHTML=b1?`Correcto. Es <b>${R[1]}</b>. ${ITEM[R[1]][0]}`:'No es ahí. Probá otra.';if(b1)$('[data-otra]').hidden=false}
  else if('otra' in k){r++;reto()}}));
 $('#mbus').addEventListener('input',e=>{const q=nor(e.target.value.trim()),L=[],ya=new Set();if(q)MENU.forEach(T=>T[3].forEach(G=>G[2].map(lim).forEach(x=>{if(!ya.has(x)&&T[0]!=='Principal'&&nor(x+' '+G[0]+' '+(ITEM[x]||[]).join(' ')).includes(q)){ya.add(x);L.push([nor(x).includes(q)&&ITEM[x]?0:ITEM[x]?1:2,x,T[0],G[0]])}})));L.sort((a,b)=>a[0]-b[0]);
  $('#mres').replaceChildren();if(!q)return;if(!L.length){$('#mres').textContent='No encontré nada con esa palabra. Probá con otra.';return}
  $('#mres').innerHTML='<div class="hall">'+L.slice(0,6).map(x=>`<button data-ir="${x[1]}"><b>${x[1]}</b><small>${x[2]} › ${x[3]}</small></button>`).join('')+'</div>'});
 d(true);pu();reto()}
