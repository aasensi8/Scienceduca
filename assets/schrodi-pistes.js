export const copy = {
  ca: {
    open: 'Obre Schrödi', close: 'Tanca Schrödi', language: 'Idioma',
    welcome: 'Soc Schrödi. No et donaré totes les respostes. T’ajudaré a descobrir-les.',
    choose: 'On t’has encallat?', first: 'Mostra una pista', next: 'Pista següent', finish: 'Tanca',
  },
  es: {
    open: 'Abrir Schrödi', close: 'Cerrar Schrödi', language: 'Idioma',
    welcome: 'Soy Schrödi. No te daré todas las respuestas. Te ayudaré a descubrirlas.',
    choose: '¿Dónde te has atascado?', first: 'Ver una pista', next: 'Siguiente pista', finish: 'Cerrar',
  },
  en: {
    open: 'Open Schrödi', close: 'Close Schrödi', language: 'Language',
    welcome: 'I’m Schrödi. I won’t give you all the answers. I’ll help you discover them.',
    choose: 'Where are you stuck?', first: 'Show a hint', next: 'Next hint', finish: 'Close',
  },
};

export const generalTopics = {
  start: {
    ca: ['Per on començo?', 'Llegeix la pregunta i encercla el verb principal. Et demana descriure, calcular, comparar o justificar?', 'Apunta una dada que ja tens i una cosa que encara has d’esbrinar. Quina part del material et pot ajudar a connectar-les?'],
    es: ['¿Por dónde empiezo?', 'Lee la pregunta y rodea el verbo principal. ¿Te pide describir, calcular, comparar o justificar?', 'Apunta un dato que ya tienes y algo que aún debes averiguar. ¿Qué parte del material te puede ayudar a relacionarlos?'],
    en: ['Where do I start?', 'Read the question and circle the main verb. Do you need to describe, calculate, compare or explain?', 'Write down one thing you know and one thing you need to find out. Which part of the material could help you connect them?'],
  },
  evidence: {
    ca: ['Com justifico la resposta?', 'Tria una observació o una dada del material que puguis citar amb precisió.', 'Completa «Penso que… perquè he observat que…». Quina idea científica relaciona l’observació amb la teva conclusió?'],
    es: ['¿Cómo justifico mi respuesta?', 'Elige una observación o un dato del material que puedas citar con precisión.', 'Completa «Pienso que… porque he observado que…». ¿Qué idea científica relaciona la observación con tu conclusión?'],
    en: ['How do I explain my answer?', 'Find one observation or number from the material that you can quote accurately.', 'Complete “I think that… because I observed that…”. Which scientific idea connects the observation to your conclusion?'],
  },
};

