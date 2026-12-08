/* Grammatik der 4. Klasse AHS. Übungszeilen:
   "Satz mit ___ | richtig | falsch | falsch # Tipp"   oder   "o:Satz in richtiger Reihenfolge."  */
const GRAMMAR={
present:{t:'Present simple & progressive',de:'Gegenwart: einfach und Verlaufsform (Wiederholung)',ex:`
<p><b>Present simple</b> für Gewohnheiten, Fakten und Regelmäßiges: <i>I <b>play</b> football every Friday. She <b>lives</b> in Dublin.</i></p>
<p>Signalwörter: <i>always, usually, often, sometimes, never, every day, on Mondays</i>. Bei he/she/it das <b>-s</b> nicht vergessen!</p>
<p><b>Present progressive</b> (am/is/are + -ing) für das, was <b>gerade jetzt</b> passiert oder nur vorübergehend ist: <i>Look! It <b>is raining</b>. I<b>'m staying</b> with my aunt this week.</i></p>
<p>Signalwörter: <i>now, at the moment, look!, listen!, today, this week</i>.</p>
<p><b>Stative verbs</b> (Zustandsverben) stehen fast nie in der -ing-Form: <i>like, love, hate, want, need, know, believe, understand, mean, belong, own</i>. Also: <i>I <b>know</b> the answer</i> (nicht: I'm knowing).</p>`,q:`
Listen! Somebody ___ at the door. | is knocking | knocks | knock # listen! → gerade jetzt
My grandma ___ in Galway. | lives | is living | live # Fakt, he/she/it → -s
We usually ___ to school by bus. | go | are going | goes # usually → present simple
Look! The children ___ in the rain. | are dancing | dance | dances # look! → progressive
I ___ what you mean. | know | am knowing | knows # know ist ein stative verb
___ you like Irish music? | Do | Are | Does # Frage im present simple mit do
He ___ his homework at the moment. | is doing | does | do # at the moment
This bike ___ to my brother. | belongs | is belonging | belong # belong = stative verb
She never ___ coffee. | drinks | is drinking | drink # never → present simple
What ___ you doing right now? | are | do | is # right now → progressive
o:My sister is watching a film at the moment.
o:Does your dad often work at the weekend?
`},
pastcont:{t:'Past continuous',de:'Verlaufsform der Vergangenheit',ex:`
<p>Bildung: <b>was / were + -ing</b>: <i>I <b>was reading</b>. They <b>were sleeping</b>.</i></p>
<p>Verwendung: Eine Handlung war <b>gerade im Gange</b> (die längere Handlung), als etwas anderes passierte (past simple, die kurze Handlung):</p>
<p><i>I <b>was walking</b> home <b>when</b> it <b>started</b> to rain.</i></p>
<p><b>while</b> + past continuous: <i><b>While</b> we <b>were having</b> dinner, the lights went out.</i></p>
<p>Zwei Handlungen gleichzeitig im Gange: <i>Mum <b>was cooking</b> while Dad <b>was watching</b> TV.</i></p>
<p>Verneinung: <i>wasn't / weren't + -ing</i>. Frage: <i><b>Were</b> you <b>sleeping</b>?</i></p>`,q:`
I ___ TV when the phone rang. | was watching | watched | were watching # längere Handlung → was + -ing
While we ___ along the cliffs, it started to rain. | were walking | walked | was walking # while + past continuous, we → were
She ___ when she heard a strange noise. | was sleeping | slept | were sleeping # längere Handlung
When the ghost appeared, the children ___. | screamed | was screaming | scream # die kurze, plötzliche Handlung → past simple
What ___ you doing at 8 o'clock last night? | were | was | did # you → were
At 10 o'clock yesterday it ___ heavily. | was raining | were raining | is raining # zu einem Zeitpunkt im Gange
They ___ playing football when the storm came. | were | was | did # they → were
I was reading a book when my friend ___. | called | was calling | calls # kurze Handlung unterbricht
He ___ listening to the teacher, so he didn't know the answer. | wasn't | weren't | didn't # he → wasn't
While Dad was cooking, I ___ the table. | was setting | set | am setting # zwei gleichzeitige Handlungen
o:We were walking home when it started to snow.
o:What were you doing when the lights went out?
`},
pastperf:{t:'Past perfect',de:'Vorvergangenheit',ex:`
<p>Bildung: <b>had + past participle</b> (3. Form): <i>I <b>had finished</b>. She <b>had gone</b>.</i></p>
<p>Verwendung: Etwas war <b>schon vorher</b> passiert, bevor etwas anderes in der Vergangenheit geschah.</p>
<p><i>When the police arrived, the thief <b>had</b> already <b>escaped</b>.</i> (Zuerst floh der Dieb, dann kam die Polizei.)</p>
<p>Typische Wörter: <i>after, before, already, just, by the time, because, so</i>.</p>
<p><i><b>After</b> she <b>had eaten</b>, she went to bed.</i> – <i>He was tired <b>because</b> he <b>hadn't slept</b>.</i></p>
<p>Verneinung: <i>hadn't + 3. Form</i>. Frage: <i><b>Had</b> you <b>seen</b> him before?</i></p>`,q:`
When we got to the station, the train ___. | had already left | already left | has already left # zuerst fuhr der Zug ab → past perfect
The detective found out that the butler ___ the jewels. | had stolen | stole | has stolen # Diebstahl war vorher
After she ___ her homework, she went out. | had done | has done | have done # after + past perfect
I was hungry because I ___ breakfast. | hadn't eaten | didn't ate | haven't eaten # Grund liegt vorher
___ you ever been to Ireland before that trip? | Had | Have | Did # Erfahrung vor einem Zeitpunkt in der Vergangenheit
By the time the police came, the burglar ___. | had escaped | has escaped | escapes # by the time
She didn't recognise him because he ___ a lot. | had changed | has changed | changes # vorher verändert
They ___ just finished dinner when the guests arrived. | had | have | did # had just + 3. Form
The window was broken. Somebody ___ a stone through it. | had thrown | has thrown | had threw # 3. Form: thrown
Before that party, I ___ never seen such a big cake. | had | has | was # Erfahrung vor einem Zeitpunkt in der Vergangenheit
o:When I arrived the film had already started.
o:The thief had left before the police came.
`},
reported:{t:'Reported speech: statements',de:'Indirekte Rede: Aussagen, say und tell',ex:`
<p>In der indirekten Rede geben wir wieder, was jemand gesagt hat. Ist das Einleitungsverb in der Vergangenheit (<i>said, told</i>), rückt die Zeit <b>eine Stufe zurück</b> (backshift):</p>
<table><tr><th>direkte Rede</th><th>indirekte Rede</th></tr>
<tr><td>present simple: <i>"I am tired."</i></td><td>past simple: <i>She said (that) she <b>was</b> tired.</i></td></tr>
<tr><td>present progressive: <i>"I'm reading."</i></td><td><i>he <b>was reading</b></i></td></tr>
<tr><td>past simple / present perfect: <i>"I saw it." / "I've seen it."</i></td><td>past perfect: <i>he <b>had seen</b> it</i></td></tr>
<tr><td>will: <i>"I will help."</i></td><td><i>she <b>would</b> help</i></td></tr>
<tr><td>can: <i>"I can swim."</i></td><td><i>he <b>could</b> swim</i></td></tr></table>
<p>Orts- und Zeitangaben ändern sich: <i>now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that</i>.</p>
<p><b>say</b> oder <b>tell</b>? <i>tell</i> braucht eine Person: <i>He <b>told me</b> that…</i> – <i>say</i> steht ohne Person: <i>He <b>said</b> that…</i></p>`,q:`
"I am hungry." → Tom said that he ___ hungry. | was | is | has been # present → past
"We are watching TV." → They said they ___ TV. | were watching | are watching | watched # progressive → past progressive
"I will call you." → She said she ___ me. | would call | will call | called # will → would
"I can't swim." → He said he ___ swim. | couldn't | can't | didn't # can't → couldn't
"I saw the ghost." → Emma said she ___ the ghost. | had seen | saw | has seen # past simple → past perfect
"I've lost my key." → He said he ___ his key. | had lost | has lost | lost # present perfect → past perfect
He ___ me that he was from New York. | told | said | say # tell + Person
She ___ that she loved the city. | said | told | told me that # said ohne Person
"I'll see you tomorrow." → He said he would see me ___. | the next day | tomorrow | yesterday # tomorrow → the next day
"I live here." → She said she lived ___. | there | here | this # here → there
o:She said that she was very tired.
o:He told me that he had lost his phone.
`},
reportedq:{t:'Reported speech: questions & commands',de:'Indirekte Rede: Fragen und Aufforderungen',ex:`
<p>Bei indirekten Fragen steht die <b>Wortstellung wie im Aussagesatz</b> (Subjekt vor Verb) und es gibt <b>kein do/does/did</b> und kein Fragezeichen.</p>
<p><b>Ja/Nein-Fragen</b> mit <b>if</b> oder <b>whether</b>: <i>"Do you speak French?" → She asked me <b>if I spoke</b> French.</i></p>
<p><b>Fragen mit Fragewort</b> behalten das Fragewort: <i>"Where do you live?" → He asked me <b>where I lived</b>.</i></p>
<p>Die Zeit rückt wie bei Aussagen zurück (backshift).</p>
<p><b>Aufforderungen</b> mit <b>tell/ask + Person + (not) to</b>: <i>"Close the door!" → She <b>told me to close</b> the door. "Don't be late!" → He <b>told us not to be</b> late.</i></p>`,q:`
"Where do you work?" → She asked me where ___. | I worked | did I work | do I work # Aussagesatz-Stellung, kein did
"Are you tired?" → He asked me ___ tired. | if I was | was I | if was I # if + Subjekt + Verb
"What is your name?" → The interviewer asked what my name ___. | was | is | was it # backshift + Aussagesatz-Stellung
"Can you start on Monday?" → They asked me ___ start on Monday. | whether I could | could I | if can I # whether + Subjekt + could
"Have you got any experience?" → She asked if I ___ any experience. | had | have | had got I # have got → had
"Sit down!" → The teacher told us ___ down. | to sit | sit | sitting # tell + Person + to
"Don't touch it!" → Mum told me ___ it. | not to touch | to not touching | don't touch # not to + Grundform
"Why did you choose this job?" → He asked me why I ___ this job. | had chosen | did choose | choose # past simple → past perfect
"How much do you earn?" → She asked how much he ___. | earned | did earn | earns # backshift, kein did
"Please help me." → He asked me ___ him. | to help | help | helping # ask + Person + to
o:She asked me if I liked my job.
o:The boss told him not to be late again.
`},
quant:{t:'Some, any, much, many',de:'Mengenangaben',ex:`
<p><b>some</b> in bejahten Sätzen und bei Angeboten/Bitten: <i>I've got <b>some</b> apples. Would you like <b>some</b> tea?</i></p>
<p><b>any</b> in verneinten Sätzen und Fragen: <i>There isn't <b>any</b> milk. Have you got <b>any</b> sugar?</i></p>
<p><b>much</b> + nicht zählbar (<i>water, money, time, sugar</i>), <b>many</b> + zählbar (<i>eggs, apples, people</i>). <b>a lot of</b> geht für beides.</p>
<p><b>a little</b> (ein bisschen) + nicht zählbar, <b>a few</b> (ein paar) + zählbar.</p>
<p>Zusammensetzungen: <i>somebody, something, somewhere / anybody, anything, anywhere / nobody, nothing, nowhere / everybody, everything, everywhere</i>.</p>`,q:`
There isn't ___ milk in the fridge. | any | some | many # verneint → any
Would you like ___ cake? | some | any | many # Angebot → some
How ___ eggs do we need? | many | much | little # eggs sind zählbar
How ___ sugar do you take? | much | many | few # sugar ist nicht zählbar
I only have ___ money left. | a little | a few | many # money nicht zählbar
There are ___ tomatoes on the table. | a few | a little | much # tomatoes zählbar
Is there ___ in the kitchen? I heard a noise. | anybody | somebody | nobody # Frage → anybody
I'm bored. There's ___ to do. | nothing | anything | something # nothing = nichts
We need ___ flour for the pancakes. | some | any | many # bejaht → some
Don't eat too ___ sweets! | many | much | little # sweets zählbar
o:There isn't any bread left.
o:How much water do you drink every day?
`},
cond1:{t:'Conditional sentences type 1',de:'Bedingungssätze Typ 1 (real, möglich)',ex:`
<p>Typ 1 beschreibt etwas, das <b>wirklich passieren kann</b>.</p>
<p><b>If + present simple</b>, <b>will + Grundform</b>: <i><b>If</b> we <b>recycle</b> more, we <b>will produce</b> less rubbish.</i></p>
<p>Achtung: Im if-Satz steht <b>nie will</b>!</p>
<p>Der if-Satz kann auch hinten stehen (dann ohne Beistrich): <i>We'll go to the beach if it doesn't rain.</i></p>
<p>Statt <i>will</i> gehen auch <i>can, may, must</i> oder eine Aufforderung: <i>If you see Tom, <b>tell</b> him to call me.</i></p>
<p><b>unless</b> = if not: <i><b>Unless</b> we act now, many animals will die out.</i></p>`,q:`
If we ___ the rainforests, many animals will die out. | cut down | will cut down | cut downs # if + present simple
If you switch off the lights, you ___ energy. | will save | save | saved # Hauptsatz → will
If it ___ tomorrow, we'll stay at home. | rains | will rain | rained # kein will im if-Satz
We'll miss the bus if we ___ hurry. | don't | won't | didn't # if + present simple
If she ___ enough money, she'll donate it to charity. | raises | will raise | raise # she → raises
If you don't recycle, the bins ___ full very quickly. | will be | are being | would be # Typ 1 → will
___ we act now, it will be too late. | Unless | If | When # unless = if not
If you see Mia, ___ her about the petition. | tell | told | will told # Aufforderung im Hauptsatz
If the ice ___, the sea level will rise. | melts | will melt | melt # the ice → melts
They ___ the match if they train harder. | will win | win | would won # will + Grundform
o:If we use public transport we will reduce pollution.
o:You will feel better if you go for a walk.
`},
presperf:{t:'Present perfect simple',de:'Perfekt (Wiederholung): ever, never, just, already, yet, for, since',ex:`
<p>Bildung: <b>have / has + past participle</b> (3. Form): <i>I <b>have seen</b>. She <b>has been</b>.</i></p>
<p>Verwendung: Etwas ist passiert, <b>der Zeitpunkt ist unwichtig</b> oder es hat Bedeutung für <b>jetzt</b>: <i>I<b>'ve lost</b> my passport!</i></p>
<p>Erfahrungen: <i><b>Have</b> you <b>ever been</b> to Australia? I've <b>never</b> seen a kangaroo.</i></p>
<p><b>just</b> (gerade eben), <b>already</b> (schon) stehen zwischen have und 3. Form. <b>yet</b> (schon? / noch nicht) steht am Satzende in Fragen und Verneinungen.</p>
<p>Bis jetzt andauernd: <b>for</b> + Zeitdauer (<i>for two years</i>), <b>since</b> + Zeitpunkt (<i>since 2020, since Monday</i>).</p>`,q:`
Have you ever ___ a koala? | seen | saw | see # 3. Form: seen
She ___ to Australia twice. | has been | have been | was been # she → has
I've ___ finished my homework. | just | yet | ever # just zwischen have und 3. Form
Have you packed your suitcase ___? | yet | already | just # yet am Satzende in Fragen
We've lived in this town ___ ten years. | for | since | ago # for + Zeitdauer
He's been in Sydney ___ last Monday. | since | for | ago # since + Zeitpunkt
I ___ never eaten crocodile. | have | has | did # I → have
They haven't arrived ___. | yet | already | just # yet in Verneinungen
My parents ___ already booked the hotel. | have | has | are # have already + 3. Form
Oh no! I ___ my boarding pass. | have lost | lost | has lost # Folge für jetzt
o:Have you ever been to Australia?
o:We have known each other since kindergarten.
`},
ppvspast:{t:'Present perfect or past simple?',de:'Perfekt oder Vergangenheit?',ex:`
<p><b>Past simple</b>: abgeschlossene Handlung mit <b>bestimmtem Zeitpunkt in der Vergangenheit</b>: <i>yesterday, last week, in 2019, two days ago, when I was little</i>.</p>
<p><i>I <b>went</b> to Sydney <b>last year</b>.</i> – <i><b>When</b> did you <b>arrive</b>?</i></p>
<p><b>Present perfect</b>: <b>kein bestimmter Zeitpunkt</b>, Erfahrung oder Bedeutung für jetzt: <i>ever, never, just, already, yet, so far, for, since</i>.</p>
<p><i>I<b>'ve been</b> to Australia.</i> (irgendwann, Zeitpunkt egal) – aber: <i>I <b>went</b> there <b>in 2022</b>.</i></p>
<p>Fragen mit <b>When…?</b> stehen immer im past simple.</p>`,q:`
I ___ to Australia last summer. | went | have been | have gone # last summer → past simple
___ you ever surfed? | Have | Did | Were # ever → present perfect
We ___ a kangaroo yesterday. | saw | have seen | seen # yesterday → past simple
She ___ her passport. She can't find it anywhere. | has lost | lost | loses # Folge für jetzt
When ___ you arrive in Sydney? | did | have | has # When → past simple
I ___ never been on a plane. | have | did | was # never → present perfect
They ___ the Great Barrier Reef two years ago. | visited | have visited | visit # ago → past simple
He ___ here since Tuesday. | has been | was | is # since → present perfect
Last night we ___ in a tent. | slept | have slept | sleep # last night → past simple
So far I ___ three postcards. | have written | wrote | write # so far → present perfect
o:I went to London two years ago.
o:Have you finished your project yet?
`},
ppprog:{t:'Present perfect progressive',de:'Perfekt Verlaufsform',ex:`
<p>Bildung: <b>have / has been + -ing</b>: <i>I<b>'ve been waiting</b>. She<b>'s been travelling</b>.</i></p>
<p>Verwendung: Eine Handlung hat in der Vergangenheit begonnen und <b>dauert bis jetzt an</b> (oder hat gerade aufgehört), wobei die <b>Dauer</b> betont wird.</p>
<p><i>We<b>'ve been driving</b> for six hours.</i> – <i>How long <b>have</b> you <b>been learning</b> English?</i></p>
<p>Sichtbare Folgen: <i>You're wet! – Yes, I<b>'ve been swimming</b>.</i></p>
<p>Simple oder progressive? Simple betont das <b>Ergebnis</b> (<i>I've read three books</i>), progressive die <b>Dauer</b> (<i>I've been reading all day</i>).</p>`,q:`
We ___ for the bus for 20 minutes. | have been waiting | have waited for | are waiting # Dauer bis jetzt
How long ___ you been learning to surf? | have | has | did # you → have been
She ___ travelling around Australia since March. | has been | have been | is # she → has been
You look tired. ___ you been running? | Have | Did | Are # sichtbare Folge
It ___ raining all day. | has been | have been | is been # it → has been
I've ___ three postcards so far. | written | been writing | wrote # Ergebnis, Anzahl → simple
They've been ___ for hours. | walking | walked | walk # been + -ing
My hands are dirty because I ___ in the garden. | have been working | worked | am working # sichtbare Folge
How long have you ___ here? | been living | living | lived been # been + -ing
I've been reading this book ___ two weeks. | for | since | ago # for + Zeitdauer
o:How long have you been waiting for me?
o:She has been studying English for four years.
`},
gerund:{t:'Gerund or infinitive?',de:'-ing-Form oder to + Grundform?',ex:`
<p><b>Gerund (-ing)</b> nach: <i>like, love, enjoy, hate, mind, finish, stop, avoid, practise, suggest, miss, can't stand</i> und nach <b>Präpositionen</b> (<i>good at, interested in, keen on, afraid of, before, after, without</i>).</p>
<p><i>I <b>enjoy playing</b> video games. She's <b>good at drawing</b>.</i></p>
<p>Als Subjekt am Satzanfang: <i><b>Collecting</b> stamps is fun.</i></p>
<p><b>to + infinitive</b> nach: <i>want, decide, hope, plan, learn, agree, promise, refuse, need, would like, offer, forget</i>.</p>
<p><i>I <b>want to become</b> a pro gamer. We <b>decided to join</b> the club.</i></p>
<p>Nach Adjektiven: <i>It's <b>easy to learn</b>.</i> – Nach <i>like, love, hate, start, begin</i> geht beides.</p>`,q:`
I enjoy ___ comics. | reading | to read | read # enjoy + -ing
She wants ___ a famous YouTuber. | to become | becoming | become # want + to
He's really good at ___ the guitar. | playing | to play | play # Präposition + -ing
We decided ___ the fan club. | to join | joining | join # decide + to
Would you mind ___ the window? | opening | to open | open # mind + -ing
I'm interested in ___ old coins. | collecting | to collect | collect # in + -ing
They hope ___ the match. | to win | winning | win # hope + to
Stop ___ your phone all the time! | checking | to check | check # stop + -ing (aufhören zu)
___ games all night is not healthy. | Playing | To playing | Play # Gerund als Subjekt
I'd like ___ a new console. | to buy | buying | buy # would like + to
o:She is keen on taking photos of animals.
o:My brother has decided to give up gaming.
`},
usedto:{t:'used to',de:'Früher war das so: used to',ex:`
<p><b>used to + Grundform</b> beschreibt Gewohnheiten oder Zustände in der <b>Vergangenheit, die heute nicht mehr</b> so sind.</p>
<p><i>I <b>used to collect</b> stickers.</i> (Früher habe ich Sticker gesammelt, jetzt nicht mehr.)</p>
<p>Verneinung: <i>I <b>didn't use to</b> like vegetables.</i> Frage: <i><b>Did</b> you <b>use to</b> play with Lego?</i></p>
<p>Achtung: In Verneinung und Frage fällt das <b>-d</b> weg (<i>use to</i>).</p>`,q:`
When I was little, I ___ play with toy cars. | used to | use to | was used # bejaht → used to
My dad ___ have long hair. | used to | uses to | was use to # Zustand früher
I ___ like broccoli, but now I love it. | didn't use to | didn't used to | not used to # Verneinung → use to
___ you use to watch cartoons? | Did | Do | Were # Frage mit did
We used to ___ in a small flat. | live | living | lived # used to + Grundform
There ___ be a cinema here, but it closed. | used to | use to | uses to # früher, heute nicht mehr
She didn't ___ be so obsessed with K-pop. | use to | used to | using to # nach didn't → use
Did your grandparents ___ have a TV? | use to | used to | using # Frage → use to
o:I used to be afraid of the dark.
o:Did you use to have a pet?
`},
modals:{t:'Modal verbs',de:'Modalverben: must, have to, mustn\'t, don\'t have to, should, may, might',ex:`
<p><b>must</b> / <b>have to</b>: müssen. <i>must</i> eher bei eigener Meinung oder Regeln, <i>have to</i> bei äußeren Zwängen: <i>I <b>have to</b> take this medicine three times a day.</i></p>
<p><b>mustn't</b> = <b>nicht dürfen</b> (Verbot!): <i>You <b>mustn't</b> smoke here.</i></p>
<p><b>don't have to / needn't</b> = <b>nicht müssen</b>, nicht notwendig: <i>You <b>don't have to</b> come, it's optional.</i></p>
<p><b>should / shouldn't</b>: Ratschlag (sollte): <i>You <b>should</b> see a doctor.</i></p>
<p><b>can / could</b>: können, Erlaubnis; <b>may / might</b>: vielleicht (Möglichkeit): <i>It <b>might</b> be the flu.</i></p>
<p>Vergangenheit von must/have to: <b>had to</b>. Nach Modalverben steht die Grundform ohne <i>to</i> (außer <i>have to</i>).</p>`,q:`
You've got a temperature. You ___ stay in bed. | should | shouldn't | mustn't # Ratschlag
You ___ take more than two pills a day. It's dangerous. | mustn't | don't have to | needn't # Verbot
It's Saturday. We ___ get up early. | don't have to | mustn't | have to # nicht notwendig
Yesterday I ___ go to the dentist. | had to | must | have to # Vergangenheit → had to
You ___ eat so many sweets. It's bad for your teeth. | shouldn't | don't have to | needn't # Ratschlag (nicht)
I'm not sure. It ___ be a cold. | might | must | has to # vielleicht
She ___ wear glasses for reading. | has to | have to | must to # she → has to
Doctors ___ wash their hands very often. | have to | mustn't | don't have to # Pflicht
You ___ bring anything. We have plasters. | needn't | mustn't | should # nicht notwendig
___ I open the window? It's hot in here. | Can | Must | Have # Erlaubnis
o:You should drink more water every day.
o:We don't have to wear a uniform at our school.
`},
cond2:{t:'Conditional sentences type 2',de:'Bedingungssätze Typ 2 (unwahrscheinlich, gedacht)',ex:`
<p>Typ 2 beschreibt etwas <b>Unwahrscheinliches oder nur Gedachtes</b> in Gegenwart oder Zukunft.</p>
<p><b>If + past simple</b>, <b>would + Grundform</b>: <i><b>If</b> I <b>had</b> a million euros, I <b>would give</b> some to charity.</i></p>
<p>Bei <i>be</i> verwendet man oft <b>were</b> für alle Personen: <i><b>If I were</b> you, I'd buy fair-trade chocolate.</i></p>
<p>Im if-Satz steht <b>nie would</b>!</p>
<p>Vergleich: Typ 1 <i>If I win, I will…</i> (möglich) – Typ 2 <i>If I won, I would…</i> (eher nicht).</p>`,q:`
If I ___ rich, I would help poor families. | were | am | would be # if + were
If she had more money, she ___ a new phone. | would buy | will buy | bought # would + Grundform
If we ___ fair-trade products, workers would earn more. | bought | buy | would buy # if + past simple
What would you do if you ___ the lottery? | won | win | would win # kein would im if-Satz
If I were you, I ___ complain. | would | will | did # Ratschlag mit If I were you
He ___ happier if he had more friends. | would be | will be | is # Typ 2
If children ___ to go to school, they could learn to read. | were allowed | are allowed | would be allowed # if + past
I ___ that jacket if it wasn't so expensive. | would buy | will buy | buy # would + Grundform
If my parents gave me more pocket money, I ___ save it. | would | will | am # would
If it ___ so cold, we would go swimming. | weren't | isn't | wouldn't be # if + past (verneint)
o:If I had more time I would learn another language.
o:What would you do if you were the president?
`},
relative:{t:'Relative clauses',de:'Relativsätze: who, which, that, whose, where',ex:`
<p>Relativsätze geben genauere Informationen über ein Nomen.</p>
<p><b>who</b> für Personen: <i>The author <b>who</b> wrote this book is from Ireland.</i></p>
<p><b>which</b> für Dinge und Tiere: <i>The book <b>which</b> I'm reading is gripping.</i></p>
<p><b>that</b> für Personen und Dinge (in bestimmenden Relativsätzen).</p>
<p><b>whose</b> = dessen/deren (Besitz): <i>That's the girl <b>whose</b> brother is a famous writer.</i></p>
<p><b>where</b> für Orte: <i>This is the library <b>where</b> I borrow my books.</i></p>
<p>Ist das Relativpronomen <b>Objekt</b>, kann man es weglassen: <i>The book (that) I read was great.</i></p>`,q:`
The girl ___ lives next door writes poems. | who | which | whose # Person → who
This is the novel ___ won the prize. | which | who | where # Ding → which
That's the man ___ son is a famous author. | whose | who | which # Besitz → whose
This is the bookshop ___ I bought the comic. | where | which | who # Ort → where
The main character is a boy ___ can talk to animals. | who | which | whose # Person → who
I like stories ___ have a happy ending. | that | who | where # Ding → that/which
Do you know anyone ___ reads fantasy books? | who | which | whose # Person
The film ___ we saw yesterday was scary. | that | who | whose # Ding → that (als Objekt kann es auch wegfallen)
J.K. Rowling, ___ books are famous all over the world, lives in Scotland. | whose | who | which # Besitz
That's the café ___ the author wrote her first book. | where | which | whose # Ort
o:The author who wrote this book lives in Dublin.
o:This is the library where I borrow my books.
`},
passive:{t:'The passive',de:'Das Passiv',ex:`
<p>Im Passiv ist wichtig, <b>was passiert</b>, nicht wer es tut.</p>
<p>Bildung: <b>Form von be + past participle</b> (3. Form).</p>
<table><tr><th>Zeit</th><th>Beispiel</th></tr>
<tr><td>present simple</td><td><i>Satellites <b>are used</b> for GPS.</i></td></tr>
<tr><td>past simple</td><td><i>The first rocket <b>was launched</b> in 1957.</i></td></tr>
<tr><td>present perfect</td><td><i>Water <b>has been found</b> on Mars.</i></td></tr>
<tr><td>will-future</td><td><i>A new space station <b>will be built</b>.</i></td></tr></table>
<p>Wer es tut, steht nach <b>by</b>: <i>The telephone was invented <b>by</b> Alexander Graham Bell.</i></p>`,q:`
The light bulb ___ by Thomas Edison. | was invented | invented | is invent # past simple passive
English ___ all over the world. | is spoken | speaks | is speaking # present simple passive
The first satellite ___ in 1957. | was launched | launched | has launched # past, 1957
Many robots ___ in factories today. | are used | use | were use # present passive, plural
A new telescope ___ next year. | will be built | will build | is built # future passive
Water ___ on Mars. | has been found | has found | was find # present perfect passive
This phone ___ in China. | was made | made | was make # 3. Form: made
The rocket was designed ___ a team of engineers. | by | from | of # by + Täter
The astronauts ___ by millions of people on TV. | were watched | watched | was watched # plural → were
Cars ___ in this factory since 1990. | have been produced | produced | are producing # since → present perfect passive
o:The telephone was invented by Bell.
o:Rockets are launched from this space centre.
`},
future:{t:'Future forms',de:'Zukunft: will, going to, present progressive, present simple',ex:`
<p><b>will</b>: Vorhersagen, Vermutungen (<i>I think…, probably</i>), spontane Entscheidungen, Versprechen: <i>I think it <b>will</b> rain. – The phone's ringing. I<b>'ll</b> get it!</i></p>
<p><b>going to</b>: <b>Absichten und Pläne</b> und Vorhersagen mit sichtbaren Anzeichen: <i>I<b>'m going to</b> write an article. Look at the clouds! It<b>'s going to</b> rain.</i></p>
<p><b>present progressive</b>: <b>feste Vereinbarungen</b> (oft mit Uhrzeit oder Datum): <i>We<b>'re meeting</b> the editor at 3 o'clock.</i></p>
<p><b>present simple</b>: <b>Fahrpläne und Stundenpläne</b>: <i>The bus <b>leaves</b> at 7.15. School <b>starts</b> on 2 September.</i></p>`,q:`
Look at those dark clouds! It ___ rain. | is going to | will | rains # sichtbares Anzeichen
I think robots ___ do most jobs in the future. | will | are going to be | do # Vermutung mit I think
The train ___ at 8.30 tomorrow morning. | leaves | leave | is leaving to # Fahrplan
We ___ the head teacher at 10 o'clock tomorrow. It's in my diary. | are interviewing | interview | interviews # feste Vereinbarung
"I'm cold." – "I ___ close the window." | 'll | 'm going to | close # spontane Entscheidung
I've decided. I ___ start a school blog. | 'm going to | will | start # Absicht, schon geplant
Don't worry, I ___ tell anyone your secret. | won't | 'm not going | don't # Versprechen
My cousin ___ to Canada next week. Her flight is booked. | is flying | fly | will flying # feste Vereinbarung
The film ___ at 7 pm. | starts | is going to start | will starting # Programm/Fahrplan
Maybe I ___ become a journalist one day. | will | am going | am becoming # Vermutung, maybe
o:I am going to write an article about our school.
o:The school trip starts on Monday.
`},
tags:{t:'Question tags',de:'Frageanhängsel: …, isn\'t it?',ex:`
<p>Question tags sind kleine Fragen am Satzende, wie <i>„…, oder?“, „…, nicht wahr?“</i></p>
<p>Regel: <b>bejahter Satz → verneinter Tag</b>, <b>verneinter Satz → bejahter Tag</b>.</p>
<p><i>You're new here, <b>aren't you</b>? – She can't swim, <b>can she</b>?</i></p>
<p>Man nimmt das <b>Hilfsverb</b> des Satzes (is, are, can, have, will, …). Gibt es keines, nimmt man <b>do / does / did</b>:</p>
<p><i>You like pizza, <b>don't you</b>? He played well, <b>didn't he</b>?</i></p>
<p>Sonderfall: <i>I'm right, <b>aren't I</b>?</i></p>`,q:`
It's a great article, ___? | isn't it | is it | doesn't it # bejaht → verneinter Tag
You don't like maths, ___? | do you | don't you | are you # verneint → bejahter Tag
She can speak French, ___? | can't she | can she | doesn't she # Hilfsverb can
They went to the concert, ___? | didn't they | did they | weren't they # past simple → did
He has finished the interview, ___? | hasn't he | has he | didn't he # Hilfsverb has
You aren't tired, ___? | are you | aren't you | do you # verneint → bejaht
Tom plays the drums, ___? | doesn't he | isn't he | don't he # present simple, he → does
We will win, ___? | won't we | will we | don't we # will → won't
I'm late, ___? | aren't I | am I | isn't I # Sonderfall: aren't I
Your sister was in New York, ___? | wasn't she | was she | didn't she # Hilfsverb was
`}
};
