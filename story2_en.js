// Not One Iota — Case II: Constantinople 379–381. Script and data (English).
window.STORY2_EN = (function () {
const C = {
  KOSMA: { n: 'Cosmas', p: 'kosma' },
  GRIGORIJE: { n: 'Gregory the Theologian', p: 'grigorije' },
  OLIMPIJADA: { n: 'Olympias', p: 'olimpijada' },
  EVAGRIJE: { n: 'Deacon Evagrius', p: 'evagrije' },
  MELETIJE: { n: 'Meletius of Antioch', p: 'meletije' },
  GNISKI: { n: 'Gregory of Nyssa', p: 'grigorije_niski' },
  TEODOSIJE: { n: 'Emperor Theodosius', p: 'teodosije' },
  DEMOFIL: { n: 'Demophilus', p: 'demofil' },
  ELEVSIJE: { n: 'Eleusius of Cyzicus', p: 'elevsije' },
  EVNOMIJANAC: { n: 'A disciple of Eunomius', p: 'evnomijanac' },
  MAKSIM: { n: 'Maximus', p: 'maksim' },
  IRINA: { n: 'Irene', p: 'irina' },
  PEKAR: { n: 'Nikon the baker', p: 'pekar' },
  TEODOR: { n: 'Theodore', p: 'teodor' },
  NIL: { n: 'Elder Nilus', p: 'starac_nil' },
  JOVAN: { n: 'John the Chronographer', p: 'jovan', f: 'r' },
  NEKTARIJE: { n: 'Nectarius', p: 'nektarije' },
  EPISKOP: { n: 'A bishop', p: null },
  EGIPCANIN: { n: 'An Egyptian bishop', p: null },
  MORNAR: { n: 'The helmsman', p: null },
  GLAS: { n: 'A voice from the crowd', p: null },
};

const EV = {
  e1: { i: 'kamen', n: 'A stone from the Easter vigil', d: 'A stone that flew through the window of the Anastasia on Easter night. Cosmas kept it.' },
  e2: { i: 'apologija', n: 'The “Apology” of Eunomius', d: 'Eunomius: “God is unbegottenness (ἀγεννησία). This is not His attribute, but His very essence.”' },
  e3: { i: 'kodeks', n: 'Exodus 33:20–23', d: '“You cannot see my face… You shall see my back, but my face shall not be seen.” So God answers Moses.' },
  e4: { i: 'tablica', n: 'The question about the ant', d: 'From Gregory, bishop of Nyssa, Basil’s brother: “Do you know the essence of an ant? If you do not know even an ant, how do you boast that you know the essence of God?” (Against Eunomius; also handed down as Basil’s Letter 16.)' },
  e5: { i: 'tablica', n: 'The name “Father”', d: 'Gregory’s note: “Father” is not the name of an essence, nor of an activity, but of a relation (σχέσις) to the Son.' },
  e6: { i: 'kodeks', n: 'John 1:18', d: '“No one has ever seen God. The only-begotten Son, who is in the bosom of the Father, He has made Him known.”' },
  e7: { i: 'kljuc', n: 'The key of the Anastasia', d: 'A bronze key to the chapel door. Father Gregory gave it to Maximus last autumn, “so he may come and pray whenever he likes”.' },
  e8: { i: 'pramen', n: 'A lock of hair and shears', d: 'Found on the floor of a flute player’s house: cut curls of long philosopher’s hair, and a pair of shears.' },
  e9: { i: 'pismo_egipat', n: 'A letter with a ship seal', d: 'A letter from Maximus to Alexandria, never sent. He asks that “the brethren come quietly, before Gregory grows strong”.' },
  e10: { i: 'kodeks', n: 'John 15:26', d: '“But when the Comforter comes, whom I shall send to you from the Father, the Spirit of truth, who proceeds from the Father…”' },
  e11: { i: 'krstionica', n: 'The baptismal formula', d: '“Go and teach all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.” (Matthew 28:19)' },
  e12: { i: 'kodeks', n: 'Acts 5:3–4', d: 'Peter to Ananias: “Why has Satan filled your heart to lie to the Holy Spirit?… You have not lied to men, but to God.”' },
  e13: { i: 'diptih', n: 'The doxology with the Spirit', d: 'In Caesarea Basil ended the prayer: “Glory to the Father with the Son, with the Holy Spirit.” He was accused of novelty for it.' },
  e14: { i: 'edikt', n: 'The imperial edict from Thessalonica', d: 'Theodosius, February 380: all peoples shall hold the faith which the apostle Peter delivered to the Romans. Whoever does not, let him be called a heretic.' },
};

const TEO = {
  posle: { n: 'After Nicaea', t: `Nicaea did not end the dispute. Emperor Constantius, and after him Valens, supported those who avoided the word “of one essence”. Out of Arianism grew three wings.\n\nThe Homoeans said that the Son is “like” the Father, and nothing more. The Homoiousians said that the Son is “like in essence”, and many of them the Cappadocians would lead to the Nicene faith. The Anomoeans, disciples of Aetius and Eunomius, said openly that the Son is “unlike” the Father.\n\nIn Constantinople all the churches were held by Arians for forty years.`, s: 'Socrates Scholasticus, Church History 2–5' },
  apofatika: { n: 'God is not known in His essence', t: `Eunomius claimed to know God’s essence as well as God does. The Cappadocians answer: God is known, but not in His essence.\n\nGregory says that Moses, entering the cloud, saw only the “back” of God, what is turned from God toward us. Basil writes: “We know our God from His energies (ἐνέργειαι), but we do not claim to approach His essence. His energies come down to us, but His essence remains inaccessible.”\n\nThis is not ignorance, but reverence. A God whom the mind could grasp would be smaller than the mind.`, s: 'Gregory the Theologian, Oration 28; Basil the Great, Letter 234' },
  odnos: { n: '“Father” is the name of a relation', t: `Eunomius says: God is unbegotten, the Son is begotten, therefore they are of different essences.\n\nGregory answers that “Father” is not the name of an essence, nor of an activity, but of a relation (σχέσις): how the Father stands toward the Son. “Unbegotten” is not even that: it only denies a cause, and says how the Father exists (τρόπος ὑπάρξεως, mode of existence), not what God is. Likewise “begotten” says how the Son exists, not that He is of another nature.\n\nAdam was not begotten, and Seth was. Yet both are men.`, s: 'Gregory the Theologian, Oration 29.16; 31.11' },
  ipostas: { n: 'One essence, three hypostases', t: `The Cappadocians distinguished two words that until then had been used almost as one: οὐσία (essence) and ὑπόστασις (hypostasis, personal existence).\n\nEssence is what is common: the Father, the Son and the Spirit are one God. A hypostasis is the One who has that essence in His own unrepeatable way: the Father, the Son, the Holy Spirit. What distinguishes them is called the hypostatic property (ὑποστατικὴ ἰδιότης): the Father is unbegotten, the Son is begotten, the Spirit proceeds. Like three lights that are not divided, but give one light.\n\nSo what at Nicaea looked like a clash of words became clear: neither one God in three masks, nor three gods.`, s: 'Letter 38 (under Basil’s name, probably by Gregory of Nyssa); Basil the Great, Letter 236; Gregory the Theologian, Oration 39.11' },
  osam: { n: 'The eight thoughts', t: `Evagrius, Gregory’s deacon, gathered the experience of the desert fathers into a teaching on eight thoughts (λογισμοί): gluttony, lust, avarice, sadness, anger, acedia (ἀκηδία), vainglory and pride. He wrote it down only later, as a monk in Egypt. Here he has only an inkling of it.\n\nSadness comes when what we hoped for is not fulfilled. Acedia is the “noonday demon”: everything becomes meaningless, and the cell feels cramped. Pride comes last, when the others have been defeated, and ascribes the victory to itself.\n\nEvagrius advises answering a thought with a verse of Scripture, as the Lord answered in the desert. This is ἀντίρρησις, talking back. The East mostly kept the eight thoughts, while the West, from Gregory the Great on, reduced them to seven.`, s: 'Evagrius of Pontus, Praktikos 6–14; Antirrhetikos; John Cassian, Institutes 5–12' },
  sjenka: { n: 'The shadow of Constantine', t: `Since Constantine, the emperor convenes councils and confirms their decisions. Theodosius went further: by the edict from Thessalonica in 380 he prescribed which faith all the peoples of the empire must hold.\n\nThis gave the Church back its churches, but it opened a question that would not close: is the truth true because the emperor confirms it? Gregory received the church from the emperor’s hand, but stepped down from it when he saw bishops fighting for seats, not for the faith.\n\nThe truth does not depend on victory. Nor on defeat.`, s: 'Codex Theodosianus 16.1.2; Gregory the Theologian, On His Own Life' },
  postepeno: { n: 'Gradual revelation', t: `The Pneumatomachians said: Scripture nowhere says openly that the Spirit is God. Gregory answers that God revealed Himself gradually, as eyes grow used to light.\n\nThe Old Testament proclaimed the Father clearly, and the Son more obscurely. The New Testament manifested the Son clearly, and hinted at the divinity of the Spirit. Now the Spirit dwells among us and gives a clearer witness to Himself. Had everything been said at once, the weak would have been crushed under the weight.\n\nSo what is not spelled out in letters is not therefore unknown. The Church knows it from the Spirit by whom she lives.`, s: 'Gregory the Theologian, Oration 31.26–27' },
  ishodjenje: { n: 'Begetting and procession', t: `The Pneumatomachians set a trap: the Spirit is either unbegotten, so we have two Fathers, or begotten, so we have two Sons, or else created.\n\nGregory answers with the word of the Lord Himself: the Spirit “proceeds from the Father” (ἐκπορεύεται, John 15:26). Procession is not begetting, but a third way of existing from the Father. Neither the Son nor the Spirit is lesser for having the Father as cause.\n\nAnd what is procession? Gregory says: you tell me the unbegottenness of the Father, and I will explain to you the begetting of the Son and the procession of the Spirit, and we shall both go mad for prying into the mysteries of God.`, s: 'Gregory the Theologian, Oration 31.7–9' },
  duh_bog: { n: 'The Spirit deifies', t: `As Athanasius defended the Son from salvation, so the Cappadocians defend the Spirit: we are baptized in the name of the Father and of the Son and of the Holy Spirit. If the Spirit is a creature, then we are baptized in the name of a creature.\n\nGregory asks: if the Spirit is of my rank, how can He make me god? And elsewhere: if the Spirit is not God, let Him first become God, and then let Him deify me.\n\nThe conclusion is clear: whoever deifies is not a creature.`, s: 'Gregory the Theologian, Oration 31.4; 31.28; 34.12; Basil the Great, On the Holy Spirit 10' },
  doksologija: { n: 'Glory with the Spirit', t: `In Caesarea Basil ended the prayer: “Glory to the Father with the Son, with the Holy Spirit”, and not only “through the Son, in the Spirit”. He was accused of introducing novelties.\n\nBasil answers that the Church does not glorify creatures. If we glorify the Spirit together with the Father and the Son, then we confess Him equal in honor. It is the same rule the Fathers knew at Nicaea: as the Church prays, so she believes.`, s: 'Basil the Great, On the Holy Spirit 1; 25–27' },
  milost: { n: 'The victor who does not throw stones', t: `When Theodosius handed the churches to the Orthodox, the Arians were driven out of the city and prayed beneath the walls. Many of the Orthodox considered this just revenge for the years of persecution.\n\nGregory was reproached for punishing no one. He answered the Council that the power to take revenge had been revenge enough for him. Christ’s battle, he said, must be fought as Christ fought, the peaceable and meek.\n\nWhoever has been persecuted is tested twice: first in suffering, and then in victory.`, s: 'Gregory the Theologian, Oration 42.13 and 42.23', g: true },
  simvol: { n: 'The Creed of 381', t: `The Second Ecumenical Council completed the Nicene Creed with an article on the Holy Spirit: “And in the Holy Spirit, the Lord, the Giver of Life, who proceeds from the Father, who with the Father and the Son is together worshipped and glorified, who spoke through the prophets.”\n\nΚαὶ εἰς τὸ Πνεῦμα τὸ Ἅγιον, τὸ Κύριον, τὸ ζωοποιόν, τὸ ἐκ τοῦ Πατρὸς ἐκπορευόμενον, τὸ σὺν Πατρὶ καὶ Υἱῷ συμπροσκυνούμενον καὶ συνδοξαζόμενον, τὸ λαλῆσαν διὰ τῶν Προφητῶν.\n\nThe word “God” was not spoken, to leave the door open to the wavering. But everything said of the Spirit is said only of God: He is the Lord, He gives life, we glorify Him with the Father and the Son. Gregory wanted it said openly. The Church said it more quietly, but unmistakably.`, s: 'The Creed of the First and Second Ecumenical Councils', g: true },
  jona: { n: 'Throw me into the sea', t: `When the Egyptian bishops disputed that Gregory could be bishop of Constantinople, he did not defend his seat. He told the Council that he would be like the prophet Jonah: though not to blame for the storm, he gives himself for the saving of the ship.\n\nHe took leave of Constantinople and returned to Nazianzus, where he wrote poems and prayed. For a time he still led the church of Nazianzus, and then withdrew to the family estate at Arianzus. There he died about the year 390. The Church calls him the Theologian, one of only three to whom she has given that name.`, s: 'Gregory the Theologian, Oration 42; On His Own Life' },
};

const MIN = { posle: 'teo/arijanstvo.webp', apofatika: 'teo/apofatika.webp', odnos: 'teo/otac.webp', ipostas: 'teo/tri_svjetla.webp', osam: 'teo/pomisli.webp', sjenka: 'bg/palata.jpg', postepeno: 'bg/cg_sunce.jpg', ishodjenje: 'teo/duh.webp', duh_bog: 'teo/krstenje.webp', doksologija: 'teo/doksologija.webp', milost: 'bg/pred_zidinama.jpg', simvol: 'ui/splash2.jpg', jona: 'bg/cg_oprostaj.jpg' };

const S = {};

S.uvod = [
  { mus: 'uvod' },
  { bg: 'biblioteka', ch: null },
  { cap: 'The Great Lavra, Holy Mountain' },
  { s: 'JOVAN', pos: 'c', t: 'You again, traveler. Good. The lamp is still burning, and the story is not finished.' },
  { s: 'JOVAN', t: 'At Nicaea the Fathers said that the Son is of one essence with the Father. They thought the dispute was over. It was not.' },
  { bg: 'carigrad' },
  { s: 'JOVAN', pos: 'l', t: 'Constantine died, and his son Constantius favored bishops who avoided the word “of one essence”. Athanasius went into exile again and again.' },
  { s: 'JOVAN', t: 'Arianism branched out. Some said the Son is “like” the Father. Others, Aetius and his disciple Eunomius, that He is “unlike”. They were the boldest: they claimed to know God completely.' },
  { teo: 'posle' },
  { s: 'JOVAN', pos: 'r', sym: 'vrana', t: 'In Constantinople, the new capital, all the churches were Arian for forty years. Emperor Valens persecuted the Orthodox until his death at Adrianople in 378.' },
  { s: 'JOVAN', t: 'And then a new question came. If the Son is God, what of the Holy Spirit? Many who had accepted Nicaea would not call the Spirit God. They were called the Pneumatomachians, the fighters against the Spirit.' },
  { s: 'JOVAN', pos: 'c', sym: 'golub', t: 'Three friends from Cappadocia, Basil the Great, his brother Gregory of Nyssa and their companion Gregory of Nazianzus, took this struggle upon themselves. Basil died at the beginning of 379.' },
  { s: 'JOVAN', t: 'That same year the small Orthodox community of Constantinople invited Gregory to be their shepherd. He was sickly, shy, and did not love cities. Still, he came.' },
  { s: 'JOVAN', t: 'These are not acts, traveler. These are the notes of a reader from his little church. His name was Cosmas.' },
  { mus: 'auto' },
  { go: 'prolog' },
];

S.prolog = [
  { bg: 'kareja', ch: null },
  { cap: 'Karyes, Holy Mountain, autumn 1340' },
  { s: 'TEODOR', t: 'Father, I listened to him again. The Calabrian. This time I did not mock him. I only listened.' },
  { s: 'NIL', t: 'And what did he say?' },
  { s: 'TEODOR', t: 'That we can know God only indirectly, from created things, and by what He is not. That even the light on Tabor is created. That the hesychasts, when they say they see God’s light, think they have seen God.' },
  { s: 'TEODOR', t: 'And I was confused, Father. Because that God is not known… the Fathers say that too. Don’t they?' },
  { s: 'NIL', t: 'They do.' },
  { s: 'TEODOR', t: 'Then he is right?' },
  { bg: 'kelija' },
  { n: 'The elder takes a second volume from the shelf, thinner than the first.' },
  { s: 'NIL', t: 'There are no acts here. These are the notes of a reader from Constantinople, from the time of Saint Gregory the Theologian. Read them.' },
  { s: 'NIL', t: 'Gregory fought a man who claimed to know God completely. Your Calabrian claims that nothing brings us to God Himself, only to His created traces. You will see that the truth lies where neither of them is looking.' },
  { s: 'TEODOR', t: 'Where, Father?' },
  { s: 'NIL', t: 'One page a day, Theodore.' },
  { go: 'dolazak' },
];

S.dolazak = [
  { bg: 'carigrad', ch: null },
  { card: ['Case II', 'The Spirit who would not be named'] },
  { cap: 'Constantinople, spring 379' },
  { n: 'The city of Emperor Constantine. The Hippodrome, the palace, the porphyry column on the Forum. And not one church in which the Son is called of one essence with the Father.' },
  { bg: 'anastasija' },
  { n: 'Except for one room. In the house of Gregory’s relatives the main hall has been turned into a chapel. Gregory named it Anastasia, the Resurrection.' },
  { s: 'KOSMA', t: '(Two years I have been a reader in a church that has no church. Now we have a room. And a bishop who coughs.)' },
  { s: 'GRIGORIJE', t: 'Cosmas. Your tablet is full again. What did you write down today?' },
  { s: 'KOSMA', t: 'What they were saying at the market, Father. The baker asked me whether the Son was begotten from what exists or from what does not. I only wanted bread.' },
  { s: 'GRIGORIJE', t: 'This city talks about God more than it prays to God. That is its sickness.' },
  { s: 'GRIGORIJE', t: 'Not everyone should theologize about God, nor always, nor before everyone. First be purified, then speak. Write that down too.' },
  { s: 'OLIMPIJADA', t: 'Father, I brought loaves for the catechumens. And oil. By Easter there will be more than twenty of them.' },
  { s: 'GRIGORIJE', t: 'Olympias, Cosmas, is the richest girl in Constantinople, and she carries bread like a servant. Watch her and learn.' },
  { s: 'OLIMPIJADA', t: 'Don’t listen to him, Cosmas. He always praises others so that he doesn’t have to eat.' },
  { s: 'EVAGRIJE', t: '(coming in) Father, the Arians were in front of the door again. They say that at Easter they will come to see “how they worship three gods”.' },
  { s: 'GRIGORIJE', t: 'Let them come. The doors are open to anyone who wants to pray.' },
  { s: 'EVAGRIJE', t: 'They are not coming to pray, Father.' },
  { go: 'uskrs' },
];

S.uskrs = [
  { bg: 'krstionica', ch: null, mus: 'tisina' },
  { cap: 'Easter night' },
  { n: 'Candles around the font. The catechumens in white garments. Gregory reads the prayer over the water.' },
  { s: 'GRIGORIJE', t: 'Christ is risen from the dead. Today is the day of Resurrection, brethren. Let us be illumined.' },
  { n: 'One by one, the catechumens go down into the water. “The servant of God is baptized in the name of the Father, amen. And of the Son, amen. And of the Holy Spirit, amen.”' },
  { give: 'e11' },
  { n: 'Then footsteps are heard outside. Many footsteps. Torches through the window.' },
  { bg: 'cg_kamenovanje' },
  { s: 'GLAS', t: 'Tritheists! Polytheists! Come out!' },
  { n: 'Stones strike the wall. One stone flies through the window and lands by the font. The newly baptized huddle around the altar.' },
  { s: 'KOSMA', t: '(Hide the children. The candles. Don’t let the candles go out.)' },
  { n: 'Gregory does not stop the prayer. His voice trembles, but it does not stop.' },
  { bg: 'anastasija_kamenje' },
  { n: 'By dawn they had gone. No one was killed. Stones were left on the floor, and the mark of an axe on the door.' },
  { give: 'e1' },
  { s: 'KOSMA', t: 'Father, I recognized two of them. I can go to the prefect. Let him punish them.' },
  { choice: [
    { t: '“They must pay for this.”', do: [
      { set: 'gnjev' },
      { s: 'KOSMA', t: 'They attacked the newly baptized, Father! Children! They must pay.' },
      { s: 'GRIGORIJE', t: 'They must, my son. But not to us.' },
      { trez: -1 } ] },
    { t: 'Stay silent and gather the stones', do: [
      { n: 'You gather the stones into a basket. Your hands are shaking.' },
      { s: 'GRIGORIJE', t: 'Good, Cosmas. Silence sometimes says more than a sermon.' } ] },
  ] },
  { s: 'GRIGORIJE', t: 'Do not go to the prefect. We will not throw the stones back. If we want to show them which God is true, we will show it by meekness, not by a court.' },
  { s: 'KOSMA', t: '(And yet I kept one stone. I don’t know why.)' },
  { mus: 'auto' },
  { go: 'poziv' },
];

S.poziv = [
  { bg: 'anastasija', ch: null },
  { cap: 'Constantinople, winter 379/380' },
  { n: 'Months pass. The Anastasia grows fuller. Gregory preaches on the Trinity, and people come from other parts of the city too.' },
  { s: 'EVAGRIJE', t: 'Father, this was nailed to our door.' },
  { n: 'Evagrius unrolls a scroll.' },
  { s: 'EVAGRIJE', t: '“A disciple of Eunomius challenges the man from Nazianzus to a debate on the Forum. Let him prove, if he can, that the Son is not unlike the Father. Or let him admit that he does not know what he worships.”' },
  { s: 'GRIGORIJE', t: '(coughs) The Forum. A crowd, shouting, and bakers debating the begetting. I cannot, Evagrius. I can barely stand.' },
  { s: 'EVAGRIJE', t: 'If we don’t come, they will say we are afraid.' },
  { s: 'GRIGORIJE', t: 'Then Cosmas will go.' },
  { s: 'KOSMA', t: 'Me? Father, I am a reader. I read what others have written.' },
  { s: 'GRIGORIJE', t: 'That is exactly why you will go. You will speak with others’ words, Scripture and the Fathers, not your own. The Eunomians love most of all to compete in cleverness. Don’t.' },
  { s: 'GRIGORIJE', t: 'You have until spring. Go around the city. Listen to everyone, those who are with us and those who are not. Then come back.' },
  { note: 'Visit places in the city and gather evidence. Everything you find goes into the Codex. When you have visited them all, the debate on the Forum begins.' },
  { hub: 'HUB' },
];

S.HUB = {
  title: 'Constantinople, before the debate',
  intro: 'Constantinople is full of bishops, bakers and rumors. Where will you go first?',
  places: [
    { id: 'anastasija', n: 'The Anastasia, with Father Gregory', bg: 'anastasija' },
    { id: 'pekara', n: 'The market by the bakery', bg: 'pekara' },
    { id: 'forum', n: 'The Forum of Constantine', bg: 'forum' },
    { id: 'arijanska_crkva', n: 'The great church, with Demophilus', bg: 'arijanska_crkva' },
    { id: 'olimpijada', n: 'The house of Olympias', bg: 'olimpijadina_kuca' },
    { id: 'luka', n: 'The harbor', bg: 'luka_carigrad' },
  ],
  exit: { n: 'To the Forum', go: 'noc1', need: 6, lock: 'Gregory: “Listen to everyone, then come back.”' },
};

S.anastasija = [
  { bg: 'anastasija', ch: null },
  { n: 'Gregory sits by the window, wrapped in a blanket, writing.' },
  { s: 'KOSMA', t: 'Father, what do I say when he tells me: God is unbegotten, the Son is begotten, therefore they are not of the same essence?' },
  { s: 'GRIGORIJE', t: 'Ask him what the word “Father” means. Is it the name of an essence?' },
  { s: 'KOSMA', t: 'Well… I suppose it is?' },
  { s: 'GRIGORIJE', t: 'It is not. Nor the name of an activity. “Father” is the name of a relation, σχέσις. It says how the Father stands toward the Son, not what God is.' },
  { s: 'GRIGORIJE', t: 'Adam was not begotten, and Seth was. Is Seth therefore of another nature than Adam? Begottenness and unbegottenness speak of a way of existing, not of essence.' },
  { give: 'e5' },
  { s: 'GRIGORIJE', t: 'And take this. Exodus, chapter thirty-three. Moses asks to see God. Read what God answers him.' },
  { give: 'e3' },
  { s: 'GRIGORIJE', t: 'And do not try to outwit him. If all you win is the debate, you have won nothing.' },
  { s: 'KOSMA', t: '(He told me that when I outwitted Evagrius about Aristotle, too. I don’t think he was talking about Aristotle then either.)' },
  { hub: 1 },
];

S.pekara = [
  { bg: 'pekara', ch: null },
  { s: 'PEKAR', t: 'Cosmas! Reader! Come, settle a dispute. A customer says the Father is greater and the Son is less. Is that so?' },
  { s: 'KOSMA', t: 'Nikon, I came for two loaves.' },
  { s: 'PEKAR', t: 'You’ll get your bread. But first tell me: if the Son is begotten, then there was a time when He was not, right?' },
  { s: 'PEKAR', t: 'I don’t know, I’m a baker. But everyone here argues. The money changer gives you a lecture on the Unbegotten with your change. The bathhouse, the same.' },
  { choice: [
    { t: '“And your bread? Was there a time when it was not baked?”', do: [
      { s: 'PEKAR', t: 'Well, yes. Before I put it in the oven.' },
      { s: 'KOSMA', t: 'There you are, Nikon. Your bread is made by you. The Son is not made, but begotten. That is another thing.' },
      { s: 'PEKAR', t: 'Hm. And I thought bread was the greatest mystery in the world.' } ] },
    { t: '“Not everyone should speak of that, Nikon, nor always.”', do: [
      { s: 'KOSMA', t: 'Father Gregory says: not everyone should theologize about God, nor always, nor before everyone.' },
      { s: 'PEKAR', t: 'Then who? Only bishops? And Christ was a carpenter’s son.' },
      { s: 'KOSMA', t: '(…He has a point, and I don’t know what to tell him.)' } ] },
  ] },
  { s: 'PEKAR', t: 'Listen, that disciple of Eunomius comes here. He buys bread and right away asks: do you know what God is? Then he says: I know. I know Him as He knows Himself.' },
  { s: 'KOSMA', t: 'He said that? As He knows Himself?' },
  { s: 'PEKAR', t: 'Just so. And I don’t know what yeast is, and I’ve been baking for thirty years. Here are your two loaves. And one for that sick bishop of yours. Let him eat.' },
  { set: 'hint' },
  { hub: 1 },
];

S.forum = [
  { bg: 'forum', ch: null },
  { n: 'On the Forum, beneath the porphyry column, a young man in a green cloak is speaking to a crowd. A scroll is in his hand.' },
  { s: 'EVNOMIJANAC', t: 'God is simple. There are no parts in Him. Therefore what God is can be said in one word: unbegotten. Unbegottenness is His essence.' },
  { s: 'EVNOMIJANAC', t: 'And the Son? The Son is begotten. The begotten is not the unbegotten. I don’t say that, logic says it. Whoever is against logic is against the God who gave logic.' },
  { s: 'GLAS', t: 'And what does the Nazianzene say?' },
  { s: 'EVNOMIJANAC', t: 'The Nazianzene says that God cannot be known. Then what does he worship? The Samaritans worshipped what they did not know. We worship what we know.' },
  { n: 'He notices you.' },
  { s: 'EVNOMIJANAC', t: 'Ah, the reader from the Anastasia. Take it, read. This is the “Apology” of Eunomius. Then tell me in spring what is wrong with it.' },
  { give: 'e2' },
  { s: 'KOSMA', t: '(He is clear. Cold and clear. Like glass.)' },
  { hub: 1 },
];

S.arijanska_crkva = [
  { bg: 'arijanska_crkva', ch: null },
  { n: 'The great church. Gold, marble, silver lamps. And empty rows, except for a few old men.' },
  { s: 'DEMOFIL', t: 'You are from that room at Gregory’s. Come in, don’t be afraid. No one throws stones here.' },
  { s: 'KOSMA', t: '(But at our place they do.)' },
  { s: 'DEMOFIL', t: 'I know what you are thinking. At Easter some of my people went too far. I am sorry for it. But understand them. Your Gregory teaches that there are three equals, and we were taught that God is one.' },
  { s: 'DEMOFIL', t: 'I am not Eunomius, young man. I do not say the Son is unlike. He is like the Father. According to Scripture. Why is that not enough for you?' },
  { choice: [
    { t: '“Like means other.”', do: [
      { s: 'KOSMA', t: 'Because man too is like God, Your Grace, according to the image. If the Son is only like, then He is other, and not God.' },
      { s: 'DEMOFIL', t: 'You learned that from Athanasius. It sounds nice. But I do not love words that are not in Scripture.' } ] },
    { t: '“Why have you been left without faithful?”', do: [
      { s: 'KOSMA', t: 'If your faith is so clear, Your Grace, why is this church empty and our room full?' },
      { s: 'DEMOFIL', t: '(smiles wearily) Because your Gregory is a poet, and I am only a bishop. And because the wind is turning. The new emperor is from the West, and the West holds to Nicaea.' },
      { s: 'DEMOFIL', t: 'But faith is not measured by the number of people in church, young man. Remember that, for you will need it when you have won.' } ] },
  ] },
  { s: 'DEMOFIL', t: 'And tell Eunomius from me: “No one has ever seen God.” So it is written in John. Not he, not you, not I. That is why I make no definitions.' },
  { give: 'e6' },
  { s: 'KOSMA', t: '(I thought I would find an enemy here. I found a tired old man.)' },
  { hub: 1 },
];

S.olimpijada = [
  { bg: 'olimpijadina_kuca', ch: null },
  { n: 'In the courtyard of Olympias’s house, baskets of bread wait for the poor. She is handing them out herself.' },
  { s: 'OLIMPIJADA', t: 'Cosmas! Father Gregory told me you are going to the Forum. Wait, I have something for you.' },
  { n: 'She brings a folded sheet.' },
  { s: 'OLIMPIJADA', t: 'I copied it from a letter of Gregory, bishop of Nyssa, Basil’s younger brother. Basil began the struggle with Eunomius, and now he carries it on.' },
  { s: 'OLIMPIJADA', t: 'He asks: do you know the essence of an ant? How it breathes, how it sees, how it knows the way to the anthill? You don’t. And you boast that you know the essence of God?' },
  { give: 'e4' },
  { s: 'KOSMA', t: 'Why do you do this, Olympias? You could live like the other noblewomen.' },
  { s: 'OLIMPIJADA', t: 'The other noblewomen have mirrors. I have these baskets. I think I came off better.' },
  { hub: 1 },
];

S.luka = [
  { bg: 'luka_carigrad', ch: null },
  { n: 'The great grain ships from Alexandria are unloading at the quays. Sailors, sacks, seagulls.' },
  { n: 'Beside one ship stands a man with long, curly red hair, in a white philosopher’s cloak, holding a staff.' },
  { s: 'MAKSIM', t: 'Young brother! You are from the Anastasia, aren’t you? I am Maximus, a philosopher from Alexandria. A Cynic by my cloak, and a Christian by my heart.' },
  { s: 'MAKSIM', t: 'I have come to serve the great Gregory. I heard he is ill and needs help. A shepherd cannot do it alone.' },
  { s: 'KOSMA', t: 'Father Gregory likes to have people around him. Come to prayer.' },
  { s: 'MAKSIM', t: 'I will. Every evening, if he allows me. And the sailors are my countrymen, they carry my letters to Egypt.' },
  { n: 'A helmsman claps him on the shoulder and calls something to him in Coptic. Maximus laughs.' },
  { s: 'KOSMA', t: '(He is likable. Too likable? No. It is a sin to think so of a brother.)' },
  { set: 'maksim' },
  { hub: 1 },
];

S.noc1 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'The night before the debate. Cosmas cannot sleep. In the room above the chapel there is only the lamp before the icon.' },
  { s: 'EVAGRIJE', t: '(at the door) I’m awake too. Don’t enter into conversation with every thought, Cosmas. That is what the demons want.' },
  { s: 'EVAGRIJE', t: 'A thought comes as a suggestion, as an image. Cut it off at once, with one verse of Scripture, as the Lord answered in the desert. So the monks in Egypt do. If you begin to argue with it in your own words, you have already lost half the battle.' },
  { s: 'EVAGRIJE', t: 'Tonight sadness will come to you. She is clever. She will tell the truth, only sadly enough to break you.' },
  { teo: 'osam' },
  { mini: 'pomisli:tuga' },
  { mus: 'auto' },
  { go: 'r1_uvod' },
];