const notationTopics = {
  decimal: {
    ca: ['On poso la coma?', 'Busca la primera xifra diferent de zero si llegeixes el nombre d’esquerra a dreta.', 'La part que multiplica la potència de 10 ha de ser com a mínim 1 i més petita que 10. On ha de quedar la coma perquè això passi?', 'Comprova-ho amb un altre nombre: a 0,0074, la primera xifra significativa és el 7 i la part decimal que busquem és 7,4. Fes el mateix amb el teu nombre.'],
    es: ['¿Dónde pongo la coma?', 'Busca la primera cifra distinta de cero al leer el número de izquierda a derecha.', 'La parte que multiplica la potencia de 10 tiene que ser al menos 1 y menor que 10. ¿Dónde tiene que quedar la coma para que eso se cumpla?', 'Compruébalo con otro número: en 0,0074, la primera cifra significativa es el 7 y la parte decimal que buscamos es 7,4. Haz lo mismo con tu número.'],
    en: ['Where do I put the decimal point?', 'Read the number from left to right and find the first non-zero digit.', 'The number that multiplies the power of 10 must be at least 1 and less than 10. Where does the decimal point need to go?', 'Try a different number: in 0.0074, the first non-zero digit is 7, so the part before the power of 10 is 7.4. Now try this with your number.'],
  },
  exponent: {
    ca: ['Com trobo l’exponent i el signe?', 'Marca on era la coma al principi. Si el nombre és enter, imagina-la just després de l’última xifra.', 'Compta les posicions que ha recorregut la coma. Aquest nombre és el valor absolut de l’exponent.', 'Quan escrius un nombre en notació científica, els salts cap a l’esquerra donen signe positiu i els salts cap a la dreta, negatiu. Si no has fet cap salt, quin exponent et cal?'],
    es: ['¿Cómo calculo el exponente y su signo?', 'Marca dónde estaba la coma al principio. Si el número es entero, imagínala justo después de la última cifra.', 'Cuenta las posiciones que ha recorrido la coma. Ese número es el valor absoluto del exponente.', 'Al escribir un número en notación científica, los saltos hacia la izquierda dan signo positivo y los saltos hacia la derecha, negativo. Si no has hecho ningún salto, ¿qué exponente necesitas?'],
    en: ['How do I find the exponent and its sign?', 'Mark where the decimal point started. For a whole number, imagine it just after the last digit.', 'Count how many places the point moved. This gives you the size of the exponent, without its sign.', 'When converting to scientific notation, moves to the left give a positive exponent and moves to the right give a negative one. What exponent do you need if the point did not move?'],
  },
  expand: {
    ca: ['Com torno al nombre decimal?', 'Mira el signe de l’exponent. Multiplicar per aquesta potència de 10 farà el nombre més gran o més petit?', 'Un exponent positiu mou la coma cap a la dreta. Un de negatiu la mou cap a l’esquerra. El valor absolut indica quantes posicions.', 'Si el nombre s’acaba abans que els salts, omple les posicions que falten amb zeros. Torna a llegir el resultat i comprova si s’ha fet més gran o més petit, com esperaves.'],
    es: ['¿Cómo vuelvo al número decimal?', 'Mira el signo del exponente. ¿Multiplicar por esta potencia de 10 hará el número mayor o menor?', 'Un exponente positivo mueve la coma hacia la derecha. Uno negativo la mueve hacia la izquierda. El valor absoluto indica cuántas posiciones.', 'Si se acaban las cifras antes de completar los saltos, rellena las posiciones que faltan con ceros. Comprueba si el número se ha hecho mayor o menor, como esperabas.'],
    en: ['How do I write it as a decimal?', 'Look at the sign of the exponent. Will multiplying by this power of 10 make the number larger or smaller?', 'A positive exponent moves the point to the right. A negative one moves it to the left. The size of the exponent tells you how many places.', 'If you run out of digits before finishing the moves, fill the empty places with zeros. Check that the number is larger or smaller as you predicted.'],
  },
  repair: {
    ca: ['Ja tinc un exponent. Com l’ajusto?', 'Parteix de l’exponent que et dona l’exercici. Ha de canviar quan mous la coma. Per què?', 'Cada salt de la coma cap a l’esquerra divideix el primer factor per 10. Què has de fer a l’exponent perquè el producte mantingui el mateix valor?', 'Suma 1 a l’exponent per cada salt cap a l’esquerra i resta’n 1 per cada salt cap a la dreta. Comprova que el primer factor ha quedat entre 1 i 10, sense arribar a 10.'],
    es: ['Ya tengo un exponente. ¿Cómo lo ajusto?', 'Parte del exponente que te da el ejercicio. Tiene que cambiar al mover la coma. ¿Por qué?', 'Cada salto de la coma hacia la izquierda divide el primer factor por 10. ¿Qué debes hacer con el exponente para que el producto conserve su valor?', 'Suma 1 al exponente por cada salto hacia la izquierda y resta 1 por cada salto hacia la derecha. Comprueba que el primer factor ha quedado entre 1 y 10, sin llegar a 10.'],
    en: ['I already have an exponent. How do I adjust it?', 'Start with the exponent given in the question. It has to change when you move the point. Why?', 'Each move to the left divides the first factor by 10. How should the exponent change to keep the value of the product the same?', 'Add 1 to the exponent for each move left and subtract 1 for each move right. Check that the first factor is at least 1 and less than 10.'],
  },
};

