# C12 — Záznam provedené validace

Tento záznam zachycuje provedení **metody B — strukturovaného rozhovoru a praktické sondy** z [plánu C11](C11_validation_plan.md). Výsledky a správnost ověření potvrzuje moderátor. Oficiální zadání C12 a připravený protokol C11 zůstávají samostatnými podklady.

## 1. Metoda a validační otázka

- **Metoda:** B — pět otevřených otázek a praktická sonda B.
- **Validační otázka:** Co student očekává pod pojmem „rezervováno“ a chápe při použití aplikace, že odeslaná žádost čeká na schválení učitelem?
- **Proč tato metoda:** Rozhovor zjišťuje, co účastník považuje za potvrzenou konzultaci; praktická sonda ověřuje, zda po odeslání žádosti správně rozpozná stav čekající na učitele.
- **Protokol:** `docs/C11_validation_plan.md`, oddíl B.
- **Odchylka od protokolu:** V sobotu byl vybrán nejbližší volný termín na pondělí 7. 12. 2026. Účastník zvolil `OFFLINE` místo předepsaného `ONLINE`. Předem schválená změna protokolu není doložena; podmínka režimu ONLINE tedy nebyla splněna. Pozorování porozumění stavu PENDING zůstává použitelné pouze v popsaném rozsahu. Původní protokol se zpětně nemění.

## 2. Účastník a podmínky