S.r1_uvod = [
  { bg: 'forum', ch: null },
  { card: ['Debate I', 'Who knows God?'] },
  { n: 'Spring. The Forum is full. Some came for the faith, some for the show, and some only because it is sunny.' },
  { s: 'EVNOMIJANAC', t: 'Where is the Nazianzene? He sent a boy. Fine. Logic applies to boys too.' },
  { s: 'EVAGRIJE', t: '(quietly) Don’t answer the mockery. Listen to what he claims, and find where he contradicts himself.' },
  { pov: 'show' },
  { note: 'The crowd is the judge. The seals at the top right show how much it still listens to you. Wrong evidence will cost you one seal.' },
  { testimony: 'r1' },
];

S.T = {};
S.T.r1 = {
  title: 'Testimony: “I know God”',
  who: 'EVNOMIJANAC',
  st: [
    '“God is one and simple. In Him there are no parts and no composition.”',
    '“Therefore what God is, is one thing: unbegottenness. That is His very essence.”',
    '“That essence I know. I know God as He knows Himself.”',
    '“The Son is begotten. The begotten is not the unbegotten. Therefore the Son is of another essence, unlike the Father.”',
    '“Whoever says God cannot be known does not know what he worships.”',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'Simple, without parts. On that we agree.' },
      { s: 'EVNOMIJANAC', t: 'Of course we agree. I start from what everyone admits. That is why I am always right.' },
    ],
    1: [
      { s: 'KOSMA', t: 'Unbegottenness is the essence? And not the way in which the Father exists?' },
      { s: 'EVNOMIJANAC', t: 'If it were only an attribute, God would be composed of essence and attributes. And God is simple. You see? Logic.' },
      { s: 'KOSMA', t: '(Wait. If “unbegotten” is only a word about how the Father exists… what did Father Gregory tell me about the name “Father”?)' },
    ],
    2: [
      { s: 'KOSMA', t: 'You know God as He knows Himself? Completely?' },
      { s: 'EVNOMIJANAC', t: 'Completely. God knows no more about His essence than I do. Why would He? The essence is one word, and I know it.' },
      { s: 'GLAS', t: 'Blasphemy!' },
      { s: 'EVNOMIJANAC', t: 'No, friend. Logic.' },
      { s: 'KOSMA', t: '(Has any of the saints ever seen God face to face? What did God tell Moses?)' },
    ],
    '2b': [
      { s: 'EVNOMIJANAC', t: 'Moses was a prophet of the old law. We know more than he did. Reason has advanced.' },
      { s: 'KOSMA', t: '(Reason. Fine. How far does his reason reach? To an ant, say?)' },
    ],
    3: [
      { s: 'KOSMA', t: 'Begotten, therefore of another essence?' },
      { s: 'EVNOMIJANAC', t: 'If being unbegotten is the essence of God, then whoever is begotten does not have that essence. It is simple.' },
      { s: 'KOSMA', t: '(It is simple only if “unbegotten” is the name of an essence. Isn’t it the name of a relation?)' },
    ],
    '3b': [
      { s: 'EVNOMIJANAC', t: 'Well, if “Father” is not the essence, then there is something in God besides the essence. God is composite. I have won.' },
      { s: 'KOSMA', t: '(No. A relation is not a part. The Father is wholly God, and the Son is wholly God. Only their relation differs.)' },
    ],
    4: [
      { s: 'KOSMA', t: 'We worship what we do not know?' },
      { s: 'EVNOMIJANAC', t: 'The Lord Himself said to the Samaritan woman: you worship what you do not know, we worship what we know. Whoever does not know God’s essence is a Samaritan.' },
      { s: 'KOSMA', t: '(But how do we know Him? Through a definition, or through the Son?)' },
    ],
  },
  layers: [
    { at: 2, ev: 'e3', rep: [2, '“Moses saw only the back. But today we know more than Moses.”', '2b'], teo: 'apofatika', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Moses was the friend of God. He spoke with Him as a man with a man. And he asked to see His glory.' },
      { s: 'KOSMA', t: 'And God told him: you cannot see my face. You shall see my back. And Moses entered the cloud and saw only what is turned from God toward us.' },
      { s: 'KOSMA', t: 'You know God better than Moses?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { n: 'A murmur in the crowd.' },
      { s: 'EVNOMIJANAC', t: 'Moses was a prophet of the old law. We know more. Reason has advanced.' },
    ] },
    { at: 2, ev: 'e4', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Then tell me, since your reason reaches the essence of God. What is the essence of an ant?' },
      { s: 'EVNOMIJANAC', t: 'An ant? What are you…' },
      { s: 'KOSMA', t: 'How does it breathe? How does it know the way to the anthill? What is the essence of your soul, with which you think? You know neither the ant nor yourself. And you know the essence of the One who made both the ant and you?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { s: 'GLAS', t: 'Hah! The ant has beaten him!' },
      { s: 'EVAGRIJE', t: '(quietly) That is the bishop of Nyssa’s question. Good. Now don’t let him go.' },
      { pov: 1 },
    ] },
    { at: 3, ev: 'e5', rep: [3, '“If ‘Father’ is not the name of an essence, then there is something in God besides essence. Then God is composite.”', '3b'], teo: 'odnos', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'You say: unbegottenness is God’s essence. But “unbegotten” only says that there is no cause, not what God is. And “Father” is not the name of an essence. It is the name of a relation to the Son.' },
      { s: 'KOSMA', t: 'Adam was not begotten, and Seth was. Is Seth therefore of another nature than Adam? Is he less a man?' },
      { fx: 'shake', who: 'EVNOMIJANAC' },
      { s: 'EVNOMIJANAC', t: 'Adam and Seth are men. And men are not God.' },
      { s: 'KOSMA', t: 'Exactly. If even among men being begotten is only the way you exist, and not another nature, why would it be different with God?' },
      { s: 'EVNOMIJANAC', t: '(a long silence) … Then there is something in God besides the essence. Then God is composite.' },
    ] },
  ],
  bonus: { at: 4, ev: 'e6', then: [
    { fx: 'stani' },
    { s: 'KOSMA', t: '“No one has ever seen God. The only-begotten Son, who is in the bosom of the Father, He has made Him known.”' },
    { s: 'KOSMA', t: 'We worship what we know, yes. But we do not know Him from a definition, but from the Son. Whoever sees the Son sees the Father. Not “unbegottenness”, but the Father.' },
    { s: 'EVNOMIJANAC', t: 'Lovely. But that is piety, not proof.' },
    { s: 'GLAS', t: 'Let him be, let him speak!' }, { pov: 1 },
  ] },
  special: {
    e2: [{ s: 'EVNOMIJANAC', t: 'You quote my book to me? Thank you. Everything in it is correct.' }, { n: 'Laughter by the porphyry column.' }],
    'e2@1': [{ s: 'EVNOMIJANAC', t: 'Yes, that is what the Apology says. I’m glad you read it. But where is the contradiction?' }, { s: 'KOSMA', t: '(His own words won’t bring him down. I need something that names the relation.)' }],
  },
  wrong: [
    [{ s: 'GLAS', t: 'What does that have to do with it? Speak plainly, reader!' }],
    [{ s: 'EVNOMIJANAC', t: 'Lovely, but I don’t see how that refutes what I said.' }, { n: 'The crowd mutters.' }],
    [{ s: 'EVAGRIJE', t: '(quietly) Not that, Cosmas. Read once more what he claims.' }],
  ],
  done: 'r1_finale',
};

