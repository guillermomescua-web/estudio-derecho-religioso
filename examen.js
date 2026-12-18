// Tema, enunciado, respuesta y tres distractores, fundamento, fuente.
// Las seis primeras filas adaptan las preguntas 28, 38, 29, 30, 8 y 14.
const original = `
5|En España, ¿qué profesionales sanitarios pueden objetar a la prestación de ayuda para morir según la LO 3/2021?|Los directamente implicados en la prestación|Todos los adscritos al centro que recibe la petición|Los que forman parte de la dirección, por razón del cargo|Solo los médicos responsables de tramitar la solicitud|La ley atiende a la implicación directa, no al cargo o a la pertenencia al centro.|LO 3/2021, art. 16
6|¿Qué se exige para el pleno reconocimiento de los efectos civiles del matrimonio canónico válidamente celebrado?|La inscripción en el Registro Civil|El asiento en el archivo parroquial|Una nueva celebración ante el alcalde|La homologación judicial del acta eclesiástica|La celebración produce efectos civiles y la inscripción permite su pleno reconocimiento.|Código Civil, art. 61
6|En el régimen del art. 60.2 del Código Civil, ¿ante quién manifiestan el consentimiento los contrayentes de una confesión de notorio arraigo?|Un ministro de culto acreditado y dos testigos mayores de edad|Un ministro de culto y un testigo mayor de edad|Dos testigos mayores de edad sin ministro de culto|Un ministro de culto sin testigos si hay expediente previo|El expediente previo no sustituye la presencia del ministro acreditado y los dos testigos adultos.|Código Civil, art. 60.2
7|En relación con la asistencia religiosa en centros públicos, ¿qué circunstancia justifica especialmente que la Administración facilite su prestación a los internos?|La especial sujeción que limita su acceso al culto exterior|La titularidad pública del edificio por sí sola|El carácter mayoritario de la religión solicitada|La existencia de un cuerpo estatal de ministros de culto|El internamiento puede impedir acudir al lugar de culto por medios propios.|Apuntes, págs. 65–66
8|En relación con la enseñanza de religión católica en la ESO, ¿qué combinación es correcta?|Oferta obligatoria y elección voluntaria|Oferta voluntaria y elección obligatoria|Oferta y elección obligatorias|Oferta y elección voluntarias|El deber de ofertarla recae en el centro. La decisión de cursarla corresponde al alumnado o sus representantes.|LOE, DA 2.ª
8|Los profesores de un centro privado religioso con ideario propio, ¿qué libertad conservan al enseñar?|Libertad de cátedra compatible con el respeto al ideario|Libertad de cátedra solo si son titulares del centro|Libertad para atacar el ideario en el ejercicio docente|Libertad de cátedra solo en materias sin evaluación|El ideario modula la libertad docente sin eliminarla ni obligar a hacer propaganda.|STC 5/1981, FJ 10
5|Una enfermera directamente implicada en una prestación de ayuda para morir lo comunica de palabra a su supervisora. ¿Cómo debe formalizar su objeción?|Anticipadamente y por escrito|Verbalmente ante dos compañeros|Por escrito al concluir la intervención|Por medio de un acuerdo del equipo médico|Es una decisión individual que debe quedar documentada con antelación.|LO 3/2021, art. 16
5|La dirección de un hospital declara objetora a toda la plantilla ante las interrupciones voluntarias del embarazo. ¿Qué valor tiene para una médica que participa directamente?|No sustituye su decisión individual|La vincula salvo oposición por escrito|La vincula si el hospital es privado|Equivale a su inscripción individual como objetora|La objeción corresponde a cada profesional sanitario directamente implicado.|LO 2/2010, art. 19 bis
5|Tras objetar a una interrupción del embarazo, un médico debe atender una complicación posterior. ¿Qué ocurre con la atención necesaria?|Debe prestarla pese a la objeción|Puede rechazarla mientras mantenga su objeción|Puede aplazarla hasta que la paciente cambie de hospital|Solo debe prestarla si retira antes su objeción|La objeción a la intervención no exime de la atención médica necesaria antes y después.|LO 2/2010, art. 19 bis
5|Un trabajador adventista quiere cambiar el descanso semanal por la tarde del viernes y el sábado completo. ¿Qué exige el acuerdo con la FEREDE?|Acuerdo entre trabajador y empresa|Comunicación unilateral con quince días de antelación|Autorización de la autoridad laboral|Certificado de pertenencia como único requisito|El cambio de descanso previsto en el acuerdo requiere consentimiento de ambas partes.|Ley 24/1992, art. 12.1
5|Una alumna adventista de un instituto público pide quedar dispensada de un examen el viernes después de la puesta del sol. ¿Qué regla específica se aplica?|La dispensa procede a petición de la alumna o sus representantes|Solo procede si el examen se celebra en sábado|Necesita el consentimiento de todos los profesores|Solo existe dispensa en centros de su confesión|El período protegido incluye desde la puesta del sol del viernes hasta la del sábado y alcanza a los exámenes.|Ley 24/1992, art. 12.2
5|Un ciudadano invoca el artículo 30.2 de la Constitución para dejar de pagar una parte del IRPF destinada a defensa. ¿Qué regula expresamente ese precepto?|La objeción al servicio militar obligatorio|La objeción fiscal sobre gastos militares|La objeción al pago de impuestos indirectos|La sustitución del impuesto por trabajo social|El precepto se refiere al servicio militar y no permite decidir unilateralmente el destino de los tributos.|CE, art. 30.2
6|Inés y Luis celebran válidamente matrimonio canónico en abril y lo inscriben en julio. ¿Cuándo comienzan sus efectos civiles entre ellos?|En abril, al celebrarlo|En julio, al inscribirlo|Al expedirse la primera certificación civil|Al presentar la primera declaración fiscal conjunta|La inscripción es declarativa. No crea el vínculo matrimonial.|Código Civil, art. 61
6|Antes de inscribirse un matrimonio, un tercero de buena fe adquiere un derecho. ¿Puede perjudicarle el matrimonio aún no inscrito?|No, se protege el derecho adquirido de buena fe|Sí, siempre que sea canónico|Sí, si ambos cónyuges conocían el matrimonio|Sí, si luego se inscribe durante el mismo año|La protección alcanza a los derechos adquiridos de buena fe por terceros.|Código Civil, art. 61
6|Un tribunal eclesiástico declara la nulidad de un matrimonio canónico. Una sola parte quiere obtener eficacia civil. ¿Qué puede hacer?|Solicitar al juez civil que declare el ajuste al Derecho estatal|Exigir el consentimiento previo de la otra parte|Inscribir directamente la sentencia sin intervención civil|Solicitar al obispo una declaración de eficacia civil|Cualquiera de las partes puede pedir el reconocimiento, que exige resolución civil.|Código Civil, art. 80
6|Una pareja se acoge al art. 60.2 del Código Civil. Pretende tramitar el expediente de capacidad después de la ceremonia y antes de inscribirla. ¿Cuándo corresponde tramitarlo?|Antes de la celebración|Entre la celebración y la inscripción|Después de la inscripción provisional|Solo si uno de los testigos lo solicita|El acta o expediente de capacidad ha de ser previo a la celebración en este régimen.|Código Civil, art. 60.2
6|Dos personas pactan que su consentimiento matrimonial solo valdrá si consiguen una vivienda. ¿Qué tratamiento recibe esa condición según el Código Civil?|Se tiene por no puesta|Suspende la eficacia hasta la compra|Determina por sí sola la nulidad automática|Se convierte en un plazo de un año|La condición, el término o el modo añadidos al consentimiento se tienen por no puestos.|Código Civil, art. 45
7|Un paciente rechaza la visita religiosa que pidió su familia. ¿Qué debe respetar el hospital?|La negativa del paciente capaz de decidir|La petición de la familia por ser anterior|La decisión del capellán del centro|La religión que consta en su historial|La dimensión negativa protege frente a la asistencia religiosa impuesta.|LOLR, art. 2.1.b
7|Una interna solicita asistencia de su confesión. ¿Quién es la titular originaria del derecho a recibirla?|La propia interna|La dirección del establecimiento|La confesión como entidad prestadora|El ministro que la visita|La persona es titular originaria. La confesión interviene como sujeto instrumental.|Apuntes, págs. 65–66
7|Un hospital deja entrar a un ministro solicitado por una paciente, sin incorporarlo a su plantilla ni permitir salidas. ¿Qué modelo ilustra?|Libre acceso|Libre salida|Integración orgánica|Integración funcionarial|El ministro entra en el establecimiento para atender al fiel sin integrarse en su estructura.|Apuntes, tema 7, modelos de asistencia
7|Un interno autorizado sale del centro para acudir a su comunidad y regresa tras el culto. ¿Cuál es el modelo empleado?|Libre salida|Libre acceso|Integración orgánica|Concertación con un capellán interno|Se desplaza el beneficiario hacia el lugar de culto exterior.|Apuntes, tema 7, modelos de asistencia
7|En un supuesto histórico, un capellán forma parte de un cuerpo de funcionarios de la Administración. ¿Qué modelo representa?|Integración orgánica|Concertación sin vínculo funcionarial|Libre acceso|Libre salida|El rasgo decisivo es la incorporación del prestador a la estructura administrativa como funcionario.|Apuntes, pág. 66
8|Un instituto quiere dedicar la atención educativa de quienes no cursan Religión a adelantar Matemáticas. ¿Lo permite la regulación estatal de ESO?|No, no puede incluir contenidos curriculares de otra materia|Sí, si no hay examen de lo adelantado|Sí, si lo solicita la mayoría de las familias|Sí, si se hace durante el último trimestre|La atención educativa trabaja competencias transversales sin adelantar contenidos de otras materias.|RD 217/2022, DA 1.ª
8|Una alumna de ESO elige Religión. ¿Puede quedar exenta por ello de Educación en Valores Cívicos y Éticos?|No, todo el alumnado la cursa en un curso de ESO|Sí, ambas siguen siendo alternativas excluyentes|Sí, si cursa Religión en dos años consecutivos|Sí, cuando lo autorice la autoridad religiosa|La materia de Valores es común y no depende de la elección de Religión.|LOE, título I, capítulo III
8|Un antiguo plan ofrece Sociedad, Cultura y Religión en dos modalidades, confesional y no confesional. ¿Qué ley diseñó ese modelo?|LOCE de 2002|LOGSE de 1990|LOE de 2006 en su redacción inicial|LOMCE de 2013|La LOCE diseñó esa doble opción, aunque el modelo no llegó a implantarse.|LO 10/2002, DA 2.ª
8|Un centro de ESO quiere decidir por sí mismo el currículo de Religión católica. ¿A quién atribuye la norma su determinación?|A la autoridad eclesiástica|Al consejo escolar|Al departamento de Historia|A la asociación de familias|La competencia sobre el currículo confesional corresponde a la autoridad religiosa respectiva.|RD 217/2022, DA 1.ª
8|Una convocatoria de ESO compara expedientes académicos para seleccionar candidatos. ¿Qué sucede con la nota de Religión?|Se excluye del cómputo competitivo|Se computa con la mitad de su valor|Solo se computa para desempatar|Se sustituye por la nota de Valores|Que la materia sea evaluable no implica que su nota cuente cuando los expedientes entran en concurrencia.|RD 217/2022, DA 1.ª
`.trim().split('\n').map(row=>row.split('|'));

