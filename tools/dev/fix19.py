import re,glob,sys
# (start of the old line, whole new line or a replacement for the wrong answers)
D='/home/user/app/tools/grammar/'
W=[ # sentence , new wrong answers
("Das Bad {{kann}} auch am Sonntag","ist ; hat"),
("{{Seitdem}} er ein Heft führt","Bis ; Damit"),
("{{Solange}} die Stadt schläft","Damit ; Ob"),
("{{Seitdem}} sie nachts arbeitet","Bis ; Ob"),
("Der Verein darf nichts entscheiden, {{solange}}","bis ; damit"),
("{{Nachdem}} sie die Karte gekauft","Wenn ; Während"),
("Lea weiß nicht, {{warum}} sie so lange","wem ; deshalb"),
("Sofia ist nicht sicher, {{ob}} die Liste","wenn ; als"),
("Mama fragt, {{ob}} Lea","wenn ; falls ob"),
("{{Trotz}} vieler Absagen sucht","Wegen ; Innerhalb"),
("{{Wegen}} einer Störung fährt","Trotz ; Statt"),
("{{Zum}} Öffnen braucht man","Vom ; Durch"),
("{{Zum}} Prüfen reicht oft","Durch ; Vom"),
("Im Handwerk ist der Bedarf {{an}}","auf ; von"),
("Das Vertrauen {{in}} bekannte Personen","an ; für"),
("Die Leute aßen, als ob sie drei Tage","wären ; werden"),
("Wir pflanzen Bäume, {{damit}}","denn ; obwohl"),
("Die Filmrollen kamen nicht mehr, {{sodass}}","damit ; denn"),
("Die Musik war zu laut, {{sodass}}","damit ; denn"),
("{{Ab}} dem 1. Oktober gilt","Bis ; Um"),
("Bitte schicken Sie Ihre Unterlagen {{bis zum}}","seit dem ; bis den"),
("Ich melde mich {{bezüglich}}","betrifft ; gegenüber"),
("Er hat sich {{für}} die Ausbildung entschieden","auf ; an"),
("Der Text ist nicht falsch, {{sondern}}","als ; denn"),
("Der Bericht nennt vier sofort {{zu behebende}}","behebende ; zu beheben"),
("Alle {{auszufüllenden}} Formulare","auszufüllende ; auszufüllen"),
("Beachten Sie die {{einzuhaltenden}}","zu einhaltenden ; einzuhalten"),
("Der Kollege {{will}} von dem Streit","soll man ; möchte"),
("Er zitierte einen Forscher und {{dessen}}","deren ; wessen"),
("{{Hinsichtlich}} der Steuer","Mangels ; Zwecks"),
("{{Zwecks}} besserer Planung","Mangels ; Anhand"),
]
L=[ # whole new line
("{{Sobald}} er zu Hause ist, schreibt","Ruf mich bitte an, {{sobald}} du angekommen bist. | solange ; seitdem | Please call me as soon as you have arrived. | Eins kommt direkt nach dem anderen: sobald."),
("Den Brief hat er {{erst}} gestern","Der Brief lag wochenlang da. Er hat ihn {{erst}} gestern geöffnet. | schon ; noch | The letter lay there for weeks. He only opened it yesterday. | Nicht früher als gestern, also spät: erst."),
("Der Chef kommt {{erst}} am Montag","Der Chef kommt leider {{erst}} am Montag zurück, bis dahin vertrete ich ihn. | schon ; nur | Unfortunately the boss is not back until Monday, I am standing in until then. | Nicht vor Montag, also später als gewünscht: erst."),
("Lebt die Freundin {{noch}} in Berlin","Lebt die Freundin {{noch}} in Berlin, oder ist sie umgezogen? | erst ; nur | Does the friend still live in Berlin, or has she moved? | Es geht weiter wie früher: noch."),
("Ich warte {{schon}} seit einer Stunde","Ich warte {{schon}} seit einer Stunde! Warum dauert das so lange? | erst ; nur | I have been waiting for an hour already! Why is it taking so long? | Länger als erwartet: schon."),
("{{Woher}} kommt diese alte Fahrkarte","{{Woher}} stammt diese alte Fahrkarte? | Wohin ; Wo | Where does this old ticket come from? | Nach der Herkunft fragt man mit woher."),
("Der Aufzug ist kaputt, wir müssen zu Fuß","Der Aufzug ist kaputt, wir müssen zu Fuß in den fünften Stock {{rauf}}. | rein ; raus | The lift is broken, we have to walk up to the fifth floor. | Nach oben, gesprochen: rauf."),
("Der Wasserstand ist {{um}} zwei Meter","Der Wasserstand ist {{um}} zwei Meter gesunken, von sieben auf fünf. | auf ; bei | The water level has fallen by two metres, from seven to five. | Zwei Meter sind der Unterschied: um."),
("Der Anteil {{blieb}} seit Jahren","Der Anteil {{bleibt}} seit Jahren fast gleich. | sinkt ; wächst | The share has stayed almost the same for years. | Keine Änderung: gleich bleiben. „seit“ steht mit dem Präsens."),
("Der Umzug kann {{frühestens}}","Der Umzug kann {{frühestens}} im September beginnen, vorher ist die Halle nicht frei. | spätestens ; zuletzt | The move can begin in September at the earliest, the hall is not free before then. | Nicht früher als September."),
("Das ist ein kaum zu {{unterschätzender}}","Das ist ein nicht zu {{unterschätzender}} Vorteil des Papiers. | unterschätzter ; unterschätzen | This is an advantage of paper that should not be underestimated. | nicht zu + Partizip I: Man darf ihn nicht unterschätzen."),
]
F={f:open(f,encoding='utf8').read().split('\n') for f in glob.glob(D+'*.txt')}
def find(s):
    r=[(f,i) for f,l in F.items() for i,x in enumerate(l) if x.startswith(s)]
    if len(r)!=1: print('??',len(r),s); return None
    return r[0]
for s,w in W:
    r=find(s)
    if r:
        p=F[r[0]][r[1]].split(' | '); p[1]=w; F[r[0]][r[1]]=' | '.join(p)
for s,n in L:
    r=find(s)
    if r: F[r[0]][r[1]]=n
if '--write' in sys.argv:
    for f,l in F.items(): open(f,'w',encoding='utf8').write('\n'.join(l))
    print('written')