S.r1_finale = [
  { bg: 'forum', ch: null },
  { s: 'EVNOMIJANAC', t: 'Very well, reader. I do not know the essence of an ant. But that does not prove the Son is equal to the Father.' },
  { s: 'KOSMA', t: 'It doesn’t. It only proves that you do not know God as you said. And if you do not know the essence, you cannot say that the Son is of another essence either.' },
  { s: 'KOSMA', t: 'We do not say we do not know God at all. We know Him by what He does, by His love, by the Son who became man. But we do not shut Him up in one word.' },
  { n: 'The Eunomian gathers his scrolls. He looks at you, and for the first time he does not smile.' },
  { s: 'EVNOMIJANAC', t: 'Come some time and let us talk without the crowd. Not so you can convince me. Just to talk.' },
  { bg: 'anastasija' },
  { s: 'GRIGORIJE', t: 'I heard. Evagrius told me everything. An ant, was it?' },
  { s: 'KOSMA', t: 'The bishop of Nyssa’s ant, Father.' },
  { s: 'GRIGORIJE', t: 'Basil would have laughed at his brother. These days I am preaching on exactly that. They are writing down my orations on theology, five of them. The first says that not everyone speaks of God. The second, that God is not known in His essence.' },
  { s: 'GRIGORIJE', t: 'But tell me one thing: how did you feel when he fell silent?' },
  { choice: [
    { t: '“Good. He deserved it.”', do: [
      { s: 'GRIGORIJE', t: 'Then you defeated a man, but you did not win him. Careful, Cosmas. That joy is sweet and poisonous.' },
      { trez: -1 } ] },
    { t: '“I felt sorry for him.”', do: [
      { s: 'GRIGORIJE', t: 'That was the Holy Spirit in you. Keep that sorrow. It is wiser than all the arguments.' },
      { set: 'zalost' } ] },
  ] },
  { teo: 'ipostas' },
  { go: 'atos1' },
];