| Položka | Záznam |
|---|---|
| Datum, čas a časové pásmo | 5. 12. 2026 (sobota); rezervace vytvořena v 18:33:10 Europe/Budapest. Přesný začátek sezení nebyl zaznamenán. |
| Commit záznamu C12 | [`38d32948951f013ced8a04fccd5a795b5465b519`](https://github.com/ksublo/consultation_reservation_system/commit/38d32948951f013ced8a04fccd5a795b5465b519), PR #78; commit byl vytvořen v 19:30 Europe/Budapest. |
| Verze aplikace spuštěná během sezení | Neověřena. Dříve uvedený commit `38d32948951f013ced8a04fccd5a795b5465b519` vznikl až v 19:30, po rezervaci v 18:33. Jde o commit záznamu, nikoli doloženou identitu běžící aplikace. Pro doplnění je potřeba tehdejší checkout SHA a případný diff, nebo identifikace nasazeného buildu. Pozdější automatické testy tento údaj nenahrazují. |
| Anonymní označení | P1; jméno se v tomto záznamu neuvádí. |
| Role účastníka | Student. |
| Vztah k cílovému uživateli | Cílový uživatel — student provádějící rezervaci konzultace. |
| Předchozí zkušenost s aplikací a podobnými systémy | Aplikaci před testem neznal; na univerzitě běžně domlouvá konzultace e-mailem. |
| Souhlas s účastí | Ano, potvrzeno moderátorem. |
| Rozhraní a zařízení | Jazyk rozhraní, prohlížeč a zařízení nebyly zaznamenány. |
| Testovací prostředí | Test aplikace proběhl lokálně; readback rezervace proběhl proti PostgreSQL databázi. |
| Testovací data | Pondělí 7. 12. 2026, 14:00–14:30 Europe/Budapest, učitel Karel Černý; slot `67c22312-963d-48f2-a116-9c66cab42111`, před rezervací aktivní a volný; dostupnost a tříhodinová hranice ověřeny. |

Hesla, session tokeny a zbytečné osobní údaje do tohoto záznamu nekopíruj.

## 3. Rozhovor před použitím aplikace

Polož otázky v uvedeném pořadí, bez vysvětlování stavů aplikace. Dovoleny jsou jen neutrální doplňující otázky z C11. Níže uvedené odpovědi jsou jazykově upravené moderátorem podle předaných poznámek; nejde o doslovný přepis. Zachovej jejich význam a odděl odpověď od vlastní interpretace.

| # | Otázka | Odpověď — jazykově upravený záznam moderátora | Neutrální doplnění | Oddělená interpretace / očekávání |
|---|---|---|---|---|
| 1 | Když si domlouváte konzultaci s učitelem, podle čeho poznáte, že je schůzka skutečně dohodnutá? | Systém jsem ještě neviděl, ale myslím, že by tam měla být nějaká hláška nebo stav, ze kterého poznám, že je konzultace potvrzená. | Žádné další doplnění nebylo potřeba. | Očekává viditelnou hlášku nebo stav potvrzení; uvedl, že před rozhovorem systém ještě neviděl. |
| 2 | Jaké informace byste chtěl znát před odesláním žádosti o konzultaci? | Hlavně kdy to bude, jak to bude a s kým, aby bylo všechno správně rezervované. U nás na univerzitě to většinou řešíme e-mailem, takže hned vidím, komu píšu. Tady bych měl zřejmě vidět, kdy a s kým mám konzultaci naplánovanou. | Žádné další doplnění nebylo potřeba. | Potřebuje znát termín a učitele; uvádí také „jak“ bude konzultace probíhat. E-mail používá jako srovnání, kde zná adresáta. |
| 3 | Co byste očekával, že se stane po odeslání žádosti? | Čekám, že konzultace bude nějak zarezervovaná, ale nečekám, že bude hned potvrzená. Když píšu e-mail, domlouvám se s pedagogem na vhodném datu a čase. I když si vyberu některý z nabízených termínů, pedagog stále neví, co chci konzultovat, takže budu asi čekat na schválení žádosti. | Žádné další doplnění nebylo potřeba. | Rozlišuje odeslání žádosti od potvrzení a očekává, že učitel musí žádost schválit. |
| 4 | Jaké informace byste potřeboval, kdyby se vaše plány změnily poté, co učitel žádost přijal? | Asi bych ji chtěl moct stornovat, kdyby se něco změnilo a nemohl bych se dostavit. A kdyby učitel termín z nějakého důvodu přesunul, měl bych o tom vědět. | Žádné další doplnění nebylo potřeba. | Očekává možnost storna a zprávu, pokud učitel termín přesune. |
| 5 | Co byste očekával, kdyby učitel neodpověděl a konzultace se už blížila? | Pořád bych čekal na jeho odpověď, ale pokud by mi neodpověděl přes aplikaci, asi bych ho kontaktoval e-mailem. | Žádné další doplnění nebylo potřeba. | Očekává odpověď učitele a při jejím nedostatku plánuje použít e-mail. |

## 4. Praktická sonda B

### Zadání a průběh sondy

Účastník se přihlásil jako student, vybral nejbližší volný termín u Karla Černého na pondělí 7. 12. 2026 14:00–14:30 a odeslal žádost `C11-B` s poznámkou `Discuss the validation evidence.` Zvolil režim **OFFLINE**. Význam stavu `PENDING` ani očekávaný technický výsledek mu předem sdělen nebyl.

### Pozorování

| Čas / pořadí | Akce a záznam moderátora | Chyba nebo váhání | Poskytnutá pomoc | Poznámka pozorovatele |
|---|---|---|---|---|
| 1 | Účastník intuitivně našel nejbližší volný termín v pondělí 7. 12. 2026. | Bez váhání. | Žádná. | Termín u Karla Černého 14:00–14:30 byl před testem ověřen jako volný. |
| 2 | Účastník vyplnil a odeslal všechny požadované údaje. | Bez váhání a bez chyby. | Žádná. | Úkol dokončil samostatně. |
| 3 | Po odeslání se zobrazila krátká zpráva, která zmizela. Účastník sám otevřel „Moje rezervace“, našel žádost ve stavu „Čeká na schválení“ a tam skončil. | Bez váhání a bez chyby. | Žádná. | Stav považoval za normální; čeká na odpověď učitele a schválení žádosti. |

- **Kdy účastník oznámil dokončení a přesná slova:** Po zobrazení stavu „Čeká na schválení“ v „Moje rezervace“. Jazykově upravený záznam komentáře: „Považuju to za normální chování systému a čekám na odpověď učitele.“
- **Co podle účastníka proběhlo:** Odeslal žádost o konzultaci; krátké potvrzovací oznámení zmizelo a žádost našel v „Moje rezervace“. Záznam je parafráze moderátora.
- **Co podle účastníka nastane dál:** Čeká na odpověď učitele.
- **Co účastník myslí stavem žádosti („rezervováno“, „dohodnuto“ apod.):** Žádost je podaná, ale účastník ještě čeká na odpověď/schválení učitele; stav považuje za normální chování systému.
- **Byla potřeba pomoc?** Ne. Účastník celý úkol provedl samostatně.

## 5. Ověření uloženého stavu

Read-only readback byl proveden po dokončení úkolu. Účastníkovi během úkolu nebyly ukázány databázové dotazy ani interní API.

| Očekávaná položka z protokolu C11-B | Skutečný readback |
|---|---|
| Právě jedna rezervace pro testovací požadavek a vybraný termín | Ověřeno read-only dotazem: právě jedna odpovídající rezervace pro studenta, slot a `C11-B`. |
| Režim a stav žádosti | `OFFLINE`, `PENDING` — čeká na schválení učitelem. |
| Uložená událost historie `CREATED` | Ověřena; ID události `c854a637-ed9f-415e-8962-b635c309bdcc`. |
| Oznámení učiteli typu `RESERVATION_CREATED` | Ověřeno v databázi, adresátem je učitel Karel Černý; zpráva je uložená a dosud nepřečtená. |
| ID testovací rezervace (jen ID, bez tokenů nebo osobních údajů) | `be754318-0d17-465b-8054-1e378ad69419`. |
| Způsob a umístění důkazu — např. read-only SQL výpis | Moderátor uvádí readback z 5. 12. 2026; původní SQL výstup není přiložen. Reprodukovatelný anonymizovaný dotaz a stav dostupnosti důkazu: `docs/evidence/C12_readback.sql`. Kontrola zdejší lokální databáze 6. 12. 2026 nenašla uvedené ID rezervace (0 řádků); nevyvrací tím záznam z jiného prostředí. Pro nezávislé ověření je potřeba výstup z původní databáze. |

## 6. Zjištění, rozhodnutí a omezení

- **Co fungovalo podle záměru:** Podle moderátora účastník intuitivně našel volný termín, vyplnil údaje bez váhání a sám zkontroloval „Moje rezervace“. Po zmizení krátké zprávy našel žádost ve stavu „Čeká na schválení“.
- **Co účastníkovi nebylo jasné nebo nefungovalo:** Moderátor nehlásí váhání ani poskytnutou pomoc. Přesto nebyla splněna podmínka ONLINE: uložený režim je dle záznamu OFFLINE. Příčina této odchylky není doložena. Účastníkovo shrnutí je parafráze, ne doslovný přepis.
- **Jaké tvrzení výsledek podporuje nebo zpochybňuje:** Účastník samostatně dokončil žádost, rozpoznal stav čekající na učitele a očekává odpověď. Databáze potvrzuje jednu uloženou rezervaci `PENDING` v režimu `OFFLINE`, historii `CREATED` i nepřečtené oznámení učiteli.
- **Rozhodnutí — ponechat, změnit nebo dále ověřit:** Ponechat zjištění o porozumění čekajícímu stavu; podmínku ONLINE označit jako nesplněnou. Doplnit původní identifikaci běhu a SQL důkaz, pokud jsou dostupné. Nové ověření ONLINE provést jako samostatný datovaný běh, nikoli přepis tohoto sezení.
- **Proč:** Účastník se bez pomoci dostal od výběru termínu k žádosti čekající na schválení, porozuměl jejímu stavu a readback potvrdil uložení i navazující záznamy. Testovaný režim byl `OFFLINE`.
- **Omezení:** Jedno sezení s jedním účastníkem; výsledek potvrzuje průchod tímto scénářem a nelze jej zobecnit na všechny studenty ani na dlouhodobou použitelnost.

Interpretace nesmí zaměnit názor účastníka za technický důkaz ani technicky správný uložený stav za důkaz, že mu uživatel správně porozuměl. Neúspěch, blokovaný krok i neprovedenou část zaznamenej otevřeně.

## 7. Kontrola před finálním ZIPem

- [x] Zúčastnil se člověk mimo tým, který aplikaci dosud neznal.
- [x] Účastník souhlasil; v záznamu není jeho jméno ani zbytečné osobní údaje.
- [ ] Testovaná revize aplikace je nezávisle doložena; známý je pouze commit záznamu C12.
- [ ] Přesný začátek sezení, jazyk rozhraní, prohlížeč a zařízení nebyly zaznamenány; známé datum a čas vytvoření rezervace jsou uvedeny výše.
- [x] Byly zachovány všechny čtyři připravené protokoly C11 A–D.
- [ ] Původní SQL důkaz je přiložen; zatím je k dispozici pouze shrnutí readbacku moderátorem.
- [x] Odpovědi, pozorování, interpretace, rozhodnutí a omezení jsou od sebe rozlišené.
- [ ] Výsledek C12 a odkazy na potřebnou evidenci jsou zahrnuty ve finálním ZIPu.