const phaseTopics = {
  graphs: {
    ca: ['Llegir una gràfica de canvi d’estat', 'Quina magnitud i quina unitat hi ha a cada eix? Busca un tram inclinat i un d’horitzontal.', 'Al tram horitzontal, què canvia i què es manté constant? Fixa’t en la temperatura i en el temps per separat.', 'Si es continua aportant energia durant el tram horitzontal, compara l’estat de la substància just abans i just després del tram. Què et permet inferir?'],
    es: ['Leer una gráfica de cambio de estado', '¿Qué magnitud y qué unidad hay en cada eje? Busca un tramo inclinado y uno horizontal.', 'En el tramo horizontal, ¿qué cambia y qué se mantiene constante? Fíjate en la temperatura y en el tiempo por separado.', 'Si se sigue aportando energía durante el tramo horizontal, compara el estado de la sustancia justo antes y justo después del tramo. ¿Qué puedes deducir?'],
    en: ['Read a phase-change graph', 'What quantity and unit are on each axis? Find a sloping section and a flat section.', 'On the flat section, what changes and what stays the same? Look at temperature and time separately.', 'If energy is still being transferred to the substance, compare its state just before and just after the flat section. What can you infer?'],
  },
  particles: {
    ca: ['Explicar el moviment de les partícules', 'Compara com estan de juntes les partícules i com es poden moure. Què canviaria del teu dibuix en passar d’un estat a un altre?', 'Imagina un líquid i un gas en recipients: les partícules poden desplaçar-se en tots dos casos. Què és diferent en la separació entre elles?', 'Posa a prova la teva explicació. Com relacionaries el moviment i la separació amb la forma o el volum que observes?'],
    es: ['Explicar el movimiento de las partículas', 'Compara lo juntas que están las partículas y cómo pueden moverse. ¿Qué cambiaría en tu dibujo al pasar de un estado a otro?', 'Imagina un líquido y un gas en recipientes: las partículas pueden desplazarse en ambos casos. ¿Qué diferencia hay en la separación entre ellas?', 'Pon a prueba tu explicación. ¿Cómo relacionarías el movimiento y la separación con la forma o el volumen que observas?'],
    en: ['Explain how particles move', 'Compare how close the particles are and how they can move. What would change in your drawing from one state to another?', 'Imagine a liquid and a gas in containers. Particles can move from place to place in both. How does the distance between particles differ?', 'Test your explanation. How could you link particle movement and spacing to the shape or volume you observe?'],
  },
  hypothesis: {
    ca: ['Formular una hipòtesi amb el simulador', 'Tria dues substàncies del menú. Què podries mesurar per saber si es fonen a la mateixa temperatura?', 'Escriu «Si canvio la substància de… a…, espero que… perquè…». On buscaràs la temperatura de fusió a cadascuna de les gràfiques?', 'Fes un assaig amb cada substància i anota la temperatura del tram de fusió en tots dos casos. Quina dada dona suport a la teva hipòtesi o et faria revisar-la?'],
    es: ['Formular una hipótesis con el simulador', 'Elige dos sustancias del menú. ¿Qué podrías medir para saber si se funden a la misma temperatura?', 'Escribe «Si cambio la sustancia de… a…, espero que… porque…». ¿Dónde buscarás la temperatura de fusión en cada gráfica?', 'Haz un ensayo con cada sustancia y anota la temperatura del tramo de fusión en ambos casos. ¿Qué dato apoya tu hipótesis o te haría revisarla?'],
    en: ['Make a hypothesis using the simulator', 'Choose two substances from the menu. What could you measure to tell whether they melt at the same temperature?', 'Write “If I change the substance from… to…, I expect… because…”. Where on each graph will you look for the melting temperature?', 'Run a trial with each substance and record the temperature during melting. Which result supports your hypothesis or would make you revise it?'],
  },
  changes: {
    ca: ['Identificar un canvi d’estat', 'Quin és l’estat inicial i quin és el final? Dibuixa una fletxa entre tots dos amb el sentit del canvi.', 'Compara el procés que observes amb el procés invers. En quin sentit es transfereix energia a la substància i en quin se’n transfereix cap enfora?', 'Si el canvi és de líquid a gas, fixa’t en on passa: només a la superfície o també a l’interior del líquid? Quina observació et permet distingir-los?'],
    es: ['Identificar un cambio de estado', '¿Cuál es el estado inicial y cuál es el final? Dibuja una flecha entre ambos en la dirección del cambio.', 'Compara el proceso que observas con el inverso. ¿En qué dirección se transfiere energía a la sustancia y en cuál se transfiere hacia fuera?', 'Si el cambio es de líquido a gas, fíjate en dónde ocurre: ¿solo en la superficie o también dentro del líquido? ¿Qué observación te permite distinguirlos?'],
    en: ['Identify a change of state', 'What are the starting and final states? Draw an arrow between them in the direction of the change.', 'Compare this process with the reverse process. In which direction is energy transferred to the substance, and in which direction is it transferred away?', 'If liquid becomes gas, look at where it happens. Is it only at the surface, or also inside the liquid? What observation helps you tell them apart?'],
  },
};

export function topicsForPage() {
  const phaseLesson = '/materials/2n-eso/estats-agregacio/';
  const path = location.pathname;
  if (/\/(?:materials\/2n-eso|jocs)\/notacio-cientifica\/(?:index\.html)?$/.test(path)) return notationTopics;
  if (!path.endsWith(phaseLesson) && !path.endsWith(`${phaseLesson}index.html`)) return generalTopics;

  const anchor = location.hash.slice(1);
  const section = document.getElementById(anchor)?.closest('main > section');
  const current = section?.dataset.subpage || section?.id || new URLSearchParams(location.search).get('apartat');
  const suggested = {
    'grafiques-canvis': 'graphs', 'simulacio-canvis': 'hypothesis', 'exemple-etanol': 'graphs',
    canvis: 'changes', reptes: 'changes', teoria: 'particles', estats: 'particles', justificacio: 'particles',
  }[current];
  if (suggested && Object.hasOwn(phaseTopics, suggested)) {
    return { [suggested]: phaseTopics[suggested], ...phaseTopics };
  }
  return phaseTopics;
}