S.atos1 = [
  { bg: 'kelija', ch: null },
  { cap: 'Holy Mountain, 1340' },
  { s: 'TEODOR', t: 'Father! This is… God is not known in His essence. Gregory says it too. Just like Barlaam!' },
  { s: 'NIL', t: 'Read on in the sentence from Basil’s letter.' },
  { s: 'TEODOR', t: '“We know our God from His energies, but we do not claim to approach His essence. His energies come down to us…”' },
  { s: 'TEODOR', t: '…His energies come down to us. But Barlaam says that everything that comes down to us is created.' },
  { s: 'NIL', t: 'And Basil?' },
  { s: 'TEODOR', t: '(a long silence) Basil says that through the energies we know God. Not something created, but God.' },
  { s: 'NIL', t: 'A page a day, Theodore. Do not run ahead of the Fathers.' },
  { go: 'maksim_noc' },
];

S.maksim_noc = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { cap: 'Constantinople, summer 380' },
  { n: 'Gregory is ill again. He lies in his relatives’ house. Cosmas sleeps in the little room above the chapel.' },
  { n: 'In the middle of the night he is woken by whispering below. Many voices. A foreign accent. The clink of metal.' },
  { s: 'KOSMA', t: '(Who is in the church at this hour? The doors are locked.)' },
  { bg: 'anastasija' },
  { n: 'You go down. A candle burns in the chapel. Several bishops in Egyptian vestments stand around a man kneeling by the altar. Someone is cutting his long curly hair with shears.' },
  { s: 'KOSMA', t: 'Maximus?!' },
  { s: 'EGIPCANIN', t: 'Quickly! Read the prayer, brother, quickly!' },
  { n: 'Cosmas rings the bell. Within minutes the chapel is full of clergy, neighbors and Olympias’s servants with torches.' },
  { s: 'GLAS', t: 'What kind of night ordination is this? Out!' },
  { n: 'The Egyptians flee, dragging the half-shorn Maximus with them. At dawn the chapel is empty. Curls of hair lie on the floor.' },
  { s: 'EVAGRIJE', t: '(running in) Cosmas! What happened?' },
  { s: 'KOSMA', t: 'They tried to ordain Maximus bishop of Constantinople. In our church. While Father Gregory lies ill.' },
  { s: 'EVAGRIJE', t: 'Who let them in? We must know before Gregory gets up. He will want to forgive everything, and we must know the truth.' },
  { mus: 'auto' },
  { note: 'Find out what happened before Maximus goes to the emperor. Visit all the places.' },
  { hub: 'HUB2' },
];

