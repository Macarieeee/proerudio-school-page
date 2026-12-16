# Verificare cursuri de vară

**44/44 combinații trecute.** Am verificat cele 22 de destinații din meniul real în Chromium, la 390 și 1440 px. Primul build a trecut 40 de combinații. După corectarea spațiilor la Cinematics și a locatorului Unicode pentru nivelul la Apprendre, am repetat cele patru combinații afectate pe buildul final. HTML-ul servit pentru cele două rute retestate are aceeași amprentă SHA-256 ca fișierele din `dist`. [Rezultat combinat](combined.json) · [Prima rulare](first-pass.json) · [Retest final](after.json)

Am verificat începutul corpului paginii, elementele goale și separarea textului. Cinematics are o listă continuă cu cele 10 teme în ordinea inițială și linkul „Curs Cinematics 2015”. Paragraful despre ediția din 2015 păstrează textul de referință cu cele două spații corectate. Temele „Bribery and corruption” și „Designer people” sunt consecutive la Find Your Voice. [Cinematics mobil](cinematics-intro-390.png) · [Lista pe mobil](cinematics-themes-390.png) · [Cinematics desktop](cinematics-intro-1440.png) · [Lista pe desktop](cinematics-themes-1440.png)

Cele 25 de oferte structurate, linkurile lor și cele 100 de paragrafe substanțiale verificate s-au păstrat. La A World of Words 2, „ședițe” a devenit „ședințe”, iar tariful este 450 Lei. Au trecut și verificările pentru nivelurile unice, titlul tematic din Japonia Cool, perioada și duratele Summer Fun. Capturile sunt din prima integrare și documentează zonele de deasupra corecției finale de spațiere din paragraful Cinematics 2015. [Referință](before.json) · [Rezultate](combined.json)

Verificarea folosește infrastructura Playwright din proiect și modelul de inspecție DOM din skill-ul [webapp-testing](C:/Users/Mihai/.agents/skills/webapp-testing/SKILL.md).
