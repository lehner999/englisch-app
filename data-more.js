/* Unregelmäßige Verben: Grundform | past simple | past participle | deutsch
   (Reihenfolge = Verteilung auf die 13 Units, je 8–9 Verben) */
const VERBS=`
be | was / were | been | sein
have | had | had | haben
do | did | done | tun, machen
go | went | gone | gehen
see | saw | seen | sehen
come | came | come | kommen
get | got | got | bekommen
make | made | made | machen
freeze | froze | frozen | frieren
steal | stole | stolen | stehlen
hide | hid | hidden | verstecken
find | found | found | finden
break | broke | broken | brechen
know | knew | known | wissen, kennen
lie | lay | lain | liegen
run | ran | run | laufen, rennen
catch | caught | caught | fangen
fly | flew | flown | fliegen
say | said | said | sagen
tell | told | told | erzählen, sagen
speak | spoke | spoken | sprechen
hear | heard | heard | hören
take | took | taken | nehmen
leave | left | left | verlassen, abfahren
blow | blew | blown | blasen, wehen
shake | shook | shaken | schütteln
earn | earned | earned | verdienen
pay | paid | paid | bezahlen
write | wrote | written | schreiben
choose | chose | chosen | wählen
teach | taught | taught | unterrichten
lead | led | led | führen
send | sent | sent | schicken
understand | understood | understood | verstehen
mean | meant | meant | bedeuten, meinen
eat | ate | eaten | essen
drink | drank | drunk | trinken
cut | cut | cut | schneiden
put | put | put | legen, stellen
bring | brought | brought | bringen
feed | fed | fed | füttern
buy | bought | bought | kaufen
burn | burnt / burned | burnt / burned | brennen, verbrennen
grow | grew | grown | wachsen, anbauen
give | gave | given | geben
throw | threw | thrown | werfen
build | built | built | bauen
keep | kept | kept | behalten, aufbewahren
think | thought | thought | denken
begin | began | begun | beginnen
rise | rose | risen | steigen
swim | swam | swum | schwimmen
drive | drove | driven | fahren (Auto)
ride | rode | ridden | reiten, (Rad) fahren
sleep | slept | slept | schlafen
lose | lost | lost | verlieren
sit | sat | sat | sitzen
bite | bit | bitten | beißen
sting | stung | stung | stechen
win | won | won | gewinnen
sing | sang | sung | singen
spend | spent | spent | ausgeben, verbringen
read | read | read | lesen
learn | learnt / learned | learnt / learned | lernen
forget | forgot | forgotten | vergessen
draw | drew | drawn | zeichnen
beat | beat | beaten | schlagen, besiegen
stick | stuck | stuck | kleben
fall | fell | fallen | fallen
feel | felt | felt | fühlen
hurt | hurt | hurt | wehtun, verletzen
bleed | bled | bled | bluten
wake | woke | woken | aufwachen
hold | held | held | halten
stand | stood | stood | stehen
shine | shone | shone | scheinen
sell | sold | sold | verkaufen
cost | cost | cost | kosten
lend | lent | lent | leihen
fight | fought | fought | kämpfen
wear | wore | worn | tragen (Kleidung)
let | let | let | lassen
forgive | forgave | forgiven | verzeihen
shut | shut | shut | schließen
deal | dealt | dealt | handeln, austeilen
spell | spelt / spelled | spelt / spelled | buchstabieren
dream | dreamt / dreamed | dreamt / dreamed | träumen
become | became | become | werden
tear | tore | torn | zerreißen
show | showed | shown | zeigen
meet | met | met | treffen
hit | hit | hit | schlagen, treffen
set | set | set | setzen, festlegen
light | lit | lit | anzünden
shoot | shot | shot | schießen
sink | sank | sunk | sinken
dig | dug | dug | graben
seek | sought | sought | suchen
slide | slid | slid | rutschen
spread | spread | spread | (sich) ausbreiten
hang | hung | hung | hängen
ring | rang | rung | läuten, klingeln
forbid | forbade | forbidden | verbieten
upset | upset | upset | aufregen, kränken
smell | smelt / smelled | smelt / smelled | riechen
sweep | swept | swept | kehren
swing | swung | swung | schwingen
bend | bent | bent | biegen
bet | bet | bet | wetten
flee | fled | fled | fliehen
quit | quit | quit | aufhören, kündigen
`;