S.HUB2 = {
  title: 'Investigation: the night ordination',
  intro: 'The city is still asleep. Where will you go first?',
  places: [
    { id: 'm_anastasija', n: 'The Anastasia, the chapel door', bg: 'anastasija' },
    { id: 'm_frulas', n: 'The flute player’s house', bg: 'kuca_frulasa' },
    { id: 'm_luka', n: 'The harbor, the grain ships', bg: 'luka_carigrad' },
    { id: 'm_olimpijada', n: 'The house of Olympias', bg: 'olimpijadina_kuca' },
  ],
  exit: { n: 'Confront Maximus', go: 'maksim_uvod', need: 4, lock: 'Evagrius: “We don’t know enough yet.”' },
};

S.m_anastasija = [
  { bg: 'anastasija', ch: null },
  { n: 'The chapel doors are untouched. No sign of forcing.' },
  { s: 'EVAGRIJE', t: 'Someone had a key. Only Father Gregory, I and… Cosmas, where is the third key?' },
  { s: 'KOSMA', t: 'In the lock. On the inside.' },
  { n: 'You pull out a bronze key. On the leather strap a sign is carved: the Greek letter M.' },
  { give: 'e7' },
  { s: 'EVAGRIJE', t: 'M. Last autumn Father Gregory gave a key to Maximus, “so he may come and pray whenever he likes”. He was so happy a philosopher was becoming a Christian. He even praised him in a sermon.' },
  { s: 'KOSMA', t: '(He praised him before everyone. And now…)' },
  { hub: 1 },
];

S.m_frulas = [
  { bg: 'kuca_frulasa', ch: null },
  { n: 'The poor house of a flute player, not far from the chapel. Flutes on the wall. An overturned bowl.' },
  { s: 'KOSMA', t: '(The neighbors say the Egyptians ran all the way here at dawn. And finished the ordination here.)' },
  { n: 'On the floor: curls of long red hair. Shears.' },
  { give: 'e8' },
  { s: 'KOSMA', t: '(The bishop of Constantinople, ordained in a flute player’s house, among the bowls, half-shorn. No altar, no people, no clergy of the city.)' },
  { s: 'KOSMA', t: '(An ordination is not done in secret, like a theft. It is done before the Church, because the Church receives it.)' },
  { hub: 1 },
];

S.m_luka = [
  { bg: 'luka_carigrad', ch: null },
  { s: 'MORNAR', t: 'You again, lad? If you’re looking for the philosopher, he left this morning. On a ship to Thessalonica. Says he’s going to the emperor.' },
  { s: 'KOSMA', t: 'To the emperor? Why?' },
  { s: 'MORNAR', t: 'For the emperor to confirm him, I suppose. I don’t know church business. I only know I carried his letters to Alexandria all winter. And this one he didn’t manage to send.' },
  { n: 'The helmsman hands you a folded letter with a red seal in the shape of a ship.' },
  { s: 'MORNAR', t: 'Take it. I have no use for it. And I didn’t like the way you chased them down the street last night. Nor the way they chased around in there.' },
  { give: 'e9' },
  { s: 'KOSMA', t: '(“Let the brethren come quietly, before Gregory grows strong.” Before he grows strong.)' },
  { hub: 1 },
];

S.m_olimpijada = [
  { bg: 'olimpijadina_kuca', ch: null },
  { s: 'OLIMPIJADA', t: 'My servants drove them out, Cosmas. It was not pretty. An old Egyptian man fell on the steps.' },
  { s: 'OLIMPIJADA', t: 'But that is not what troubles me. Father Gregory troubles me. He loved Maximus. He fed him at his own table.' },
  { s: 'KOSMA', t: 'What do we tell him?' },
  { s: 'OLIMPIJADA', t: 'The truth. But not to condemn Maximus, but so that the Church knows what happened. If the ordination was in secret, then it was not the Church’s.' },
  { s: 'OLIMPIJADA', t: 'And Cosmas… do not rejoice. Father Gregory will suffer more over his own credulity than over Maximus’s betrayal.' },
  { set: 'olimp' },
  { hub: 1 },
];

S.maksim_uvod = [
  { bg: 'anastasija', ch: null },
  { n: 'Maximus has not left. The ship for Thessalonica is delayed by the wind. Before vespers he walks into the Anastasia, proudly, with freshly trimmed hair.' },
  { s: 'MAKSIM', t: 'Brother Cosmas. I see you look at me like a thief. Do you want to hear how it was? I will tell you.' },
  { s: 'GRIGORIJE', t: '(coming in slowly, leaning on Evagrius) I want to hear too, Maximus.' },
  { testimony: 'mt' },
];

S.T.mt = {
  title: 'Testimony: “I was invited”',
  who: 'MAKSIM',
  st: [
    '“I did not break in. The doors were open.”',
    '“The bishops from Alexandria came of their own accord, by the will of Pope Peter. I did not call them.”',
    '“The ordination was lawful, in the church, before the altar.”',
    '“Gregory is ill and tired. I only wanted to give the Church a shepherd.”',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'Open? At midnight?' },
      { s: 'MAKSIM', t: 'The Church of God should always be open, brother. Doesn’t Gregory preach that too?' },
    ],
    '0b': [
      { s: 'MAKSIM', t: 'Gregory gave it to me, with his own hand. I cannot be a thief in a house to which I was invited.' },
      { s: 'GRIGORIJE', t: '(quietly) I gave it. So that you could come to pray.' },
    ],
    1: [
      { s: 'KOSMA', t: 'They came of their own accord, from Egypt, just when Father Gregory took to his bed?' },
      { s: 'MAKSIM', t: 'God governs time, not I. Peter of Alexandria is a father of the Church. I only obeyed.' },
    ],
    2: [
      { s: 'KOSMA', t: 'Lawful? Before the altar?' },
      { s: 'MAKSIM', t: 'Before the altar of the Anastasia. Where else? You saw it yourself.' },
      { s: 'KOSMA', t: '(I saw the beginning. But where was the end?)' },
    ],
    3: [
      { s: 'KOSMA', t: 'You wanted to give the Church a shepherd. Yourself.' },
      { s: 'MAKSIM', t: 'If I am capable, why not? Gregory is a great poet. But Constantinople needs someone who knows how to fight.' },
      { s: 'GRIGORIJE', t: '(is silent)' },
    ],
  },
  layers: [
    { at: 0, ev: 'e7', rep: [0, '“Fine, I had a key. But Gregory himself gave me the key.”', '0b'], then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'The doors were not open. They were unlocked. With this key, which bears your letter. We found it in the lock, on the inside.' },
      { fx: 'shake', who: 'MAKSIM' },
      { s: 'MAKSIM', t: 'Fine, I had a key. But Gregory himself gave it to me. I was invited.' },
    ] },
    { at: 1, ev: 'e9', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'You didn’t call them? This is your letter, Maximus, the one you didn’t manage to send. “Let the brethren come quietly, before Gregory grows strong.”' },
      { s: 'KOSMA', t: 'You wrote all winter. The helmsman carried your letters to Alexandria.' },
      { fx: 'shake', who: 'MAKSIM' },
      { s: 'MAKSIM', t: '… I wrote to Pope Peter about the state of the Church. It is my duty.' },
      { s: 'EVAGRIJE', t: '“Before he grows strong” is not the state of the Church. It is the state of Gregory’s illness.' },
    ] },
    { at: 2, ev: 'e8', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'The ordination began before the altar. But it did not end there. The people drove you out at dawn, and you finished it in a flute player’s house, among the bowls.' },
      { s: 'KOSMA', t: 'There we found your hair, and the shears. Without the people, without the clergy of this city. A bishop the Church never saw.' },
      { fx: 'shake', who: 'MAKSIM' },
      { n: 'For the first time Maximus finds no words. He touches his trimmed hair.' },
    ] },
  ],
  special: {
    e1: [{ s: 'MAKSIM', t: 'A stone? I didn’t throw stones, brother. I am a philosopher.' }],
  },
  wrong: [
    [{ s: 'GRIGORIJE', t: 'Cosmas, do not accuse blindly. If you want the truth, seek it carefully.' }],
    [{ s: 'MAKSIM', t: 'What does that prove? Nothing. You see, Father, how they persecute me.' }],
  ],
  done: 'maksim_finale',
};

S.maksim_finale = [
  { bg: 'anastasija', ch: null },
  { s: 'MAKSIM', t: 'I am going to the emperor. He will decide who is bishop of Constantinople.' },
  { s: 'GRIGORIJE', t: 'Go, Maximus. But know this: you have stolen nothing from me. The seat was not mine. You stole only a friendship, and I am sorrier for that than you are.' },
  { n: 'Maximus goes out. The door closes quietly.' },
  { s: 'GRIGORIJE', t: '(sitting down heavily) I praised him before the whole church, Cosmas. I said he was a philosopher who had found Christ. I was blind with joy that someone loved me.' },
  { s: 'GRIGORIJE', t: 'Write it down. Let it be known that Gregory too was credulous. Perhaps that will be more useful to someone than my orations on the Trinity.' },
  { s: 'KOSMA', t: '(I write it down. My hand is shaking.)' },
  { n: 'Emperor Theodosius, in Thessalonica, refused to receive Maximus. The Egyptian bishops went home. Peter of Alexandria later denied knowing anything.' },
  { go: 'evnomije2' },
];