const view=document.querySelector('#view');
let key,bank,s,model;
function selectModel(m){
 model=m;bank=m===6?entrado:m===1?original:modelos[m-2];
 key='religioso-examen25-v1'+(m===1?'':'-'+m);
 s=JSON.parse(localStorage.getItem(key)||'null');
 document.querySelector('#models').innerHTML=[6,1,2,3,4,5].map(x=>'<button aria-pressed="'+(x===m)+'" onclick="selectModel('+x+')">'+(x===6?'Examen que ha entrado':'Examen '+x)+'</button>').join('');
 if(m!==6)localStorage.setItem('religioso-modelo',m);
 history.replaceState(null,'',location.pathname+location.search+(m===6?'#entrado':''));render()
}
function score(h,n){return (Math.max(0,4*h-n)*10/75).toFixed(2).replace('.',',')}
function mix(a){
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function start(){
 let ids=[0,1,2,3,4,5],extra=mix(['5','6','8'])[0];
 for(const t of ['5','6','7','8']){
 let pool=bank.map((r,i)=>i).filter(i=>i>=6&&bank[i][0]===t);
 ids.push(...mix(pool).slice(0,6+Number(t===extra)-ids.filter(i=>bank[i][0]===t).length))
 }
 if(model!==1)ids=bank.map((_,i)=>i);
 s={ids:model===6?ids:mix(ids),orders:ids.map(()=>mix([2,3,4,5])),a:{},i:0,done:false};render()
}
function questionStatus(j){
 if(!s.a[j])return 'blank';
 if(!s.done)return 'done';
 return s.a[j]===2?'hit':'miss';
}
function mistakeLinks(){
 const links=s.ids.map((_,j)=>questionStatus(j)==='miss'?
  '<button aria-label="Revisar fallo de la pregunta '+(j+1)+'" onclick="go('+j+')">'+(j+1)+'</button>':'').join('');
 return links?'<strong>Preguntas falladas</strong><div id="mistakes">'+links+'</div>':'';
}
function questionButton(_,j){
 const status=questionStatus(j);
 const label={blank:'En blanco',done:'Respondida',hit:'Acierto',miss:'Fallo'}[status];
 const mark={hit:'✓',miss:'×'}[status]||'';
 return '<button aria-label="Pregunta '+(j+1)+', '+label+'" class="'+(j===s.i?'here ':'')+status+'" onclick="go('+j+')">'+(j+1)+mark+'</button>';
}
function render(){
 if(!s){view.innerHTML='<section class="card"><p class="eyebrow">SEGUNDO PARCIAL · TEMAS 5–8</p><h1>'+(model===6?'Examen que ha entrado':'Examen '+model)+'</h1><p>'+(model===6?'Las 21 preguntas recordadas del examen, con opciones reconstruidas, y 4 preguntas extra de práctica.':'25 preguntas de respuesta única. Casos y preguntas de teoría en orden aleatorio.')+'</p><p>Puedes volver atrás y cambiar tus respuestas. Cada acierto suma 0,4 puntos. Se descuenta un tercio de acierto por fallo. Verás las soluciones al entregar.</p><button class="primary" onclick="start()">Comenzar examen</button><p class="muted">Se guarda en este navegador, aparte de tus estadísticas habituales.</p></section>';return}
 localStorage.setItem(key,JSON.stringify(s));
 const i=s.i,q=bank[s.ids[i]],n=Object.keys(s.a).length,hits=Object.values(s.a).filter(x=>x===2).length;
 view.innerHTML=(s.done?'<section class="card"><p class="eyebrow">NOTA FINAL</p><h1>'+score(hits,n)+' / 10</h1><p>'+hits+' aciertos · '+(n-hits)+' fallos · '+(25-n)+' en blanco</p>'+mistakeLinks()+'<div class="actions"><button class="primary" onclick="start()">Volver a mezclar</button><button class="secondary" onclick="s.a={};s.i=0;s.done=false;render()">Repetir examen</button></div></section>':'<strong>'+n+' de 25 respondidas</strong>')+
 '<div id="map">'+s.ids.map(questionButton).join('')+'</div><article class="card"><p class="eyebrow">PREGUNTA '+(i+1)+' / 25'+(model===6&&i>=21?' · PRÁCTICA EXTRA':'')+' · TEMA '+q[0]+'</p><h2>'+q[1]+'</h2>'+
 s.orders[i].map((x,j)=>'<button '+(s.done?'disabled':'')+' class="option '+(s.done?(x===2?'correct':s.a[i]===x?'incorrect':''):s.a[i]===x?'selected':'')+'" onclick="pick('+j+')"><span class="option-letter">'+'ABCD'[j]+'</span><span>'+q[x]+'</span></button>').join('')+
 (s.done?'<div class="explanation"><strong>'+(s.a[i]===2?'Acierto':s.a[i]?'Fallo':'En blanco')+' · Correcta '+ 'ABCD'[s.orders[i].indexOf(2)]+'</strong><p>'+q[6]+'</p><small>'+q[7]+'</small></div>':'<button class="text-button" onclick="delete s.a[s.i];render()">Dejar en blanco</button>')+
 '<div class="actions">'+(i?'<button class="secondary" onclick="go(s.i-1)">Anterior</button>':'')+(i<24?'<button class="primary" onclick="go(s.i+1)">Siguiente</button>':'')+(!s.done?'<button class="secondary" onclick="finish()">Entregar examen</button>':'')+'</div></article>'
}
function pick(j){if(!s.done){s.a[s.i]=s.orders[s.i][j];render()}}
function go(i){s.i=i;render();if(s.done)document.querySelector('#map').scrollIntoView();else window.scrollTo(0,0)}
function finish(){if(confirm('¿Entregar con '+(25-Object.keys(s.a).length)+' preguntas en blanco?')){s.done=true;s.i=0;render();window.scrollTo(0,0)}}
selectModel(location.hash==='#entrado'?6:Number(localStorage.getItem('religioso-modelo'))||1)