/* Lese- und Hörtexte, einer pro Unit. Fragen: "Frage | richtig | falsch | falsch" */
const READS={
1:{t:'The ghost of Kilbeg Castle',x:`Last October, Aoife and her cousin Liam were staying with their grandparents in the west of Ireland. One evening a terrible storm hit the village. Thunder was crashing and lightning was flashing over the old castle on the cliff. While the two children were looking out of the window, they saw a light in the castle tower. "Nobody has lived there for a hundred years," Grandad said. "People say a ghost walks there on stormy nights." The next morning the children walked up to the castle. The door was open and there were fresh footprints on the dusty floor. In the tower they found a torch and a sleeping bag. Suddenly a young man appeared. He was a student who was writing a book about Irish legends. He wanted to spend a night in a haunted castle. "So I am your ghost," he laughed.`,q:`
Where were Aoife and Liam staying? | with their grandparents in the west of Ireland | at a hotel in Dublin | in an old castle
What did the children see during the storm? | a light in the castle tower | a ghost at the window | a fire in the village
What did they find in the tower? | a torch and a sleeping bag | an old book and a key | a ghost and a cat
Who was the "ghost"? | a student writing about Irish legends | their grandad | a thief hiding from the police
`},
2:{t:'The fake message',x:`Last spring Tom's grandmother, Mrs Hill, got an email from her bank. At least, that was what she thought. The email said that someone had tried to log in to her account and that she had to confirm her password at once. Mrs Hill was worried, so she clicked on the link and typed in her details. Two days later she checked her bank account and got a terrible shock: somebody had stolen 900 euros! When Tom came to visit, she told him what had happened. Tom looked at the email and saw the problem immediately. The sender's address was strange and there were several spelling mistakes in the text. "Grandma, this was a phishing email," he explained. "Hackers had sent the same message to thousands of people." They called the bank and the police. Luckily, the bank gave Mrs Hill her money back. Since then Tom has shown her how to spot fake messages and how to create safe passwords.`,q:`
What did Mrs Hill think the email was from? | her bank | the police | her grandson
What did the email ask her to do? | confirm her password | send money to a friend | call the bank
How much money had been stolen? | 900 euros | 90 euros | 9,000 euros
How did Tom know the email was fake? | the address was strange and there were spelling mistakes | the bank had told him | the email was in German
`},
3:{t:'A miracle on the river',x:`In January 2009 a plane took off from LaGuardia Airport in New York with 155 people on board. Only two minutes later, it collided with a flock of birds and both engines stopped. The pilot, Captain Chesley Sullenberger, knew that the plane couldn't reach an airport. He told the passengers to get ready for an emergency landing. Then he did something amazing: he landed the plane on the Hudson River, right next to the skyscrapers of Manhattan. The passengers climbed out onto the wings while the cold water was rising. Ferries and boats rescued them quickly. Everybody survived. Later, a reporter asked the captain how he felt. He said that he had only done his job. But New Yorkers called it the "Miracle on the Hudson", and Sullenberger became a hero.`,q:`
What happened two minutes after take-off? | the plane hit a flock of birds | a passenger became ill | the plane was hit by lightning
Where did the plane land? | on the Hudson River | at another airport | on a road in Manhattan
How many passengers died? | nobody | two | 155
What did the captain say to the reporter? | that he had only done his job | that he was a hero | that he would never fly again
`},
4:{t:'My first job interview',x:`Last month I applied for a summer job at an animal shelter. I was really nervous before the interview because I had never had one before. My mum told me to make eye contact and to smile. The manager, Ms Patel, was very friendly. First she asked me why I wanted to work there. I told her that I loved animals and that I wanted to become a vet one day. Then she asked me if I had any experience. I said that I often looked after my neighbour's dogs. She also wanted to know whether I could work at weekends. Finally she asked me what my biggest weakness was. That was difficult! I said that I was sometimes a bit impatient. Two days later Ms Patel called me. I had got the job! The salary isn't high, but I think the experience will be useful for my career.`,q:`
Where did the writer apply for a job? | at an animal shelter | at a vet's practice | at a pet shop
What advice did Mum give? | to make eye contact and smile | to wear a suit | to talk a lot
What experience did the writer have? | looking after the neighbour's dogs | working in a zoo | helping at a farm
What did the writer say about weaknesses? | he was sometimes impatient | he was often late | he had no weaknesses
`},
5:{t:'The chocolate story',x:`Chocolate is made from cocoa beans, which grow in hot countries near the equator. The Maya and the Aztecs in Central America had used cocoa for hundreds of years before the Spanish arrived. They made a bitter, spicy drink from it and even used the beans as money. When the Spanish brought cocoa to Europe in the 16th century, people added sugar and milk. At first only rich people could afford it. Today Europeans eat more chocolate than anybody else in the world. Is chocolate unhealthy? It depends. Milk chocolate has got a lot of sugar and fat, so it is very fattening. Dark chocolate, however, has less sugar and contains some useful minerals. Doctors say that a little dark chocolate is fine, but you shouldn't eat too much of it. So enjoy a few pieces, but not the whole bar!`,q:`
Where do cocoa beans grow? | in hot countries near the equator | in the north of Europe | only in Spain
How did the Aztecs use cocoa? | for a spicy drink and as money | for medicine only | to make cakes
Who could buy chocolate when it first came to Europe? | only rich people | everybody | only children
What do doctors say about dark chocolate? | a little is fine | you should never eat it | it has more sugar than milk chocolate
`},
6:{t:'The plastic bag girls',x:`When Melati and Isabel Wijsen were only twelve and ten years old, they lived on the island of Bali in Indonesia. They loved the beaches, but they were shocked by the rubbish everywhere. Plastic bags were floating in the ocean and lying on the sand. The sisters decided to do something. They started a campaign called "Bye Bye Plastic Bags". They collected signatures for a petition, organised beach clean-ups with hundreds of volunteers and talked to shop owners. At first many adults didn't take them seriously. But the girls didn't give up. They even met the governor of Bali. In 2019 single-use plastic bags were banned on the island. Today their campaign has teams in many countries. Melati says, "If young people work together, they will change the world. You are never too young to make a difference."`,q:`
How old was Isabel when the campaign started? | ten | twelve | sixteen
What problem did the sisters see? | plastic rubbish on the beaches | too many tourists | dirty drinking water
What happened in 2019? | plastic bags were banned in Bali | the sisters moved to Europe | the campaign stopped
What is Melati's message? | you are never too young to make a difference | adults should solve the problems | plastic is not dangerous
`},
7:{t:'Postcard from Down Under',x:`Hi Grandma! We've been in Australia for two weeks now and I've already seen so many amazing things. We arrived in Sydney after a 22-hour flight. I had terrible jet lag for three days! We've visited the Opera House and we've walked across the Harbour Bridge. Last weekend we flew to Cairns and went snorkelling on the Great Barrier Reef. I saw a turtle and lots of colourful fish, but no sharks, luckily. Then we drove into the outback. It's so hot and empty there. We stayed at a campsite and slept in a tent. At night the sky was full of stars. Yesterday we visited a cultural centre and learnt a lot about Aboriginal people, who have lived here for more than 50,000 years. I haven't seen a koala in the wild yet, but Dad says we will tomorrow. See you soon! Love, Max`,q:`
How long has Max been in Australia? | two weeks | 22 hours | two months
What did Max see on the Great Barrier Reef? | a turtle and colourful fish | sharks | a crocodile
Where did they sleep in the outback? | in a tent at a campsite | in a hotel | in the car
What hasn't Max seen yet? | a koala in the wild | the Opera House | the Harbour Bridge
`},
8:{t:'Game over?',x:`Jake is fourteen and he loves playing video games. A year ago he used to play for about an hour a day. But then he discovered a new online game and everything changed. He started playing every evening until midnight. He stopped meeting his friends and he gave up football training. His marks at school got worse, and he was always tired. His parents were worried. "You're obsessed with that game," his mum said. At first Jake didn't want to listen. Then one day he forgot about his best friend's birthday party because he was playing. That was a shock. Jake decided to change something. Now he uses an app that counts his screen time. He plays only at the weekend and he has gone back to football. "I still enjoy gaming," he says, "but I don't want a game to control my life."`,q:`
How long did Jake use to play a year ago? | about an hour a day | all night | only at the weekend
What did Jake give up? | football training | school | his phone
What made Jake change? | he forgot his best friend's party | his teacher called his parents | his console broke
When does Jake play now? | only at the weekend | every evening until midnight | never
`},
9:{t:'What your body says',x:`Did you know that we don't only talk with words? Experts say that more than half of what we communicate comes from body language. When people are nervous, they often touch their face or play with their hair. When someone crosses their arms, it might mean that they don't agree with you, or maybe they are just cold. Eye contact is important too. If you look at people when you talk to them, they will think you are honest and confident. But be careful: gestures don't mean the same everywhere. In most countries, nodding your head means "yes". In Bulgaria, however, it can mean "no"! And the thumbs-up sign, which is positive for us, is rude in some parts of the world. So if you travel abroad, you should learn a little about the body language there.`,q:`
How much of our communication comes from body language? | more than half | about ten per cent | nothing
What do nervous people often do? | touch their face or play with their hair | laugh loudly | nod their heads
What do people think if you make eye contact? | that you are honest and confident | that you are rude | that you are nervous
What can nodding mean in Bulgaria? | no | yes | hello
`},
10:{t:'The real price of a T-shirt',x:`Have you ever wondered why some T-shirts cost only five euros? The answer is often that the people who make them earn very little. Many clothes are produced in factories in countries like Bangladesh. Some workers there work twelve hours a day, six days a week, and their wages are too low to feed their families. In some places even children have to work instead of going to school. Fair trade organisations want to change this. They make sure that workers get fair wages and that no child labour is used. Fair-trade clothes are a bit more expensive, but you know that nobody was exploited. What can you do? If everybody bought fewer clothes and better ones, the situation would improve. You could also buy second-hand clothes or swap them with friends. Remember: the cheapest T-shirt is the one you don't buy.`,q:`
Why are some T-shirts so cheap? | the workers earn very little | they are made by robots | they are made of paper
How long do some workers work? | twelve hours a day, six days a week | eight hours a day | only at weekends
What do fair trade organisations make sure of? | fair wages and no child labour | very low prices | fast delivery
What is NOT a tip from the text? | buy a new T-shirt every week | buy second-hand clothes | swap clothes with friends
`},
11:{t:'The book that changed my life',x:`I used to hate reading. Books were boring, I thought. Then my aunt, who works in a library, gave me a graphic novel for my birthday. It was about a girl whose parents had disappeared and who travelled to a strange world to find them. The pictures were amazing, and the plot was so gripping that I read it in one night. After that I wanted more. My aunt showed me the shelf where they keep fantasy and science fiction books. I borrowed three books at once. Now I read every evening before I go to sleep. My favourite author is a woman who lives in Scotland and writes about dragons and brave heroes. I've even started writing my own short stories. The main character is a boy who can talk to animals. Maybe one day my book will be in the library too!`,q:`
What did the writer think about books before? | they were boring | they were too expensive | they were scary
Who gave the writer the graphic novel? | an aunt who works in a library | a teacher | a classmate
What was the graphic novel about? | a girl looking for her parents | a boy who can talk to animals | dragons in Scotland
What has the writer started doing? | writing short stories | drawing comics | working in a library
`},
12:{t:'Living on the International Space Station',x:`The International Space Station, or ISS, was built by five space agencies from different countries. Its first parts were launched in 1998, and astronauts have lived on it since 2000. The ISS orbits the Earth about 16 times a day, so the astronauts see a sunrise every 90 minutes! Life in space is not easy. Because there is almost no gravity, everything floats. Water is drunk from bags with straws, and astronauts sleep in sleeping bags which are fixed to the wall. They have to exercise for two hours every day, or their muscles and bones would get weak. Many experiments are carried out on the ISS. For example, scientists want to find out how plants grow in space. One day this knowledge will be used for trips to Mars. Would you like to be an astronaut?`,q:`
When did astronauts start living on the ISS? | in 2000 | in 1998 | in 1969
How often do astronauts see a sunrise? | every 90 minutes | once a day | once a week
Why do astronauts have to exercise every day? | so their muscles and bones don't get weak | because they are bored | to save energy
What will the knowledge about plants be used for? | trips to Mars | building new rockets | cooking on Earth
`},
13:{t:'Plans for the summer',x:`School finishes in three weeks, and Lena can't wait! Her family is going to spend two weeks by the sea in Croatia. Their train leaves Vienna on 5 July at 7.30 in the morning, and they arrive in Split in the evening. They have rented a small apartment near the beach. Lena wants to learn to dive, so she has booked a course at a diving school. It starts on the first Monday of the holidays. Her brother Max isn't so excited about the beach. He would rather go to a summer camp in the mountains with his friends. In the end their parents found a solution: Max is going to join the family for the first week, and after that he will go to the camp in Tyrol. In August Lena is going to work at her aunt's ice-cream shop for two weeks to earn some money. "This will be the best summer ever," she says.`,q:`
Where is Lena's family going on holiday? | to Croatia | to Tyrol | to Italy
When does their train leave Vienna? | on 5 July at 7.30 in the morning | on the first Monday of the holidays | in August
What does Lena want to learn? | to dive | to surf | to sail
What is Lena going to do in August? | work at her aunt's ice-cream shop | go to a summer camp | stay in Split
`},
14:{t:'A second chance for Bella',x:`Bella is a dog who used to live on the streets of a small town in Romania. She was thin, hungry and scared of people. One winter day volunteers from an animal rescue group found her and took her to a shelter. At first Bella used to hide in the corner of her cage. She didn't trust anybody. But the volunteers were patient. Every day they sat next to her and talked to her quietly. After a few weeks she started to wag her tail. Six months later a family from Lower Austria adopted her. Today Bella sleeps on a soft bed and goes for long walks in the forest. Animal welfare groups say that thousands of animals still live like Bella used to. They ask people to adopt pets from shelters instead of buying them, and to never leave a pet alone when they go on holiday. "Animals have feelings too," one volunteer says. "They deserve respect."`,q:`
Where did Bella use to live? | on the streets of a town in Romania | in a forest in Austria | at a farm in Hungary
How did Bella behave in the shelter at first? | she used to hide in the corner | she barked at everybody | she played with the other dogs
Who adopted Bella? | a family from Lower Austria | one of the volunteers | a farmer in Romania
What do animal welfare groups ask people to do? | adopt pets from shelters | buy pets from good shops | take pets on holiday by plane
`}
};