S.evnomije2 = [
  { bg: 'forum', ch: null },
  { cap: 'Constantinople, autumn 380' },
  { n: 'Dusk on the Forum. The merchants are taking down their awnings. By the porphyry column sits a young man in a green cloak, alone, without scrolls.' },
  { s: 'EVNOMIJANAC', t: 'The reader with the ant. You came. I thought you wouldn’t.' },
  { s: 'KOSMA', t: 'You said: let us talk without the crowd. Here, there is no crowd.' },
  { if: 'zalost', then: [
    { s: 'EVNOMIJANAC', t: 'Evagrius told me you felt sorry when I fell silent. No one has ever said that to me. Usually they rejoice.' },
  ], else: [
    { s: 'EVNOMIJANAC', t: 'Your people laughed then. You looked pleased. I don’t blame you. I would have been too.' },
  ] },
  { s: 'EVNOMIJANAC', t: 'Shall I tell you why I love Eunomius? Not for the logic. For the fear.' },
  { s: 'KOSMA', t: 'Fear?' },
  { s: 'EVNOMIJANAC', t: 'I am afraid of a God I cannot define. If I cannot shut Him up in a word, how do I know He will not deceive me? How do I know it is He, and not my imagination?' },
  { s: 'EVNOMIJANAC', t: 'With you God is darkness and cloud. With us He is clear as a sum. A sum does not love me, but at least it does not frighten me.' },
  { choice: [
    { t: '“God is not known by definition, but by a face.”', do: [
      { s: 'KOSMA', t: 'You don’t know your mother by definition either. You don’t know her essence. And yet you know her better than anyone, because she loves you.' },
      { s: 'KOSMA', t: 'We do not know what God is. But we know Who He is. He showed us His face, in the Son. That is not a cloud. That is a man who wept over Lazarus.' },
      { s: 'EVNOMIJANAC', t: '(a long silence) …A face. That cannot be proven.' },
      { s: 'KOSMA', t: 'It cannot. It can only be met.' },
      { set: 'lice' } ] },
    { t: '“Fear is a thought. Cut it off.”', do: [
      { s: 'KOSMA', t: 'Deacon Evagrius says fear is a thought. You don’t argue with it, you cut it off with a verse of Scripture.' },
      { s: 'EVNOMIJANAC', t: 'Easy to say. You have Father Gregory. I have only my syllogisms.' },
      { s: 'KOSMA', t: '(That was not a good answer. It was true, but it was not for him.)' } ] },
  ] },
  { s: 'EVNOMIJANAC', t: 'I won’t come over to you, reader. Not tomorrow, and maybe never. But the next time I speak on the Forum… I will remember the ant.' },
  { s: 'KOSMA', t: 'What is your name? You never told me.' },
  { s: 'EVNOMIJANAC', t: 'Theophilus. Funny, isn’t it? “The one who loves God.” Go on. It’s getting dark.' },
  { go: 'car' },
];

S.car = [
  { bg: 'palata', ch: null },
  { cap: 'Constantinople, 24 November 380' },
  { n: 'Emperor Theodosius enters Constantinople. In Thessalonica he fell gravely ill, was baptized, and recovered. Already in February he issued an edict on the faith.' },
  { give: 'e14' },
  { s: 'TEODOSIJE', t: 'Demophilus. Do you confess the faith of Nicaea, the one held by Damasus in Rome and Peter in Alexandria?' },
  { s: 'DEMOFIL', t: 'No, my lord. I confess the faith I have confessed for forty years.' },
  { s: 'TEODOSIJE', t: 'Then leave the churches of this city. I do not seek your blood. I seek the churches.' },
  { s: 'DEMOFIL', t: 'It is written: when they persecute you in one city, flee to another. I will serve beneath the walls.' },
  { n: 'Demophilus walks out upright. The emperor turns to Gregory.' },
  { s: 'TEODOSIJE', t: 'Father Gregory. God gives this church to you by my hands.' },
  { s: 'KOSMA', t: '(By my hands. God… by my hands. Something about this troubles me, and I don’t know what.)' },
  { choice: [
    { t: 'Ask yourself: does the truth depend on the emperor?', do: [
      { s: 'KOSMA', t: '(When the emperor was Arian, we were persecuted. Now the emperor is Orthodox, so we are in the imperial churches. Would the faith be any less true if the emperor had stayed Arian?)' },
      { s: 'EVAGRIJE', t: '(quietly) A good question. Don’t say it aloud. Not today.' },
      { teo: 'sjenka' } ] },
    { t: 'Rejoice in the victory', do: [
      { s: 'KOSMA', t: '(At last! Forty years in rooms, and now a cathedral!)' },
    ] },
  ] },
  { go: 'ulazak' },
];

S.ulazak = [
  { bg: 'cg_sunce', ch: null },
  { n: 'The morning is dark. Heavy clouds lie over the city as if it were winter. Soldiers line the streets, Arians on the rooftops. They watch in silence.' },
  { n: 'Gregory walks beside the emperor, small and pale, in plain vestments. Cosmas carries the Gospel behind them.' },
  { s: 'GLAS', t: 'Look! Even the sky frowns on him!' },
  { n: 'Then, just as they reach the church doors, the clouds part. A single ray of sun falls on the procession.', sym: 'zrak' },
  { s: 'GLAS', t: '…Gregory for bishop! Gregory!' },
  { s: 'GRIGORIJE', t: '(quietly, to Cosmas) Don’t trust the sun or the clouds, Cosmas. Nor the crowd. Yesterday it was throwing stones.' },
  { go: 'zidine' },
];

S.zidine = [
  { bg: 'pred_zidinama', ch: null },
  { n: 'A few days later. Beneath the city walls, the Arians hold their service in the open, before a wooden cross.' },
  { s: 'KOSMA', t: '(I only came to look. I don’t know why.)' },
  { n: 'Beside a bundle sits a girl with braids. Her eyes are red from weeping.' },
  { s: 'IRINA', t: 'Have you come to stare? You’re from that room. Gregory’s scribe.' },
  { s: 'IRINA', t: 'My father is a priest. Was. For twenty years he served in the Holy Apostles. Yesterday they threw him out with one bundle. Today we sleep here.' },
  { s: 'IRINA', t: 'Is it easier for you now? Is your God satisfied now?' },
  { s: 'KOSMA', t: '(The stone. I still carry it in my bag. The stone from Easter.)' },
  { choice: [
    { t: '“You stoned us at Easter.”', do: [
      { set: 'kamen' },
      { s: 'KOSMA', t: 'At Easter your people stoned the newly baptized. This stone fell by the font. Children were crying.' },
      { s: 'IRINA', t: 'My father didn’t throw. Nor did I. But there, now it’s your turn.' },
      { n: 'She turns away from you.' },
      { trez: -1 } ] },
    { t: 'Put the stone down on the ground', do: [
      { set: 'milost' },
      { n: 'You take the stone out of your bag and leave it on the ground, beside her bundle.' },
      { s: 'IRINA', t: 'What is that?' },
      { s: 'KOSMA', t: 'A stone that flew into our church at Easter. I kept it. I thought I would give it back to someone.' },
      { s: 'KOSMA', t: 'I won’t. Father Gregory says that being able to take revenge is revenge enough. Do you have bread?' },
      { s: 'IRINA', t: '(a long silence) …Not since yesterday.' },
      { s: 'KOSMA', t: 'Nikon the baker bakes even for those who disagree with him. I’ll come tomorrow.' },
      { teo: 'milost' } ] },
  ] },
  { s: 'IRINA', t: 'Go, scribe. Write down what it looks like when you win.' },
  { go: 'noc2' },
];

S.noc2 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'Night. Constantinople is Orthodox. Cosmas is a reader of the cathedral.' },
  { s: 'EVAGRIJE', t: 'Tonight the most cunning one comes, Cosmas. Pride. She comes when the others are defeated, and ascribes the victory to you.' },
  { mini: 'pomisli:gordost' },
  { mus: 'auto' },
  { go: 'atos2' },
];

S.atos2 = [
  { bg: 'kelija', ch: null },
  { s: 'TEODOR', t: 'Father, when Cosmas left the stone… I wouldn’t have done that. I would have thrown it.' },
  { s: 'NIL', t: 'I know.' },
  { s: 'TEODOR', t: 'And I think… I have been throwing stones at Barlaam. With words. I thought I was defending the hesychasts.' },
  { s: 'NIL', t: 'You were defending yourself, Theodore. The truth is not defended with stones. Nor is it defended by victory.' },
  { s: 'NIL', t: 'Now read about the Council. There they will fight for the Holy Spirit. Carefully.' },
  { go: 'sabor' },
];

S.sabor = [
  { bg: 'sabor381', ch: null },
  { card: ['The Second Ecumenical Council', 'Constantinople, May 381'] },
  { n: 'Some hundred and fifty bishops from the East. Meletius of Antioch presides, an old man who went into exile three times.' },
  { s: 'MELETIJE', t: 'Brethren. The faith of Nicaea is our faith. But today we must also say what was not said at Nicaea: who the Holy Spirit is.' },
  { s: 'MELETIJE', t: 'We have also invited the brethren who do not call the Spirit God. Eleusius of Cyzicus is with them. Let them speak.' },
  { s: 'GNISKI', t: '(to Cosmas, quietly) You are the reader with the ant? That ant is mine. Olympias lent it to you. And one day I will write about your bakers too. Ask about bread, and they tell you the Father is greater. This city is a theological market.' },
  { s: 'KOSMA', t: 'Nikon the baker is my friend, Your Grace.' },
  { s: 'GNISKI', t: 'Then greet Nikon for me. Such people are better than we are, because they care.' },
  { s: 'GNISKI', t: 'And take this. My brother’s diptych from Caesarea. On it is the doxology for which they attacked him. You may need it.' },
  { give: 'e13' },
  { go: 'meletije_smrt' },
];

S.meletije_smrt = [
  { bg: 'meletije_odaja', ch: null, mus: 'tisina' },
  { n: 'But already in the first days of the Council, Meletius took to his bed.' },
  { s: 'MELETIJE', t: 'Gregory… you take the Council. You know more about the Spirit than all of us.' },
  { s: 'GRIGORIJE', t: 'Father, I am not made for this. I am made for the desert and for poems.' },
  { s: 'MELETIJE', t: 'That is why you are made for this.' },
  { n: 'Meletius of Antioch reposed a few days later. Gregory of Nyssa gave the funeral oration. The whole city mourned him.' },
  { s: 'KOSMA', t: '(Who will hold the bishops together now?)' },
  { mus: 'auto' },
  { go: 'priprema' },
];

S.priprema = [
  { bg: 'kosmina_soba', ch: null },
  { n: 'The night before the debate with the Pneumatomachians. Gregory sends Cosmas his notes, and Evagrius comes to read them together.' },
  { s: 'EVAGRIJE', t: 'Eleusius will say: the Spirit is either begotten or unbegotten. That is his trap. Look at what the Lord said about the Spirit at the Last Supper.' },
  { give: 'e10' },
  { s: 'EVAGRIJE', t: 'And he will say: Scripture nowhere calls the Spirit God. For that you need the apostle Peter and Ananias.' },
  { s: 'EVAGRIJE', t: 'And Father Gregory preached on this last year: God revealed Himself gradually, as eyes grow used to light.' },
  { teo: 'postepeno' },
  { give: 'e12' },
  { s: 'KOSMA', t: 'Evagrius, you would do this better than I.' },
  { s: 'EVAGRIJE', t: 'Perhaps. But I love to win. That is why I should not be the one to go.' },
  { go: 'r2_uvod' },
];

