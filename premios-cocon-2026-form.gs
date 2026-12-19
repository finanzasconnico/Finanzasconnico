// Premios Cocón 2026: crea la encuesta en Google Forms con un clic.
// 1. Entrá a https://script.google.com desde la compu y tocá "Proyecto nuevo".
// 2. Borrá lo que aparece, pegá todo este archivo y tocá "Ejecutar" (▶).
// 3. Aceptá los permisos. En "Registro de ejecución" aparece el link para mandar al grupo.

function crearPremiosCocon() {
  var amigos = [
    'Bauti Possi', 'Faraón Fernández', 'Fede Iceta', 'Felix Argonz', 'Fran Folino',
    'Fran Palmero', 'Fran Simon', 'Franco Larocca', 'Iñaki Elhaiek', 'Joaco',
    'Lucas Sommer', 'Manolo', 'Nico Bustamante', 'Pit Boselli',
    'Santi del Casal Rumpel', 'Santi Dodero', 'Tom Kasdorf', 'Tomy Schumacher'
  ];

  var puestos = [
    ['🏆 MVP del año', 'El que la rompió en 2026'],
    ['🧠 El responsable', 'El que organiza todo y salva las juntadas'],
    ['🌀 El wildcard', 'El más impredecible, nunca sabés con qué sale'],
    ['🍻 El último en irse de la previa', ''],
    ['⏰ El que siempre llega tarde', ''],
    ['👻 Desaparecido del año', 'El que más clavó'],
    ['📱 El que más escribe en el grupo', ''],
    ['🙈 El que más clava el visto', ''],
    ['💘 Novela del año', 'Vida amorosa más intensa'],
    ['😂 El más gracioso', ''],
    ['⚽ El más fanático del Mundial', ''],
    ['🔁 2026 is the new 2016', 'El que menos cambió'],
    ['🔮 Más probable que haga algo loco en 2027', ''],
    ['🫶 Mejor amigo del año', '']
  ];

  var form = FormApp.create('🏆 Premios Cocón 2026');
  form.setDescription('Votá un ganador por cada puesto. Tarda 1 minuto. Los resultados se revelan en la juntada de fin de año.');
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('¡Voto registrado! Nos vemos en la entrega de premios 🏆');

  form.addListItem()
    .setTitle('¿Quién sos?')
    .setHelpText('Para que nadie vote dos veces. Tus votos no se muestran con tu nombre en el grupo.')
    .setChoiceValues(amigos)
    .setRequired(true);

  puestos.forEach(function (p) {
    form.addMultipleChoiceItem()
      .setTitle(p[0])
      .setHelpText(p[1])
      .setChoiceValues(amigos)
      .setRequired(true);
  });

  form.addParagraphTextItem()
    .setTitle('💬 Frase del año')
    .setHelpText('Escribí la frase y quién la dijo (opcional)')
    .setRequired(false);

  // Las respuestas van al Sheets que ya está creado
  form.setDestination(FormApp.DestinationType.SPREADSHEET, '1KgzaxU3JfyN7Byx2-lA3ob7hf10NeDD5CxSgcowKuyI');

  Logger.log('LINK PARA VOTAR (mandalo al grupo): ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('Editar la encuesta: ' + form.getEditUrl());
}
