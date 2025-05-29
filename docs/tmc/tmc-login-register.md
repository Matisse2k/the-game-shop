# TMC Login/Register
# Test 1
## Think
### Wat gaan we maken?
Ik ga een login/registratie pagina maken voor onze website.

### Wat is onze doel?
Een en gebruiksvriendelijke login- en registratiepagina maken.

### Op wat is dit gebaseerd?
Inloggen en registreren is cruciaal voor een webshop. Zo kan je dingen zoals favoriete games, eerder gekochte items, reviews en data van de gebruiker koppelen aan een account.

### Wat is onze conclusie?
Een login/registratiepagina is nodig om de gebruiksvriendelijkheid en functionaliteit van de webshop te verbeteren, dus om de gebruiksvriendelijkheid te verbeteren maak ik een login/registratie pagina.

## Make
### Wat hebben wij gemaakt?
Mijn team en ik hebben designs gemaakt voor een paar pagina's. Ik heb meteen een login en registratie pagina gemaakt. De pagina's verschillen veel van het originele design, maar naar mijn mening past dit beter bij de thema van onze website. Ik heb ook een tijdelijke mock header gemaakt om de login en registreer knoppen te weergeven en te laten zien wanneer een user is ingelogd. Ik heb ook een validatie functionaliteit toegevoegd aan de registratie pagina.

#### Login page figma design
![Figma design](/docs/tmc/login-register-images/figma-design.png)

#### Login page front end
![Login](/docs/tmc/login-register-images/loginpage.png)

#### Register page front end
![Register](/docs/tmc/login-register-images/registerpage.png)

#### Validatie
![Validatie](/docs/tmc/login-register-images/validatie.png)


## Check
### Onze uitkomst
Ik heb de twee pagina's laten testen door een mede klasgenoot. Er is voor een klasgenoot gekozen omdat ik heb besloten dat ik eerst feedback wil ontvangen van iemand met een meer technische perspectief. 

Ik heb Aydin Maleki mijn pagina laten testen. Ik heb voor Aydin gekozen omdat wij goede vrienden zijn, zelfs buiten school. Ik heb de tests gemaakt tijdens de vakantie, dus kon ik op Aydin rekenen dat hij alsnog beschikbaar was om mij te helpen.

Ik ben samen met Aydin langs alle functionaliteiten heen gegaan.

Aydin heeft een aantal goede punten opgenoemd:


goede punten:
- Ziet er goed uit

- Mooie input validatie

- Data word goed opgeslagen in database en session is gelinked met id

verbeter punten:
- Er word niet gevalideerd of de gebruikersnaam/email eerder is aangemaakt waardoor er twee accounts met hetzelfde naam kan zijn.

- Na het inloggen worden de login en register knoppen nog steeds weergegeven.


#### Feedback van Aydin
![Aydin Feedback](/docs/tmc/login-register-images/aydin-feedback.png)

# Test 2
## Think
### Wat gaan we maken?
Ik ga mijn bestaande registreer pagina aanpassen door validatie toe te voegen die controleert of de gebruiker input al eerder is gebruikt. Ik ga de header aanpassen door de login en registreer knoppen te verplaatsen met een profiel knop na het inloggen van de gebruiker.

### Wat is onze doel?
Een veilige en gebruiksvriendelijke login- en registratiepagina maken.

### Op wat is dit gebaseerd?
Dit is gebaseerd op de feedbackpunten van Aydin.
Aydin heeft aangewezen dat mijn login en registreer pagina niet af is. Ik heb nog geen validatie voor bestaande gebruikersinformatie om dubbele informatie te voorkomen en de knoppen in de header waren niet dynamisch.


#### Feedback van Aydin
![Aydin Feedback](/docs/tmc/login-register-images/aydin-feedback.png)

### Wat is onze conclusie?
Om de gebruiksvriendelijkheid en functionaliteit van de pagina's te behouden moet ik mijn code dus aanpassen.


## Make
### Wat hebben wij gemaakt?
Ik heb een profielknop gemaakt dat de inlog en registratie knop vervangt na het inloggen.

Ik heb validatie toegevoegd voor bestaande gebruikers informatie tijdens het registeren van een nieuwe gebruiker.

#### Profiel knop
![Profiel knop](/docs/tmc/login-register-images/profiel-knop.png)

#### Nieuwe user validatie
![User validatie](/docs/tmc/login-register-images/user-validatie.png)

## Check

### Test plan
Ik heb een testplan voorbereid voor mijn volgende tester. 

**Doel:** Validatie van de login- en registratiefunctionaliteiten door een externe gebruiker.

**Tester:** Broertje  
**Datum:** 18 mei 2025  
**Testmethode:** Scenario gebaseerde testing

#### Testscenario’s:
1. Registreren met een nieuw e-mailadres
   - Verwacht resultaat: account wordt succesvol aangemaakt.
2. Registreren met een bestaand e-mailadres
   - Verwacht resultaat: foutmelding wordt getoond.
3. Inloggen met correcte gegevens
   - Verwacht resultaat: gebruiker wordt doorgestuurd en login/register knoppen verdwijnen.
4. Inloggen met verkeerde gegevens
   - Verwacht resultaat: foutmelding.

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