S.r2_uvod = [
  { bg: 'sabor381', ch: null },
  { card: ['Debate II', 'Who is the Holy Spirit?'] },
  { s: 'GRIGORIJE', t: 'Brethren, I am weak, and my voice is weak. My reader Cosmas carries my notes. Let him ask in my place.' },
  { s: 'ELEVSIJE', t: 'A reader? Very well. Let him ask. I have been an ascetic for thirty years, and I have nothing to be ashamed of.' },
  { s: 'EVAGRIJE', t: '(quietly) Eleusius is not Eunomius, Cosmas. He is honest. He is afraid of adding to Scripture. Do not humiliate him. Show him Scripture.' },
  { pov: 'show' },
  { testimony: 'r2' },
];

S.T.r2 = {
  title: 'Testimony: “On the Spirit”',
  who: 'ELEVSIJE',
  st: [
    '“We confess the Father and the Son. The Spirit we honor, but we do not call Him God.”',
    '“Scripture nowhere says: the Spirit is God. I do not add to Scripture.”',
    '“The Spirit is either unbegotten or begotten. If unbegotten, we have two Fathers. If begotten, we have two Sons.”',
    '“Therefore the Spirit is a creature, the highest of the ministering spirits.”',
    '“We worship the Father through the Son, in the Spirit. Not the Spirit.”',
  ],
  press: {
    0: [
      { s: 'KOSMA', t: 'You honor Him, but you don’t call Him God. Why?' },
      { s: 'ELEVSIJE', t: 'Because I do not know that He is God. And what I do not know, I do not say. That is humility, young man.' },
    ],
    1: [
      { s: 'KOSMA', t: 'Scripture doesn’t say it openly?' },
      { s: 'ELEVSIJE', t: 'Show me the verse: “The Spirit is God.” There is none. For the Son there is: “and the Word was God”. For the Spirit there is not.' },
      { s: 'GRIGORIJE', t: '(quietly, from his seat) Cosmas. Remember what I preached. The Old Testament proclaimed the Father clearly, and the Son dimly. The New proclaimed the Son, and hinted at the Spirit. God accustomed us to the light gradually.' },
      { teo: 'postepeno' },
      { s: 'KOSMA', t: '(Good. But he wants a verse. Is there a verse in which what is said to the Spirit is said to God?)' },
    ],
    2: [
      { s: 'KOSMA', t: 'Either unbegotten or begotten?' },
      { s: 'ELEVSIJE', t: 'There are only those two ways. A third I do not know. Either He is a second Father, or a second Son, or a creature. Choose.' },
      { s: 'KOSMA', t: '(Only two? What did the Lord say about the Spirit at the Last Supper?)' },
    ],
    '2b': [
      { s: 'ELEVSIJE', t: 'Then what is procession? Explain it to me!' },
      { s: 'GRIGORIJE', t: '(rising, slowly) You explain to me, Eleusius, the unbegottenness of the Father, and I will explain to you the begetting of the Son and the procession of the Spirit. And we shall both go mad for prying into the mysteries of God.' },
      { n: 'Silence. Then quiet laughter on the benches, and for the first time Eleusius smiles.' },
    ],
    3: [
      { s: 'KOSMA', t: 'A creature? Like the angels?' },
      { s: 'ELEVSIJE', t: 'The highest of all. A minister of the Son, as the angels are ministers. What is dishonest in that?' },
      { s: 'KOSMA', t: '(But in whose name were we baptized? In the name of a minister?)' },
    ],
    4: [
      { s: 'KOSMA', t: 'You don’t worship the Spirit?' },
      { s: 'ELEVSIJE', t: 'I worship in the Spirit. Not the Spirit. So the ancients spoke, and so I speak. I do not love novelties.' },
      { s: 'KOSMA', t: '(And how did Basil end the prayer? How does the Church pray?)' },
    ],
  },
  layers: [
    { at: 2, ev: 'e10', rep: [2, '“Procession? What is procession? Explain it to me!”', '2b'], teo: 'ishodjenje', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'There are not only two ways, Your Grace. The Lord Himself said: “The Spirit of truth, who proceeds from the Father.”' },
      { s: 'KOSMA', t: 'Not begotten. Not unbegotten. He proceeds. A third way of existing from the Father. Neither a second Father, nor a second Son.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { s: 'ELEVSIJE', t: 'Procession? What is procession? Explain it to me!' },
    ] },
    { at: 3, ev: 'e11', teo: 'duh_bog', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'Your Grace, in whose name were you baptized? And in whose name do you baptize?' },
      { s: 'ELEVSIJE', t: 'In the name of the Father and of the Son and of the Holy Spirit. As the Lord commanded.' },
      { s: 'KOSMA', t: 'The Lord did not baptize us in the name of the Father, the Son and an angel. If the Spirit is a creature, then we were baptized in the name of a creature, together with God.' },
      { s: 'KOSMA', t: 'And baptism deifies us. But if the Spirit is of my rank, how can He make me god? Let Him first become God Himself, and then let Him deify me.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { n: 'Eleusius sits down. For a long time he looks at the floor.' },
    ] },
    { at: 1, ev: 'e12', then: [
      { fx: 'stani' },
      { s: 'KOSMA', t: 'You ask for a verse, Your Grace. The apostle Peter says to Ananias: “Why has Satan filled your heart to lie to the Holy Spirit?” And right after: “You have not lied to men, but to God.”' },
      { s: 'KOSMA', t: 'Whoever lies to the Spirit has lied to God. Scripture does not say it in one word, but it says it in one sentence.' },
      { fx: 'shake', who: 'ELEVSIJE' },
      { pov: 1 },
    ] },
  ],
  bonus: { at: 4, ev: 'e13', teo: 'doksologija', then: [
    { fx: 'stani' },
    { s: 'KOSMA', t: 'Basil the Great in Caesarea ended the prayer: “Glory to the Father with the Son, with the Holy Spirit.” They accused him of novelty. And he asked: does the Church glorify creatures?' },
    { s: 'KOSMA', t: 'As the Church prays, so she believes. If we glorify the Spirit with the Father and the Son, then we confess Him equal in honor.' },
    { s: 'ELEVSIJE', t: 'Basil… I knew him. He was an ascetic such as I am not.' }, { pov: 1 },
  ] },
  special: {
    e14: [{ s: 'ELEVSIJE', t: 'An imperial edict? Faith is not proven with an imperial seal, young man. Shame on you for bringing it out.' }, { s: 'GRIGORIJE', t: '(quietly) He is right about that, Cosmas.' }],
    e3: [{ s: 'ELEVSIJE', t: 'Moses and the cloud. Lovely. But I do not claim to know God. That is exactly why I say no more than is written.' }],
  },
  wrong: [
    [{ s: 'GRIGORIJE', t: 'Cosmas, the Council does not listen to guesses. Carefully.' }],
    [{ s: 'ELEVSIJE', t: 'I don’t see how that refutes what I said.' }, { n: 'Muttering on the benches.' }],
    [{ s: 'EPISKOP', t: 'Let the reader prepare, and let him come tomorrow.' }],
  ],
  done: 'r2_finale',
};

S.r2_finale = [
  { bg: 'sabor381', ch: null },
  { s: 'ELEVSIJE', t: 'You spoke well, young man. But I cannot sign. I said this to my people twenty years ago, and I cannot betray them now.' },
  { s: 'ELEVSIJE', t: 'I would rather confess Arianism than the consubstantiality of the Spirit. At least I am consistent.' },
  { n: 'Eleusius rises. With him rise thirty-six bishops, and they leave the Council.' },
  { s: 'KOSMA', t: '(I won the debate. And he left. This does not feel like a victory.)' },
  { s: 'GRIGORIJE', t: 'A debate is not won so that someone leaves, Cosmas. But sometimes he leaves. Pray for him.' },
  { n: 'The Council now writes the article on the Holy Spirit. Gregory gives Cosmas the task of putting the text together from the notes.' },
  { mini: 'simvol' },
  { go: 'egipcani' },
];

S.simvol_found = [
  { s: 'KOSMA', t: '“And in the Holy Spirit, the Lord, the Giver of Life, who proceeds from the Father, who with the Father and the Son is together worshipped and glorified, who spoke through the prophets.”' },
  { s: 'KOSMA', t: 'Father… it doesn’t say “God” here.' },
  { s: 'GRIGORIJE', t: 'It doesn’t. I wanted it to. The bishops wanted to leave the door open to the wavering.' },
  { s: 'GRIGORIJE', t: 'But look: the Lord. The Giver of Life. Glorified with the Father and the Son. Everything said here of the Spirit is said only of God. The Church spoke the truth more quietly than I would. But she spoke it.' },
  { teo: 'simvol' },
];
S.simvol_missed = [
  { s: 'GRIGORIJE', t: '(taking the tablet) No, my son. “The Lord, the Giver of Life, who proceeds from the Father, who with the Father and the Son is together worshipped and glorified, who spoke through the prophets.”' },
  { s: 'GRIGORIJE', t: 'Not one word about a creature or a minister. The Spirit is not a servant. He is the Lord.' },
];

S.egipcani = [
  { bg: 'luka_carigrad', ch: null },
  { n: 'At the end of May an Egyptian ship arrives in the harbor. Timothy of Alexandria and the bishops of Egypt come, late, to the Council.' },
  { s: 'EGIPCANIN', t: 'Who is Gregory to preside? He was ordained for Sasima, and now he is in Constantinople. The canon of Nicaea forbids moving from see to see.' },
  { s: 'KOSMA', t: 'But last year you ordained Maximus here at night, in a flute player’s house!' },
  { s: 'EVAGRIJE', t: '(grabbing his arm) Cosmas. No.' },
  { bg: 'sabor381' },
  { n: 'For days the dispute goes on. Not about the Spirit, not about the Trinity, but about who will sit in which chair.' },
  { go: 'oprostaj' },
];

