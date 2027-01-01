import { localize } from './locale.js';

export const copy = {
  damp: localize('Umido', 'Damp'),
  dry: localize('Asciutto', 'Dry'),
  east: localize('Levante', 'East'),
  west: localize('Ponente', 'West'),
  register: localize('Registro', 'Register'),
  almanac: localize('Almanacco', 'Almanac'),
  die: localize('Dado', 'Die'),
  surprise: localize('Sorpresa', 'Surprise'),
  distance: localize('Distanza', 'Distance'),
  sum: localize('Somma F', 'Sum F'),

  credenzaTitle: localize('Il prezzo di una credenza', 'The price of a belief'),
  credenzaControl: localize('Probabilità data all’umido', 'Probability given to damp'),
  credenzaIntro: localize(
    'La lampada del deposito è accesa. Chi si ferma su una credenza diversa da quella di Bayes paga la distanza, oltre alla sorpresa.',
    'The lamp of the depot is lit. Whoever stops at a belief other than that of Bayes pays the distance as well as the surprise.',
  ),
  credenzaQuestion: localize(
    'Quale credenza costa meno, dopo aver visto la lampada?',
    'Which belief costs least once the lamp has been seen?',
  ),
  credenzaInstructions: localize(
    'Porta la probabilità dal 50% al 75%, poi al 100%.',
    'Bring the probability from 50% to 75%, then to 100%.',
  ),
  credenzaMath: localize(
    'La lampada si accende con probabilità 3/4 se l’aria è umida e 1/4 se è asciutta. I due stati partono alla pari.',
    'The lamp lights with probability 3/4 if the air is damp and 1/4 if it is dry. The two states start level.',
  ),
  credenzaPrompt: localize(
    'Quanto vale F quando la credenza è quella di Bayes?',
    'What is F when the belief is that of Bayes?',
  ),
  credenzaAnswers: localize(
    ['Zero', 'La sorpresa', 'La distanza'],
    ['Zero', 'The surprise', 'The distance'],
  ),
  credenzaExplanation: localize(
    'La distanza si annulla e resta la sorpresa, che nessuna credenza può abbassare.',
    'The distance vanishes and the surprise is left, which no belief can lower.',
  ),
  readTheLamp: localize('Leggi la lampada', 'Read the lamp'),
  readTheLampBody: localize(
    'La lampada si accende un giorno su due, e la sorpresa vale un bit. La regola di Bayes porta la probabilità dell’umido a tre quarti.',
    'The lamp lights one day in two, and the surprise is worth one bit. Bayes’s rule raises the probability of damp to three quarters.',
  ),
  afterBayes: localize('Probabilità secondo Bayes', 'Probability according to Bayes'),
  surpriseOneBit: localize('P(accesa) = 1/2 · sorpresa 1 bit', 'P(lit) = 1/2 · surprise 1 bit'),
  chooseABelief: localize('Scegli una credenza', 'Choose a belief'),
  chooseABeliefBody: localize(
    'La guardiana può fermarsi altrove. La divergenza misura quanto se ne sia allontanata.',
    'The keeper may stop elsewhere. The divergence measures how far away she has gone.',
  ),
  keepersBelief: localize('Credenza della guardiana', 'The keeper’s belief'),
  distanceIs: localize('Distanza ', 'Distance '),
  addTheTwoCosts: localize('Somma i due costi', 'Add the two costs'),
  addTheTwoCostsBody: localize(
    'Cambiando credenza cambia la distanza. La sorpresa resta un bit.',
    'A change of belief changes the distance. The surprise stays at one bit.',
  ),
  costsInBits: localize('Costi in bit', 'Costs in bits'),
  changeTheObservation: localize('Cambia l’osservazione', 'Change the observation'),
  changeTheObservationBody: localize(
    'La guardiana si aspetta una stanza asciutta sette volte su otto. Accendendo la stufa fa sì che l’igrometro lo confermi.',
    'The keeper expects a dry room seven times out of eight. By lighting the stove she makes the hygrometer confirm it.',
  ),
  surpriseOfReading: localize('Sorpresa della lettura', 'Surprise of the reading'),
  savedByTheStove: localize('Risparmio della stufa 2,807 bit', 'Saved by the stove 2.807 bits'),

  reading: localize('Lettura', 'Reading'),
  notebook: localize('Quaderno', 'Notebook'),
  pareteTitle: localize('L’aria e il quaderno', 'The air and the notebook'),
  pareteControl: localize('Errore dell’igrometro', 'Error of the hygrometer'),
  pareteIntro: localize(
    'L’aria muove l’igrometro e la guardiana copia la lettura. Fra l’aria e il quaderno non vi è altro passaggio.',
    'The air moves the hygrometer and the keeper copies the reading. There is no other passage between the air and the notebook.',
  ),
  pareteQuestion: localize(
    'Che cosa sa il quaderno dell’aria, oltre alla lettura?',
    'What does the notebook know of the air beyond the reading?',
  ),
  pareteInstructions: localize(
    'Porta l’errore dal 10% allo 0%, poi al 50%.',
    'Bring the error from 10% to 0%, then to 50%.',
  ),
  pareteMath: localize(
    'Aria umida metà dei giorni. La trascrizione sbaglia una volta su dieci, qualunque sia la lettura.',
    'Damp air on half the days. The transcription is wrong once in ten, whatever the reading.',
  ),
  paretePrompt: localize(
    'Se la lettura è nota, quanti bit dell’aria aggiunge il quaderno?',
    'If the reading is known, how many bits about the air does the notebook add?',
  ),
  pareteMiddle: localize('0,320', '0.320'),
  pareteExplanation: localize(
    'Il quaderno dipende soltanto dalla lettura. Tenendola ferma resta il caso della trascrizione, che dell’aria ignora tutto.',
    'The notebook depends on the reading alone. For a given reading the only uncertainty is the copying error, which is independent of the air.',
  ),
  readTheHygrometer: localize('Leggi l’igrometro', 'Read the hygrometer'),
  readTheHygrometerBody: localize(
    'La lettura è una copia imperfetta dell’aria. La barra mostra quante volte le due concordano.',
    'The reading is an imperfect copy of the air. The bar shows how often the two agree.',
  ),
  copyTheReading: localize('Copia nel quaderno', 'Copy into the notebook'),
  copyTheReadingBody: localize(
    'La seconda copia aggiunge i propri errori ai primi. Due errori insieme si annullano.',
    'The second copy adds its own errors to the first. Two errors together cancel out.',
  ),
  agreesWithAir: localize('Concorda con l’aria', 'Agrees with the air'),
  informationOnAir: localize('Informazione sull’aria ', 'Information about the air '),
  holdTheReading: localize('Tieni ferma la lettura', 'Hold the reading still'),
  holdTheReadingBody: localize(
    'Si guardano le sole mattine con lettura «umido». La probabilità di scrivere «umido» è la stessa con le due arie.',
    'Look only at mornings when the reading is “damp”. The probability of writing “damp” is the same whether the air is damp or dry.',
  ),
  writesDamp: localize('Scrive «umido» dopo «umido»', 'Writes “damp” after “damp”'),
  dampAir: localize('Aria umida', 'Damp air'),
  dryAir: localize('Aria asciutta', 'Dry air'),
  nothingLeft: localize('I(X; M ∣ S) = 0 bit', 'I(X; M ∣ S) = 0 bits'),
  compareTheThree: localize('Confronta i tre conti', 'Compare the three accounts'),
  compareTheThreeBody: localize(
    'Cambiando igrometro variano i primi due. Il terzo resta a zero, perché la lettura copre l’aria.',
    'With a different hygrometer the first two vary. The third stays at zero, because the reading covers the air.',
  ),
  beyondReading: localize('Oltre la lettura', 'Beyond it'),

  omeostasiTitle: localize('La stufa e le settimane', 'The stove and the weeks'),
  omeostasiControl: localize('Stufa', 'Stove'),
  stoveChoices: localize(
    ['Spenta', 'Accesa una volta su due', 'Accesa sempre'],
    ['Unlit', 'Lit half the time', 'Always lit'],
  ),
  omeostasiIntro: localize(
    'Se la stanza è asciutta, l’umidità entra una notte su sette. La stufa si usa nelle mattine umide.',
    'If the room is dry, damp enters one night in seven. The stove is used on damp mornings.',
  ),
  omeostasiQuestion: localize(
    'Quanto costa in media una mattina?',
    'What does a morning cost on average?',
  ),
  omeostasiInstructions: localize(
    'Confronta le tre regole. Accendendo la stufa una mattina umida su due la stanza si asciuga con probabilità 1/2 + (1/2)(1/7) = 4/7.',
    'Compare the three rules. Lighting the stove on half the damp mornings gives a probability of drying of 1/2 + (1/2)(1/7) = 4/7.',
  ),
  omeostasiMath: localize(
    'Si parte da una stanza asciutta. La previsione della guardiana è 7/8 per «asciutto» e 1/8 per «umido».',
    'One starts from a dry room. The keeper’s prediction is 7/8 for “dry” and 1/8 for “damp”.',
  ),
  omeostasiPrompt: localize(
    'Quando la previsione coincide con le frequenze, a che cosa si riduce la sorpresa media?',
    'When the prediction coincides with the frequencies, what does the mean surprise reduce to?',
  ),
  omeostasiAnswers: localize(
    ['A zero', 'All’entropia', 'Alla distanza'],
    ['To zero', 'To the entropy', 'To the distance'],
  ),
  omeostasiExplanation: localize(
    'La distanza si annulla e resta l’entropia delle letture, 0,544 bit con una mattina umida su otto.',
    'The distance vanishes and the entropy of the readings is left, 0.544 bits with one damp morning in eight.',
  ),
  nightlyChanges: localize('Da una mattina alla successiva', 'From one morning to the next'),
  nightlyChangesBody: localize(
    'La prima barra dà la probabilità di passare dall’asciutto all’umido, la seconda quella del passaggio inverso. Soltanto la seconda dipende dalla stufa.',
    'The first bar gives the probability of going from dry to damp, the second that of the reverse change. Only the second depends on the stove.',
  ),
  becomesDamp: localize('Si inumidisce', 'Gets damp'),
  becomesDry: localize('Si asciuga', 'Dries'),
  probabilityPerNight: localize('Probabilità per notte', 'Probability per night'),
  longRunDamp: localize('A regime mattine umide ', 'Damp mornings in the long run '),
  threeWeeks: localize('Tre settimane', 'Three weeks'),
  threeWeeksBody: localize(
    'La probabilità di una mattina umida, a partire da una stanza asciutta. La linea ferma è la previsione.',
    'The probability of a damp morning, starting from a dry room. The still line is the prediction.',
  ),
  dampMornings: localize('Mattine umide', 'Damp mornings'),
  prediction: localize('Previsione', 'Prediction'),
  meanSurprise: localize('La sorpresa media', 'The mean surprise'),
  meanSurpriseBody: localize(
    'L’entropia dice quanto la stanza varia, la distanza quanto si scosta dalla previsione.',
    'The entropy says how much the room varies, the distance how far it departs from the prediction.',
  ),
  entropyShort: localize('Entropia', 'Entropy'),
  meanShort: localize('Media', 'Mean'),

  indizioTitle: localize('La prima tappa', 'The first stage'),
  indizioControl: localize('Fiducia nel molo di levante', 'Confidence in the east quay'),
  indizioIntro: localize(
    'Due tappe al giorno e un nastro in uno dei due depositi. Il registro dice quale, e costa una tappa.',
    'Two stages a day and a tape in one of the two depots. The register says which, and costs a stage.',
  ),
  indizioQuestion: localize(
    'Quando conviene passare prima dal registro?',
    'When is it better to go to the register first?',
  ),
  indizioInstructions: localize(
    'Porta la fiducia dal 50% al 75%, poi al 100%.',
    'Raise confidence from 50% to 75%, then to 100%.',
  ),
  indizioMath: localize(
    'Una pagina copiata vale 3 bit, una tappa perduta −3, la casa del custode zero. H è l’entropia di una scelta fra due.',
    'A copied page is worth 3 bits, a lost stage −3, the custodian’s house zero. H is the entropy of a choice between two.',
  ),
  indizioPrompt: localize(
    'Con una fiducia del 70% quale prima tappa conviene?',
    'At 70% confidence, which first stage is better?',
  ),
  indizioAnswers: localize(['Levante', 'Registro', 'Ponente'], ['East', 'Register', 'West']),
  indizioExplanation: localize(
    'Levante rende in media 6 · 0,4 = 2,4 bit, il registro 3. L’informazione è la stessa per tutti e due.',
    'East yields on average 6 · 0.4 = 2.4 bits, the register 3. The information is the same for both.',
  ),
  whatEachTeaches: localize('Che cosa insegna', 'What each teaches'),
  whatEachTeachesBody: localize(
    'Aprire un deposito rivela anche che cosa ci sia nell’altro. Le tre tappe insegnano la stessa quantità.',
    'Opening one depot also reveals what is in the other. The three stages teach the same amount.',
  ),
  informationInBits: localize('Informazione attesa in bit', 'Expected information in bits'),
  doubtLeft: localize('Dubbio prima di partire ', 'Doubt before leaving '),
  whatEachYields: localize('Che cosa rende', 'What each yields'),
  whatEachYieldsBody: localize(
    'Chi entra in un deposito vi resta per due tappe. Dal registro si passa al deposito giusto, e resta una tappa buona.',
    'Whoever enters a depot stays there for two stages. From the register one goes to the right depot, and one good stage is left.',
  ),
  meanPreference: localize('Preferenza media in bit', 'Mean preference in bits'),
  addTheTwo: localize('Somma le due parti', 'Add the two parts'),
  addTheTwoBody: localize(
    'Confronta i valori delle tre prime tappe. Sottraendo a tutte l’informazione, l’ordine non cambia.',
    'Compare the values of the three possible first stages. Subtracting the information from all three leaves the order unchanged.',
  ),
  informationAndPreference: localize('Informazione più preferenza', 'Information plus preference'),
  firstStage: localize('Prima tappa · ', 'First stage · '),
  level: localize('levante e registro alla pari', 'east and register level'),

  almanaccoTitle: localize('Due messaggere', 'Two messengers'),
  almanaccoControl: localize('Valore di una pagina in bit', 'Value of a page in bits'),
  almanaccoIntro: localize(
    'Le due messaggere non sanno dove sia il nastro. La prima conta informazione e preferenza, la seconda la sola preferenza.',
    'The two messengers do not know where the tape is. The first counts information and preference, the second preference alone.',
  ),
  almanaccoQuestion: localize(
    'Quando la curiosità allontana dal compito?',
    'When does curiosity lead away from the task?',
  ),
  almanaccoInstructions: localize(
    'Porta il valore di una pagina da 3 a 5 bit.',
    'Bring the value of a page from 3 to 5 bits.',
  ),
  almanaccoMath: localize(
    'L’almanacco indica una data fra trenta equiprobabili, log₂ 30 ≈ 4,907 bit. Al termine della prima tappa resta tempo per un deposito solo.',
    'The almanac gives one of thirty equally likely dates, log₂ 30 ≈ 4.907 bits. At the end of the first stage there is time for one depot only.',
  ),
  almanaccoPrompt: localize(
    'Un dado equo ha 2,585 bit di entropia. Quanti ne insegna sul nastro e sulla data?',
    'A fair die has 2.585 bits of entropy. How many does it teach about the tape and the date?',
  ),
  almanaccoAnswers: localize(['Nessuno', '1', '2,585'], ['None', '1', '2.585']),
  almanaccoExplanation: localize(
    'Il lancio non dipende né dal luogo del nastro né dalla data. Tutta la sua entropia è ambiguità.',
    'The throw depends neither on the place of the tape nor on the date. All its entropy is ambiguity.',
  ),
  whatOneLearns: localize('Che cosa si impara', 'What one learns'),
  whatOneLearnsBody: localize(
    'Il registro dice dove sia il nastro, l’almanacco quando sia piovuto. Il dado è imprevedibile e non dice nulla.',
    'The register says where the tape is, the almanac when it rained. The die is unpredictable and says nothing.',
  ),
  firstStageInformation: localize(
    'Informazione della prima tappa',
    'Information of the first stage',
  ),
  noInformation: localize(
    'Dado · entropia 2,585 bit, tutta ambiguità',
    'Die · entropy 2.585 bits, all ambiguity',
  ),
  whatTheDayYields: localize('Che cosa rende la giornata', 'What the day yields'),
  whatTheDayYieldsBody: localize(
    'Soltanto il registro assicura una pagina. Dopo l’almanacco o il dado si sceglie un deposito alla cieca.',
    'Only the register ensures a page. After the almanac or the die a depot is chosen blindly.',
  ),
  theCuriousOne: localize('La messaggera curiosa', 'The curious messenger'),
  theCuriousOneBody: localize(
    'Somma i bit imparati nelle due tappe e la preferenza. Il deposito aperto alla cieca insegna anch’esso un bit.',
    'She adds the bits learned in the two stages and the preference. The depot opened blindly also teaches a bit.',
  ),
  theOtherOne: localize('L’altra messaggera', 'The other messenger'),
  theOtherOneBody: localize(
    'Conta soltanto la preferenza media e passa dal registro qualunque sia il valore di una pagina.',
    'She counts only the mean preference and goes to the register whatever a page is worth.',
  ),
  curiousShort: localize('Curiosa', 'Curious'),
  otherShort: localize('Altra', 'Other'),
  choosesCurious: localize('Curiosa · ', 'Curious · '),
  choosesOther: localize(' · Altra · ', ' · Other · '),

  abitudineTitle: localize('Il conto delle mattine', 'The count of the mornings'),
  abitudineControl: localize(
    'Mattine uguali prima del cambiamento',
    'Mornings in the east before the change',
  ),
  abitudineIntro: localize(
    'La messaggera conta dove ha trovato i nastri e smette di leggere il registro quando la fiducia supera tre quarti.',
    'The messenger counts where she has found the tapes and stops reading the register when her confidence exceeds three quarters.',
  ),
  abitudineQuestion: localize(
    'Quanto costa un’abitudine quando il mondo cambia?',
    'What does a habit cost when the world changes?',
  ),
  abitudineInstructions: localize(
    'Confronta 16, 32 e 48 mattine uguali.',
    'Compare runs of 16, 32 and 48 mornings in the east.',
  ),
  abitudineMath: localize(
    'Si parte da 8 nastri immaginati per parte. A tre quarti esatti la messaggera consulta ancora il registro.',
    'One starts from 8 imagined tapes on each side. At exactly three quarters the messenger still consults the register.',
  ),
  abitudinePrompt: localize(
    'Dopo 40 mattine uguali quanti viaggi a vuoto seguono il cambiamento?',
    'After 40 mornings in the east, how many wasted journeys follow the change?',
  ),
  abitudineExplanation: localize(
    'Il conto è 48 a 8. Occorre che 48 sia al più tre quarti del totale, e il totale deve salire da 56 a 64.',
    'The count is 48 to 8. For 48 to be at most three quarters of the total, the total must rise from 56 to 64.',
  ),
  startLevel: localize('Parti alla pari', 'Start level'),
  startLevelBody: localize(
    'Otto nastri immaginati a levante e otto a ponente. La fiducia è un mezzo, e il registro conviene.',
    'Eight imagined tapes to the east and eight to the west. Confidence is one half, and the register is better.',
  ),
  countTheMornings: localize('Conta le mattine', 'Count the mornings'),
  countTheMorningsBody: localize(
    'Ogni nastro trovato a levante aggiunge uno al suo conto.',
    'Every tape found to the east adds one to its count.',
  ),
  confidence: localize('Fiducia ', 'Confidence '),
  readsTheRegister: localize(' · consulta il registro', ' · consults the register'),
  goesStraight: localize(' · va dritta a levante', ' · goes straight east'),
  tapesMove: localize('I nastri si spostano', 'The tapes move'),
  tapesMoveBody: localize(
    'Da oggi sono tutti a ponente. La messaggera insiste col levante soltanto finché la fiducia supera i tre quarti.',
    'From today they are all to the west. The messenger persists with the east only while her confidence exceeds three quarters.',
  ),
  wastedJourneys: localize('Viaggi a vuoto ', 'Wasted journeys '),
  followTheConfidence: localize('Segui la fiducia', 'Follow the confidence'),
  followTheConfidenceBody: localize(
    'La salita e la discesa seguono lo stesso conto. Più la salita è stata lunga, più lento è il ritorno.',
    'The climb and the descent follow the same count. The longer the climb, the slower the return.',
  ),
  confidenceInEast: localize('Fiducia nel levante', 'Confidence in the east'),
  confidenceShort: localize('Fiducia', 'Confidence'),
  threshold: localize('Soglia', 'Threshold'),
};
