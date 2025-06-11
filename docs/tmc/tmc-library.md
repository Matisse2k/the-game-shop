# TMC Library
# Cyclus 1
## Think
### Wat gaan we maken?
Ik ga een library page maken voor onze website.

### Wat is onze doel?
Een aantrekkelijke, overzichtelijke en gebruiksvriendelijke library page maken.

### Op wat is dit gebaseerd?
De library page is waar de gebruiker al zijn eerder gekochte games terug kan vinden. Een gebruiker kan veel games hebben en het is van belang dat de library van de gebruiker zo overzichtelijk mogelijk is. Ik moet er voor zorgen dat de gebruiker niet verdwaald kan raken in zijn eigen game library.

Ik heb gekeken naar Steam, een bekende game webshop. Steam geeft je een ordelijk overzicht over alle games waar je links je game lijst ziet en rechts game informatie zichtbaar is. Ook heeft Steam een favorite sectie in zijn lijst van games waar de gebruiker zijn favoriete games makkelijker terug kan vinden. Ik ben van plan om dit na te maken.

![Steam Library](library-images/Steamlibrary.webp)

### Wat is onze conclusie?
Een goede en nette library page is cruciaal voor het gebruiksvriendelijkheid van de webshop. Het is belangrijk dat de gebruiker met gemak kan navigeren door al zijn eigen producten.
Ik heb een low-fidelity design gemaakt op canva om mijn idee een structuur te geven. Zoals Steam ben ik van plan de lijst van games aan de rechter kant te zetten en de favoriete games in een aparte sectie te weergeven.

![Library Design](library-images/library-design.png)

## Make
### Wat hebben wij gemaakt?
Ik heb meteen een library pagina gemaakt. De pagina verschilt wel van het originele design, vooral omdat ik een andere thema heb gebruikt in mijn design. Ik heb ook er voor gekozen om de layout van de rechterkant te herwerken. 

#### Library Page
![Library Page](library-images/librarypage.png)

#### Library Page met Game Details
![Library Details](library-images/librarydetails.png)

## Check

Ik moet mijn nieuwe pagina testen. Ik doe dit door gebruikerstesten uit te voeren. Ik ga twee klasgenoten vragen om mijn website te testen en hun ervaringen.

### Test plan
Ik heb een testplan voorbereid voor mijn testers. 

**Doel:** Inzicht krijgen in de gebruikservaring en functionaliteit van de library page.

**Tester:** Miguel  
**Datum:** 11 juni 2025  
**Testmethode:** Open gebruikerstest

#### Startinstructies

> Je krijgt toegang tot een pagina waarop je kunt interacteren met jouw eigen games.  
> Probeer alle functionaliteiten uit zoals jij denkt dat het hoort.  
> Let vooral op gebruiksvriendelijkheid, duidelijkheid van de pagina en jouw algemene gevoel bij het gebruik.
> Geef aan wat je opvalt, waar je vastloopt of wat onduidelijk is.  

#### Observatiepunten

### Onze uitkomst

Ik heb mijn login- en registratiepagina laten testen door mijn broertje. Hij heeft geen technische achtergrond, wat deze test waardevol maakt omdat het vergelijkbaar is met hoe een echte klant de functionaliteiten zou ervaren.

We hebben samen de vier testscenario’s doorlopen.
Resultaten van de testscenario’s:

1. Registreren met een nieuw e-mailadres
Succesvol. Het account werd correct aangemaakt.

2. Registreren met een bestaand e-mailadres
Succesvol. De juiste foutmelding werd getoond.

3. Inloggen met correcte gegevens
Succesvol. Na het inloggen verdween de login/register-knop en werd de profielknop zichtbaar.

4. Inloggen met verkeerde gegevens
Succesvol. Er verscheen een foutmelding zoals verwacht, maar mijn broertje merkte op dat er geen uitlog-knop beschikbaar was na het inloggen, waardoor hij niet wist hoe hij terug kon keren naar het login-scherm. Ik had mijn broertje moeten begeleiden wat niet het doel is. Mijn broertje ging ook terug naar de login page terwijl hij al ingelogd is. Ik heb dus geen redirections voor geen enkel van mijn pagina's.

### Volgende stap

De absentie van een uitlogknop maakt navigeren door de website heen hinderlijk. Ik moet er voor zorgen dat het duidelijk is voor gebruikers dat uitloggen mogelijk is.

Ik doe dit door middel van een nieuwe userstory te maken en mijzelf de taak geven om een werkende uitlegknop te maken.
Nieuwe user stories op basis van de test:

    Als gebruiker wil ik kunnen uitloggen zodat ik kan wisselen van account of mijn sessie kan beëindigen.

Het feit dat gebruikers terecht kunnen komen op pagina's waar ze niet horen is niet goed en onprofessioneel.
Ik maak hier geen userstory van. Ik bespreek dit mondeling met mijn team en documenteer ons gesprek ook. Het doel van het gesprek met mijn team is dat we voortaan rekening moeten houden met redirections op pagina's zoals Profiel, Login en Register. Ik pas ook elke userstory aan waar dit relevant is en voeg correcte redirectie toe als een eis om te voorkomen dat gebruikers terecht kunnen komen op pagina's waar ze niet welkom zijn.