S.oprostaj = [
  { bg: 'cg_oprostaj', ch: null, mus: 'tisina' },
  { n: 'Gregory stands before the Council. He takes off his omophorion and lays it on the empty throne.' },
  { s: 'GRIGORIJE', t: 'Brethren. You gathered for the faith, and you quarrel over me. I cannot watch it.' },
  { s: 'GRIGORIJE', t: 'I will be your prophet Jonah. I did not raise this storm, but I give myself to save the ship. Take me and throw me into the sea.', sym: 'golub' },
  { s: 'GRIGORIJE', t: 'I never even wanted this see. I am going back to Nazianzus, to my books and my silence.' },
  { s: 'KOSMA', t: '(No! We defeated Eunomius. We exposed Maximus. The Council confessed the Spirit. And he is leaving?)' },
  { choice: [
    { t: '“Father, stay! You must not let them win!”', do: [
      { s: 'KOSMA', t: 'Father, stay! If you leave, they have won!' },
      { s: 'GRIGORIJE', t: 'Who, Cosmas? Who has won? There are no enemies here. There are brethren who have grown tired. And I do not want to be the victory of any side.' },
      { trez: -1 } ] },
    { t: 'Be silent, and kiss his hand', do: [
      { n: 'You come forward and kiss his hand. You have no words.' },
      { s: 'GRIGORIJE', t: 'Thank you, my son. You have learned what I have been learning all my life: sometimes renunciation is the only victory that remains.' },
    ] },
  ] },
  { teo: 'jona' },
  { n: 'As the new bishop of Constantinople the Council elects Nectarius, an old senator who had not even been baptized. They baptize him, and within days he becomes bishop.' },
  { mus: 'auto' },
  { go: 'noc3' },
];

S.noc3 = [
  { bg: 'kosmina_soba', ch: null, mus: 'tisina' },
  { n: 'The last night before Gregory’s departure. Cosmas sits in his little room. Everything seems meaningless to him.' },
  { s: 'EVAGRIJE', t: '(at the door) This is acedia, Cosmas. The noonday demon, even though it is midnight. It tells you that all is in vain, that you should leave, change your cell.' },
  { s: 'EVAGRIJE', t: 'Do not flee your cell. Stay. Your cell will teach you everything.' },
  { mini: 'pomisli:akedija' },
  { mus: 'auto' },
  { go: 'epilog' },
];

S.epilog = [
  { bg: 'luka_carigrad', ch: null },
  { cap: 'Constantinople, June 381' },
  { n: 'Dawn in the harbor. Gregory boards a small ship for Cappadocia. Only a few see him off.' },
  { s: 'OLIMPIJADA', t: 'Father, write to me. And eat.' },
  { s: 'GRIGORIJE', t: 'I will write to you, daughter. And don’t give everything to the poor. Leave something for yourself.' },
  { s: 'OLIMPIJADA', t: 'No chance, Father.' },
  { s: 'GRIGORIJE', t: 'Cosmas. You stay here. Nectarius is a good man, and he will need someone who knows where the books are.' },
  { s: 'KOSMA', t: 'Father… what should I write at the end?' },
  { s: 'GRIGORIJE', t: 'Write that the Holy Spirit is the Lord. That we glorify Him with the Father and the Son. And that Gregory left, and the faith remained. The rest is not important.' },
  { if: 'milost', then: [
    { n: 'On the quay, in the distance, stands a girl with braids and a basket of bread. She looks at the ship. She nods to you.' },
    { s: 'KOSMA', t: '(Irene. Nikon gives her bread every morning. She did not come to our church. But she came here.)' },
  ], else: [
    { s: 'KOSMA', t: '(Sometimes I remember that girl beneath the walls. I never went back to her.)' },
  ] },
  { n: 'The ship sets sail. Gregory stands at the stern and does not wave. He only blesses the city, with the sign of the cross, until it vanishes in the haze.', sym: 'golub' },
  { bg: 'anastasija' },
  { n: 'The same day. In the Anastasia, which no one now calls the cathedral, sits an older man in a senator’s toga over a white baptismal robe. The water of baptism is still wet in his hair.' },
  { s: 'NEKTARIJE', t: 'You are Cosmas? Gregory told me to ask you about everything. Sit down. I am Nectarius. Eight days ago I was a senator. Three days ago I was a catechumen. Today I am a bishop. Ask me how I feel.' },
  { s: 'KOSMA', t: 'How do you feel, Your Grace?' },
  { s: 'NEKTARIJE', t: 'Like a man thrown into the sea to learn to swim. Tell me one thing, my son, but honestly. What is this “procession”? The whole Council talks about it, and I am ashamed to ask the bishops.' },
  { s: 'KOSMA', t: 'Father Gregory told Eleusius: you explain to me the unbegottenness of the Father, and I will explain to you the procession of the Spirit, and we shall both go mad for prying into the mysteries of God.' },
  { s: 'NEKTARIJE', t: '(laughs aloud) Then the two of us will stay in our right minds. I like that.' },
  { s: 'NEKTARIJE', t: 'Seriously, Cosmas. I do not know theology. I only know how to govern people, and people today are quarreling. I need someone who knows where the books are, and who will tell me when I am talking nonsense.' },
  { s: 'KOSMA', t: 'I am only a reader, Your Grace.' },
  { s: 'NEKTARIJE', t: 'And I am only a senator. So you see where we both are. God seems to like working with what He has.' },
  { mus: 'kraj' },
  { bg: 'kelija' },
  { cap: 'Holy Mountain, 1340' },
  { s: 'TEODOR', t: 'Father, I’ve finished. Gregory left, and the faith remained.' },
  { s: 'NIL', t: 'And what did you learn about Barlaam?' },
  { s: 'TEODOR', t: 'That Eunomius says: I know God completely. And Barlaam says: I know God only through created things, and everything that reaches me is created. And the Fathers say…' },
  { s: 'TEODOR', t: 'The Fathers say that we do not know God in His essence, but we know Him through His energies. And that those energies are not something created, but God Himself coming down to us.' },
  { s: 'NIL', t: 'The light on Tabor, Theodore?' },
  { s: 'TEODOR', t: '…Is not created. It is His energy, ἐνέργεια. God Himself, giving Himself, though His essence remains beyond reach.' },
  { s: 'NIL', t: '(smiling for the first time) That is not mine. It is Gregory’s, and Basil’s, and Palamas’s. We only keep what they gave us.' },
  { s: 'NIL', t: 'Now go and sleep. Tomorrow we begin the third volume.' },
  { bg: 'biblioteka' },
  { s: 'JOVAN', pos: 'l', t: 'The Second Ecumenical Council completed the Creed. We confess it to this day, at every Liturgy, with that article on the Holy Spirit.' },
  { s: 'JOVAN', t: 'Gregory died about the year 390, on the family estate at Arianzus, in the silence he had sought all his life. The Church calls him the Theologian. She calls only three so: John, him, and Symeon the New.' },
  { s: 'JOVAN', pos: 'c', sym: 'golub', t: 'But after the Spirit came the question of Christ Himself, and of His Mother. That is a story for Ephesus. My lamp is going out, traveler. Until next time.' },
  { end: 1 },
];

const MINI = {
  pomisli: {
    sets: {
      tuga: [
        { t: ['All the churches in the city are theirs.', 'Forty years, and we haven’t moved a single stone.', 'Your effort is in vain, Cosmas.'] },
        { t: ['Father Gregory is ill.', 'Perhaps he won’t even live to see spring.', 'What will you do then? You’ll be alone.'] },
        { g: 1, t: 'Why are you cast down, O my soul? Hope in God.' },
        { t: ['At Easter the children were crying.', 'And God was silent.', 'Where was God that night?'] },
      ],
      gordost: [
        { t: ['You defeated Eunomius.', 'You exposed Maximus.', 'Without you Gregory would be lost.'] },
        { t: ['Now you are a reader of the cathedral.', 'The emperor saw you beside the Gospel.', 'Soon you’ll be a deacon, then a bishop.'] },
        { g: 1, t: 'What do you have that you did not receive? And if you received it, why do you boast?' },
        { t: ['Irene is an Arian.', 'She was wrong, and you were right.', 'Let her feel what it’s like now.'] },
      ],
      akedija: [
        { t: ['Gregory is leaving.', 'It was all in vain.', 'Leave everything and go to the desert.'] },
        { t: ['The bishops quarrel over chairs.', 'This Church is not what you thought.', 'There is no point in praying here.'] },
        { g: 1, t: 'Lord, You are my cell. I will stay.' },
        { t: ['You’ll pray tomorrow.', 'Tonight you are too tired.', 'God knows you are tired.'] },
      ],
    },
  },
  simvol: {
    q: 'Put together the article of the Creed on the Holy Spirit.',
    head: 'And in the Holy Spirit,',
    gr: ['Καὶ εἰς τὸ Πνεῦμα τὸ Ἅγιον', 'τὸ Κύριον', 'τὸ ζωοποιόν', 'τὸ ἐκ τοῦ Πατρὸς ἐκπορευόμενον', 'τὸ σὺν Πατρὶ καὶ Υἱῷ συμπροσκυνούμενον καὶ συνδοξαζόμενον', 'τὸ λαλῆσαν διὰ τῶν Προφητῶν'],
    parts: ['the Lord', 'the Giver of Life', 'who proceeds from the Father', 'who with the Father and the Son is together worshipped and glorified', 'who spoke through the prophets'],
    bad: ['the created one', 'the minister of the Son', 'like unto the Son'],
    why: ['The Spirit is not a creature. What deifies is not created.', 'So the Pneumatomachians speak. The Spirit is not a servant, but the Lord.', '“Like” means other. That iota already fell at Nicaea.'],
  },
};

const BGTRACK = { carigrad: 'nikeja', anastasija: 'nikeja', krstionica: 'tisina', cg_kamenovanje: 'tisina', anastasija_kamenje: 'tisina', pekara: 'nikeja', forum: 'nikeja', arijanska_crkva: 'sabor', olimpijadina_kuca: 'nikeja', luka_carigrad: 'nikeja', kosmina_soba: 'tisina', kuca_frulasa: 'nikeja', palata: 'sabor', cg_sunce: 'sabor', pred_zidinama: 'tisina', sabor381: 'sabor', meletije_odaja: 'tisina', cg_oprostaj: 'tisina', kareja: 'atos' };

const VOICE = { KOSMA: [540, 'triangle'], GRIGORIJE: [300, 'triangle', .85], OLIMPIJADA: [640, 'triangle', .8], EVAGRIJE: [430, 'triangle'], MELETIJE: [225, 'triangle', .85], GNISKI: [340, 'triangle'], TEODOSIJE: [215, 'square', .5], DEMOFIL: [260, 'sawtooth', .45], ELEVSIJE: [255, 'square', .45], EVNOMIJANAC: [420, 'sawtooth', .45], MAKSIM: [360, 'sawtooth', .5], IRINA: [600, 'triangle', .8], PEKAR: [330, 'square', .5], EGIPCANIN: [280, 'square', .45], MORNAR: [240, 'square', .5], NEKTARIJE: [250, 'triangle', .8], GLAS: [310, 'square', .4] };

const UI = { sub: 'Case II · Constantinople, 379–381', endH: 'End of Case II', tease: 'Case III — Ephesus, 431.<br>The Mother they wanted to rename.', docTitle: 'Not One Iota — Case II', povT: 'The listeners’ trust', povUp: 'The listeners’ trust rises', povLost: 'The listeners have left you' };

return { C, EV, TEO, S, MINI, MIN, BGTRACK, VOICE, UI, HERO: 'KOSMA', TITLEBG: 'carigrad' };
})();
