/* ================================================================
   ASVEL NEWS — FICHIER DE DONNÉES DU SITE
   ================================================================
   C'est le SEUL fichier à modifier pour mettre le site à jour.
   Ouvre-le avec le Bloc-notes (clic droit > Ouvrir avec > Bloc-notes)
   ou avec VS Code, modifie, enregistre, puis envoie-le chez ton hébergeur.

   ► APRÈS UN MATCH
     Cherche la ligne du match dans « matchs » et remplace
       asvel: null, adverse: null
     par le score, par exemple :
       asvel: 88, adverse: 80
     (asvel = points de l'ASVEL, adverse = points de l'adversaire,
      que l'ASVEL joue à domicile ou à l'extérieur)
     Tu peux aussi ajouter la journée : journee: 11

   ► CLASSEMENTS
     Modifie les chiffres dans « classementBetclic » et
     « classementEuroLeague » (l'ordre des lignes = l'ordre du classement).
     Change aussi la date dans « classementBetclicDate » / « classementEuroLeagueDate ».

   ► EFFECTIF
     Une ligne par joueur dans « effectif ». Pour un départ, supprime la ligne
     et ajoute-le dans « departs ».

   ► NOUVEL ARTICLE
     1. Copie un article existant du dossier « articles », renomme-le et change le texte.
     2. Ajoute une ligne EN HAUT de la liste « articles » ci-dessous.
     La une de l'accueil = le premier article de la liste.

   ► RÈGLES À RESPECTER (sinon la page reste vide)
     - Garde les guillemets "..." autour des textes.
     - Garde la virgule à la fin de chaque ligne entre { }.
     - Pour une apostrophe dans un texte, utilise ’ ou écris l\'ASVEL.
     - Dates au format "AAAA-MM-JJ" (ex : "2026-12-13").
   ================================================================ */

window.ASVEL = {

  miseAJour: "2027-01-02",

  /* MODE NOËL : neige, guirlande et bonnet sur le logo (true = activé). */
  modeNoel: false,

  /* MODE NOUVEL AN : feux d'artifice en fond, bandeau compte à rebours vers 2027, sons (bouton 🔊).
     Actif automatiquement entre « du » et « au » ; mets actif: false pour tout couper. */
  modeNouvelAn: { actif: false, du: "2026-12-26", au: "2027-01-07", minuit: "2027-01-01T00:00:00+01:00" },

  /* MESSAGES DE FIN D'ANNÉE : ils défilent sur l'accueil et dans le bandeau du haut.
     « du » et « au » (facultatifs) = période d'affichage, au format "AAAA-MM-JJ".
     Ajoute, modifie ou supprime des lignes librement.                          */
  messagesFetes: [
    { texte: "L’équipe d’ASVEL NEWS vous souhaite de joyeuses fêtes" },
    { texte: "Joyeux Noël à tous les supporters de l’ASVEL", au: "2026-12-26" },
    { texte: "Merci d’avoir suivi l’ASVEL avec nous en 2026" },
    { texte: "Bonnes fêtes de fin d’année, et rendez-vous à l’Astroballe" },
    { texte: "Pros, Espoirs, U18 : on vous donne rendez-vous en 2027" },
    { texte: "Bon réveillon à tous les supporters villeurbannais", du: "2026-12-29", au: "2027-01-01" },
    { texte: "Bonne année 2027 ! Allez l’ASVEL", du: "2026-12-31" },
  ],
  entraineur: "Tony Parker",

  /* ---------- MATCHS DE L'ÉQUIPE PRO ----------
     competition : "Betclic ÉLITE", "EuroLeague", "Coupe de France", "Supercoupe", "Leaders Cup"
     domicile : true (à la maison) ou false (à l'extérieur)                */
  matchs: [
    { date: "2026-09-19", competition: "Supercoupe", domicile: false, adversaire: "Roanne", salle: "Roanne", asvel: 71, adverse: 73, journee: null },
    { date: "2026-09-24", competition: "EuroLeague", domicile: true, adversaire: "Maccabi Tel Aviv", salle: "LDLC Arena", asvel: 84, adverse: 74, journee: 1 },
    { date: "2026-09-27", competition: "Betclic ÉLITE", domicile: false, adversaire: "Cholet", salle: "La Meilleraie, Cholet", asvel: 97, adverse: 85, journee: 1 },
    { date: "2026-09-30", competition: "EuroLeague", domicile: false, adversaire: "Panathinaikos", salle: "Telekom Center, Athènes", asvel: 79, adverse: 102, journee: 2 },
    { date: "2026-10-02", competition: "EuroLeague", domicile: true, adversaire: "Valence", salle: "LDLC Arena", asvel: 92, adverse: 105, journee: 3 },
    { date: "2026-10-04", competition: "Betclic ÉLITE", domicile: false, adversaire: "Gravelines-Dunkerque", salle: "Sportica, Gravelines", asvel: 70, adverse: 65, journee: 2 },
    { date: "2026-10-07", competition: "EuroLeague", domicile: false, adversaire: "Paris Basketball", salle: "Adidas Arena, Paris", asvel: 98, adverse: 96, journee: 4 },
    { date: "2026-10-11", competition: "Betclic ÉLITE", domicile: true, adversaire: "Roanne", salle: "Astroballe", asvel: 96, adverse: 77, journee: 3 },
    { date: "2026-10-13", competition: "EuroLeague", domicile: true, adversaire: "Étoile Rouge Belgrade", salle: "Astroballe", asvel: 82, adverse: 84, journee: 5 },
    { date: "2026-10-15", competition: "EuroLeague", domicile: false, adversaire: "Real Madrid", salle: "Madrid", asvel: 92, adverse: 111, journee: 6 },
    { date: "2026-10-17", competition: "Betclic ÉLITE", domicile: false, adversaire: "Limoges", salle: "Beaublanc, Limoges", asvel: 97, adverse: 94, journee: 4 },
    { date: "2026-10-23", competition: "EuroLeague", domicile: false, adversaire: "Zalgiris Kaunas", salle: "Zalgirio Arena, Kaunas", asvel: 85, adverse: 105, journee: 7 },
    { date: "2026-10-25", competition: "Betclic ÉLITE", domicile: true, adversaire: "Nancy", salle: "Astroballe", asvel: 78, adverse: 74, journee: 5 },
    { date: "2026-10-28", competition: "EuroLeague", domicile: true, adversaire: "Partizan Belgrade", salle: "LDLC Arena", asvel: 82, adverse: 75, journee: 8 },
    { date: "2026-10-30", competition: "EuroLeague", domicile: true, adversaire: "Baskonia", salle: "LDLC Arena", asvel: 94, adverse: 79, journee: 9 },
    { date: "2026-11-01", competition: "Betclic ÉLITE", domicile: false, adversaire: "Saint-Quentin", salle: "Saint-Quentin", asvel: 94, adverse: 99, journee: 6 },
    { date: "2026-11-05", competition: "EuroLeague", domicile: true, adversaire: "Bayern Munich", salle: "LDLC Arena", asvel: 95, adverse: 99, journee: 10 },
    { date: "2026-11-07", competition: "Betclic ÉLITE", domicile: true, adversaire: "Pau-Lacq-Orthez", salle: "Astroballe", asvel: 106, adverse: 97, journee: 7 },
    { date: "2026-11-13", competition: "EuroLeague", domicile: true, adversaire: "Besiktas", salle: "LDLC Arena", asvel: 91, adverse: 95, journee: 11 },
    { date: "2026-11-15", competition: "Betclic ÉLITE", domicile: false, adversaire: "Le Mans", salle: "Antarès, Le Mans", asvel: 93, adverse: 109, journee: 8 },
    { date: "2026-11-17", competition: "EuroLeague", domicile: false, adversaire: "Fenerbahçe", salle: "Istanbul", asvel: 81, adverse: 115, journee: 12 },
    { date: "2026-11-20", competition: "EuroLeague", domicile: false, adversaire: "Anadolu Efes", salle: "Istanbul", asvel: 81, adverse: 107, journee: 13 },
    { date: "2026-11-22", competition: "Betclic ÉLITE", domicile: true, adversaire: "Bourg-en-Bresse", salle: "Astroballe", asvel: 91, adverse: 101, journee: 9 },
    { date: "2026-11-24", competition: "EuroLeague", domicile: true, adversaire: "Olimpia Milan", salle: "LDLC Arena", asvel: 91, adverse: 95, journee: 14 },
    { date: "2026-12-02", competition: "Coupe de France", domicile: false, adversaire: "Hyères-Toulon", salle: "Palais des Sports, Toulon", asvel: 95, adverse: 94, journee: null },
    { date: "2026-12-04", competition: "EuroLeague", domicile: false, adversaire: "Olympiacos", salle: "Le Pirée", asvel: 81, adverse: 97, journee: 15 },
    { date: "2026-12-06", competition: "Betclic ÉLITE", domicile: false, adversaire: "Strasbourg", salle: "Rhénus, Strasbourg", asvel: 90, adverse: 87, journee: 10 },
    { date: "2026-12-10", competition: "EuroLeague", domicile: false, adversaire: "Hapoel Tel Aviv", salle: "Sofia", asvel: 81, adverse: 110, journee: 16 },
    { date: "2026-12-13", competition: "Betclic ÉLITE", domicile: true, adversaire: "Paris Basketball", salle: "Astroballe", asvel: 89, adverse: 108, journee: 11 },
    { date: "2026-12-15", competition: "EuroLeague", domicile: false, adversaire: "Virtus Bologne", salle: "Unipol Hall (Bologne)", heure: "20h30", asvel: 83, adverse: 96, journee: 17 },
    { date: "2026-12-17", competition: "EuroLeague", domicile: true, adversaire: "Dubai Basketball", salle: "Astroballe", heure: "20h00", asvel: 85, adverse: 101, journee: 18 },
    { date: "2026-12-20", competition: "Betclic ÉLITE", domicile: true, adversaire: "Nanterre 92", salle: "Astroballe", heure: "16h30", asvel: 80, adverse: 74, journee: 13 },
    { date: "2026-12-22", competition: "EuroLeague", domicile: true, adversaire: "FC Barcelone", salle: "LDLC Arena", heure: "20h00", asvel: 85, adverse: 93, journee: 19 },
    { date: "2026-12-26", competition: "Betclic ÉLITE", domicile: true, adversaire: "Dijon", salle: "Astroballe", heure: "20h30", asvel: 77, adverse: 86, journee: 14 },
    { date: "2026-12-28", competition: "Betclic ÉLITE", domicile: false, adversaire: "Chalon-sur-Saône", salle: "Le Colisée, Chalon", heure: "18h30", asvel: 80, adverse: 87, journee: 13, note: "a.p." },
    { date: "2026-12-30", competition: "EuroLeague", domicile: true, adversaire: "Olympiacos", salle: "LDLC Arena", heure: "20h00", asvel: 83, adverse: 109, journee: 20 },
    { date: "2027-01-08", competition: "EuroLeague", domicile: false, adversaire: "Étoile Rouge Belgrade", salle: "Štark Arena, Belgrade", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 21 },
    { date: "2027-01-10", competition: "Betclic ÉLITE", domicile: false, adversaire: "Boulazac", salle: "Le Palio, Boulazac", tv: "DAZN", heure: "16h30", asvel: null, adverse: null, journee: 15 },
    { date: "2027-01-12", competition: "EuroLeague", domicile: true, adversaire: "Zalgiris Kaunas", salle: "LDLC Arena", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 22 },
    { date: "2027-01-14", competition: "EuroLeague", domicile: false, adversaire: "Olimpia Milan", salle: "Unipol Forum, Milan", heure: "20h30", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 23 },
    { date: "2027-01-16", competition: "Betclic ÉLITE", domicile: false, adversaire: "Paris Basketball", salle: "Accor Arena, Paris", tv: "DAZN", heure: "20h30", asvel: null, adverse: null, journee: 16 },
    { date: "2027-01-21", competition: "EuroLeague", domicile: false, adversaire: "Valence", salle: "Roig Arena, Valence", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 24 },
    { date: "2027-01-23", competition: "Betclic ÉLITE", domicile: true, adversaire: "Strasbourg", salle: "Astroballe", heure: "20h30", tv: "DAZN", asvel: null, adverse: null, journee: 17 },
    { date: "2027-01-29", competition: "EuroLeague", domicile: true, adversaire: "Hapoel Tel Aviv", salle: "Astroballe", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 25 },
    { date: "2027-01-31", competition: "Betclic ÉLITE", domicile: false, adversaire: "Bourg-en-Bresse", salle: "Ekinox, Bourg", heure: "19h00", tv: "DAZN", asvel: null, adverse: null, journee: 18 },
    { date: "2027-02-03", competition: "EuroLeague", domicile: false, adversaire: "FC Barcelone", salle: "Palau Blaugrana, Barcelone", heure: "20h30", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 26 },
    { date: "2027-02-05", competition: "EuroLeague", domicile: true, adversaire: "Fenerbahçe", salle: "Astroballe", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 27 },
    { date: "2027-02-07", competition: "Betclic ÉLITE", domicile: true, adversaire: "Chalon-sur-Saône", salle: "Astroballe", heure: "19h00", tv: "DAZN", asvel: null, adverse: null, journee: 19 },
    { date: "2027-02-10", competition: "EuroLeague", domicile: true, adversaire: "Anadolu Efes", salle: "LDLC Arena", heure: "20h00", tv: "EuroLeague TV", asvel: null, adverse: null, journee: 28 },
    { date: "2027-02-12", competition: "Betclic ÉLITE", domicile: true, adversaire: "Boulazac", salle: "Astroballe", heure: "20h00", tv: "DAZN", asvel: null, adverse: null, journee: 20 },
    { date: "2027-02-16", competition: "Coupe de France", domicile: true, adversaire: "Le Mans", salle: "Astroballe", heure: "20h00", asvel: null, adverse: null, journee: null },
    { date: "2027-03-05", competition: "EuroLeague", domicile: false, adversaire: "Bayern Munich", salle: "SAP Garden, Munich", asvel: null, adverse: null, journee: null },
    { date: "2027-03-06", competition: "Betclic ÉLITE", domicile: false, adversaire: "Nanterre", salle: "Nanterre", asvel: null, adverse: null, journee: null },
    { date: "2027-03-09", competition: "EuroLeague", domicile: false, adversaire: "Besiktas", salle: "Istanbul", asvel: null, adverse: null, journee: null },
    { date: "2027-03-11", competition: "EuroLeague", domicile: false, adversaire: "Maccabi Tel Aviv", salle: "Belgrade", asvel: null, adverse: null, journee: null },
    { date: "2027-03-13", competition: "Betclic ÉLITE", domicile: true, adversaire: "Le Mans", salle: "Astroballe", asvel: null, adverse: null, journee: null },
    { date: "2027-03-19", competition: "EuroLeague", domicile: true, adversaire: "Virtus Bologne", salle: "Astroballe", asvel: null, adverse: null, journee: null },
    { date: "2027-03-20", competition: "Betclic ÉLITE", domicile: false, adversaire: "Pau-Lacq-Orthez", salle: "Palais des Sports, Pau", asvel: null, adverse: null, journee: null },
    { date: "2027-03-23", competition: "EuroLeague", domicile: true, adversaire: "Panathinaikos", salle: "LDLC Arena", asvel: null, adverse: null, journee: null },
    { date: "2027-03-25", competition: "EuroLeague", domicile: true, adversaire: "Paris Basketball", salle: "LDLC Arena", asvel: null, adverse: null, journee: null },
    { date: "2027-03-27", competition: "Betclic ÉLITE", domicile: true, adversaire: "Cholet", salle: "Astroballe", asvel: null, adverse: null, journee: null },
    { date: "2027-04-02", competition: "EuroLeague", domicile: false, adversaire: "Partizan Belgrade", salle: "Belgrade Arena", asvel: null, adverse: null, journee: null },
    { date: "2027-04-03", competition: "Betclic ÉLITE", domicile: false, adversaire: "Dijon", salle: "Palais des Sports, Dijon", asvel: null, adverse: null, journee: null },
    { date: "2027-04-06", competition: "EuroLeague", domicile: false, adversaire: "Baskonia", salle: "Buesa Arena, Vitoria", asvel: null, adverse: null, journee: null },
    { date: "2027-04-08", competition: "EuroLeague", domicile: true, adversaire: "Real Madrid", salle: "LDLC Arena", asvel: null, adverse: null, journee: null },
    { date: "2027-04-10", competition: "Betclic ÉLITE", domicile: true, adversaire: "Gravelines-Dunkerque", salle: "Astroballe", asvel: null, adverse: null, journee: null },
    { date: "2027-04-16", competition: "EuroLeague", domicile: false, adversaire: "Dubai Basketball", salle: "Dubaï", asvel: null, adverse: null, journee: null },
    { date: "2027-04-17", competition: "Betclic ÉLITE", domicile: false, adversaire: "Roanne", salle: "Halle Vacheresse, Roanne", asvel: null, adverse: null, journee: null },
    { date: "2027-04-27", competition: "Betclic ÉLITE", domicile: true, adversaire: "Limoges", salle: "Astroballe", asvel: null, adverse: null, journee: null },
    { date: "2027-05-01", competition: "Betclic ÉLITE", domicile: false, adversaire: "Nancy", salle: "Palais des Sports Jean-Weille, Nancy", asvel: null, adverse: null, journee: null },
    { date: "2027-05-09", competition: "Betclic ÉLITE", domicile: true, adversaire: "Saint-Quentin", salle: "Astroballe", asvel: null, adverse: null, journee: null },
  ],

  /* ---------- CLASSEMENT BETCLIC ÉLITE ---------- */
  classementBetclicDate: "28 décembre 2026 (après Chalon – ASVEL, match en retard de la 13e journée)",
  classementBetclic: [
    { equipe: "Paris Basketball", joues: 14, victoires: 13, defaites: 1, pointsPour: 1400, pointsContre: 1191 },
    { equipe: "Le Mans", joues: 14, victoires: 11, defaites: 3, pointsPour: 1360, pointsContre: 1237 },
    { equipe: "Nanterre", joues: 14, victoires: 10, defaites: 4, pointsPour: 1252, pointsContre: 1119 },
    { equipe: "Dijon", joues: 14, victoires: 10, defaites: 4, pointsPour: 1276, pointsContre: 1181 },
    { equipe: "Roanne", joues: 14, victoires: 9, defaites: 5, pointsPour: 1150, pointsContre: 1150 },
    { equipe: "LDLC ASVEL", joues: 14, victoires: 8, defaites: 6, pointsPour: 1238, pointsContre: 1243 },
    { equipe: "Strasbourg", joues: 14, victoires: 8, defaites: 6, pointsPour: 1176, pointsContre: 1210 },
    { equipe: "Chalon-sur-Saône", joues: 14, victoires: 7, defaites: 7, pointsPour: 1289, pointsContre: 1223 },
    { equipe: "Cholet", joues: 14, victoires: 7, defaites: 7, pointsPour: 1150, pointsContre: 1198 },
    { equipe: "Limoges", joues: 14, victoires: 5, defaites: 9, pointsPour: 1194, pointsContre: 1233 },
    { equipe: "Nancy", joues: 13, victoires: 4, defaites: 9, pointsPour: 1063, pointsContre: 1093 },
    { equipe: "Bourg-en-Bresse", joues: 13, victoires: 4, defaites: 9, pointsPour: 1133, pointsContre: 1174 },
    { equipe: "Pau-Lacq-Orthez", joues: 14, victoires: 4, defaites: 10, pointsPour: 1128, pointsContre: 1206 },
    { equipe: "Gravelines-Dunkerque", joues: 14, victoires: 4, defaites: 10, pointsPour: 1159, pointsContre: 1258 },
    { equipe: "Boulazac", joues: 14, victoires: 4, defaites: 10, pointsPour: 1113, pointsContre: 1217 },
    { equipe: "Saint-Quentin", joues: 14, victoires: 3, defaites: 11, pointsPour: 1221, pointsContre: 1369 },
  ],


  /* ---------- CLASSEMENT EUROLEAGUE ---------- */
  classementEuroLeagueDate: "31 décembre 2026 (après la 20e journée complète ; à égalité de victoires, ordre indicatif)",
  classementEuroLeague: [
    { equipe: "Olympiacos", victoires: 16, defaites: 4 },
    { equipe: "Fenerbahçe", victoires: 15, defaites: 5 },
    { equipe: "Valence", victoires: 14, defaites: 6 },
    { equipe: "Dubai Basketball", victoires: 14, defaites: 6 },
    { equipe: "Panathinaikos", victoires: 13, defaites: 7 },
    { equipe: "Étoile Rouge Belgrade", victoires: 13, defaites: 7 },
    { equipe: "Partizan Belgrade", victoires: 11, defaites: 9 },
    { equipe: "Virtus Bologne", victoires: 10, defaites: 10 },
    { equipe: "Paris Basketball", victoires: 10, defaites: 10 },
    { equipe: "Real Madrid", victoires: 10, defaites: 10 },
    { equipe: "Hapoel Tel Aviv", victoires: 10, defaites: 10 },
    { equipe: "Zalgiris Kaunas", victoires: 10, defaites: 10 },
    { equipe: "Olimpia Milan", victoires: 10, defaites: 10 },
    { equipe: "FC Barcelone", victoires: 9, defaites: 11 },
    { equipe: "Anadolu Efes", victoires: 8, defaites: 12 },
    { equipe: "Besiktas", victoires: 7, defaites: 13 },
    { equipe: "Baskonia", victoires: 6, defaites: 14 },
    { equipe: "Bayern Munich", victoires: 5, defaites: 15 },
    { equipe: "Maccabi Tel Aviv", victoires: 5, defaites: 15 },
    { equipe: "LDLC ASVEL", victoires: 4, defaites: 16 }
  ],

  /* ---------- EFFECTIF ----------
     taille en cm ; parcours et palmares = listes de lignes entre [ ]
     (clic sur un joueur = fiche détaillée)                              */
  effectif: [
    {"numero":null,"nom":"Patrick Baldwin Jr","poste":"Ailier","parcours":["Université : Milwaukee (2021-2022)","Draft NBA 2022 : 28e choix (Golden State Warriors)","2022-2023 : Golden State Warriors (NBA)","2023-2025 : Washington Wizards (NBA)","2025 : Los Angeles Clippers (NBA)","2025-2026 : Los Angeles Clippers, Philadelphia 76ers et Sacramento Kings (NBA)","2026 : Étoile Rouge de Belgrade","Depuis décembre 2026 : ASVEL (pigiste médical pour deux mois)"],"palmares":["Champion du monde U19 avec les États-Unis (2021)","McDonald’s All-American (2021)"]},
    {"numero":1,"nom":"Marc-Owen Fodzo Dada","poste":"Meneur / Arrière","parcours":["Basket Club Courneuvien (jeunes, jusqu’en U17)","2022-2023 : Vendée Challans Basket (U18)","2023-2025 : SLUC Nancy (centre de formation, Espoirs)","Janvier 2025 : premier contrat professionnel avec Nancy","2025-2026 : SLUC Nancy (Betclic ÉLITE)","Depuis 2026 : ASVEL"],"palmares":["Champion de France Espoirs (2024)","Meilleur joueur à l’évaluation du championnat Espoirs (2024)","Équipe de France U19 (Coupe du monde U19 2025)"]},
    {"numero":3,"nom":"TyTy Washington Jr.","poste":"Meneur / Arrière","parcours":["Université : Kentucky (2021-2022)","Draft NBA 2022 : 29e choix (Memphis), échangé le soir même puis envoyé à Houston","2022-2023 : Houston Rockets (NBA)","2023-2024 : Milwaukee Bucks (NBA)","2024-2025 : Phoenix Suns (NBA)","2025-2026 : Los Angeles Clippers (NBA) et San Diego Clippers (G League)","Depuis 2026 : ASVEL"],"palmares":["Second cinq de la SEC (2022)","Sélectionné au Next Up Game de G League (2025)"]},
    {"numero":7,"nom":"Lorenz Sanz","poste":"Meneur / Arrière","parcours":["2025-2026 : JDA Dijon (Espoirs Élite)","Depuis 2026 : ASVEL (Espoirs et équipe pro)"],"palmares":["Équipe de France U16 (EuroBasket U16 2025)"]},
    {"numero":8,"nom":"Patty Mills","poste":"Meneur / Arrière","parcours":["Université : Saint Mary’s (2007-2009)","Draft NBA 2009 : 55e choix (Portland)","2009-2011 : Portland Trail Blazers (NBA)","2011 : Melbourne Tigers (Australie)","2011-2012 : Xinjiang Flying Tigers (Chine)","2012-2021 : San Antonio Spurs (NBA)","2021-2023 : Brooklyn Nets (NBA)","2023-2024 : Atlanta Hawks (NBA)","2024 : Miami Heat (NBA)","2024-2025 : Utah Jazz (NBA)","2025 : Los Angeles Clippers (NBA)","2026 : La Laguna Tenerife (Espagne)","Depuis 2026 : ASVEL"],"palmares":["Champion NBA avec San Antonio (2014)","Médaille de bronze aux Jeux olympiques de Tokyo avec l’Australie (2021)","Gaze Medal (2008, 2010, 2021)"]},
    {"numero":51,"nom":"Tremont Waters","poste":"Meneur / Arrière","parcours":["Université : LSU (2017-2019)","Draft NBA 2019 : 51e choix (Boston)","2019-2021 : Boston Celtics (NBA)","2021-2022 : Wisconsin Herd (G League), Toronto Raptors et Washington Wizards (NBA)","2022-2024 : Gigantes de Carolina (Porto Rico)","2022-2023 : Metropolitans 92","2023-2024 : Guangdong Southern Tigers (Chine)","2024-2025 : Shanghai Sharks (Chine)","2026 : Gigantes de Carolina (Porto Rico)","Depuis 2026 : ASVEL"],"palmares":["Champion de Porto Rico avec Carolina (2023)","Rookie de l’année en G League (2020)","Codéfenseur de l’année de la SEC (2019)"]},
    {"numero":11,"nom":"Edwin Jackson","poste":"Ailier","parcours":["2007-2014 : ASVEL (prêté à Nanterre en 2008-2009 et à Rouen en 2009-2010)","2014-2015 : FC Barcelone","2015-2016 : Málaga","2016-2017 : Estudiantes","2017-2018 : Guangdong Southern Tigers (Chine)","2018 : FC Barcelone","2018-2019 : Budućnost (Monténégro)","2019-2020 : ASVEL","2020-2022 : Estudiantes","2022 : Nanterre","2022-2023 : Menorca","Depuis 2023 : ASVEL"],"palmares":["Champion et vainqueur de la Coupe du Monténégro (2019)","Meilleur marqueur de Liga ACB (2017)","Meilleur joueur français de Pro A (2013)","Meilleur marqueur de Pro A (2014)","Médaille de bronze à la Coupe du monde avec la France (2014)"]},
    {"numero":25,"nom":"Hugo Besson","poste":"Meneur / Arrière","parcours":["2018-2021 : Élan Chalon (prêté à Saint-Quentin en 2020-2021)","2021-2022 : New Zealand Breakers (Australie)","Draft NBA 2022 : 58e choix (Indiana, droits envoyés à Milwaukee)","2022-2023 : Metropolitans 92","2023-2024 : FMP Belgrade (Serbie)","2024 : Varese (Italie)","2024-2025 : Manisa (Turquie)","2025-2026 : Tofaş (Turquie)","Depuis 2026 : ASVEL"],"palmares":["Meilleur marqueur et meilleur jeune de Pro B (2021)","Maillot n°25 retiré par Saint-Quentin"]},
    {"numero":97,"nom":"Juhann Begarin","poste":"Ailier","parcours":["Centre fédéral (CFBB)","2019-2023 : Paris Basketball","Draft NBA 2021 : 45e choix (Boston)","2023-2024 : Nanterre 92","2024-2026 : AS Monaco","Depuis octobre 2026 : ASVEL (pigiste médical, puis prolongé jusqu’à la fin de la saison)"],"palmares":["Champion de France avec Monaco (2026)","Coupe de France et Leaders Cup avec Monaco (2026)","Supercoupe de France avec Monaco (2025)"]},
    {"numero":14,"nom":"Both Gach","poste":"Ailier","parcours":["Université : Utah (2018-2020), Minnesota (2020-2021), puis Utah (2021-2022)","2022-2023 : Sigal Prishtina (Kosovo)","2023-2024 : BC Nokia (Finlande)","2024-2025 : Darüşşafaka (Turquie)","2025-2026 : JL Bourg","Depuis 2026 : ASVEL"],"palmares":["Vainqueur de l’EuroCup avec Bourg (2026)","Second cinq de l’EuroCup (2026)","Champion, MVP et MVP des finales en Finlande (2024)"]},
    {"numero":23,"nom":"David Lighty","poste":"Ailier","parcours":["Université : Ohio State (2006-2011)","2011 : Cantù (Italie)","2011-2012 : Vanoli Cremona (Italie)","2012-2014 : Nanterre","2014-2016 : ASVEL","2016-2017 : Aquila Trento (Italie)","2017 : Dinamo Sassari (Italie)","Depuis 2017 : ASVEL"],"palmares":["5 fois champion de France (2013, 2016, 2019, 2021, 2022)","2 fois MVP des finales (2013, 2021)","3 Coupes de France (2014, 2019, 2021)","Supercoupe de France (2016)","2 fois All-Star LNB (2013, 2019)","Vainqueur du NIT avec Ohio State (2008)"]},
    {"numero":35,"nom":"Yves Pons","poste":"Ailier","parcours":["Université : Tennessee (2017-2021)","2021-2022 : Memphis Grizzlies (NBA) et Memphis Hustle (G League)","2022-2023 : ASVEL","2023-2025 : Girona (Espagne)","2025-2026 : Andorre (Espagne)","Depuis 2026 : ASVEL"],"palmares":["Leaders Cup avec l’ASVEL (2023)","Défenseur de l’année de la SEC (2020)","Champion d’Europe U16 avec la France (2014)"]},
    {"numero":93,"nom":"Yohan Bassoumba","poste":"Ailier","parcours":["Caen Basket Calvados (Espoirs Élite 2)","Depuis 2026 : ASVEL (Espoirs et équipe pro)"],"palmares":[]},
    {"numero":99,"nom":"Jae Crowder","poste":"Ailier","parcours":["South Georgia Tech (2008-2009), Howard College (2009-2010), Marquette (2010-2012)","Draft NBA 2012 : 34e choix (Cleveland), échangé à Dallas","2012-2014 : Dallas Mavericks (NBA)","2014-2017 : Boston Celtics (NBA)","2017-2018 : Cleveland Cavaliers (NBA)","2018-2019 : Utah Jazz (NBA)","2019-2020 : Memphis Grizzlies (NBA)","2020 : Miami Heat (NBA)","2020-2023 : Phoenix Suns (NBA)","2023-2024 : Milwaukee Bucks (NBA)","2024-2025 : Sacramento Kings (NBA)","2026 : Vaqueros de Bayamón (Porto Rico)","Depuis 2026 : ASVEL"],"palmares":["All-Star du championnat portoricain (2026)","Joueur de l’année de la Big East (2012)","Champion NJCAA avec Howard College (2010)","Finaliste NBA (2020, 2021)"]},
    {"numero":77,"nom":"Nate Sestina","poste":"Ailier","parcours":["Université : Bucknell (2015-2019) puis Kentucky (2019-2020)","2021 : Long Island Nets (G League) et Hapoel Holon (Israël)","2021-2022 : Merkezefendi (Turquie)","2022-2023 : Türk Telekom (Turquie)","2023-2024 : Fenerbahçe (Turquie)","2024-2025 : Valence (Espagne)","2025-2026 : Olimpia Milan (Italie)","Depuis 2026 : ASVEL"],"palmares":["Champion de Turquie avec Fenerbahçe (2024)"]},
    {"numero":10,"nom":"Bodian Massa","poste":"Ailier","parcours":["Fos Provence Basket (formation, à partir de 2014)","2017-2022 : Fos Provence Basket (prêté à Saint-Chamond en 2018-2019)","2022-2023 : SIG Strasbourg","2023-2024 : JL Bourg","2024-2025 : Manresa (Espagne)","Depuis 2025 : ASVEL"],"palmares":[]},
    {"numero":12,"nom":"Mathis Dossou-Yovo","poste":"Pivot","parcours":["Centre fédéral (CFBB, 2015-2018)","2018-2020 : Élan Chalon","2020 : Évreux (Pro B)","2020-2021 : Blois (Pro B)","2021-2022 : Élan Chalon","2022-2024 : Saint-Quentin","2024-2025 : EWE Baskets Oldenburg (Allemagne)","2025 : Paris Basketball","2025-2026 : Nanterre 92","Depuis 2026 : ASVEL"],"palmares":["Champion de France avec Paris (2025)","MVP de Pro B (2023)","Cinq majeur de Betclic ÉLITE (2026)","International français"]},
    {"numero":21,"nom":"Joel Bolomboy","poste":"Pivot","parcours":["Université : Weber State (2012-2016)","Draft NBA 2016 : 52e choix (Utah)","2016-2017 : Utah Jazz (NBA)","2017-2018 : Milwaukee Bucks (NBA)","2018-2022 : CSKA Moscou (Russie)","2022-2023 : Olympiacos (Grèce)","2023-2026 : Étoile Rouge de Belgrade (Serbie)","Depuis 2026 : ASVEL"],"palmares":["Vainqueur de l’EuroLeague avec le CSKA (2019)","2 fois champion de VTB League (2019, 2021)","Champion, Coupe et Supercoupe de Grèce avec l’Olympiacos (2022-2023)","Champion de Serbie et de Ligue adriatique (2024)","2 Coupes de Serbie (2024, 2025)"]}
  ],

  /* ---------- MERCATO 2026-2027 (page /mercato) ----------
     date : "2026-08-22" (jour connu) ou "2026-08" (mois seulement).
     Pour ajouter un mouvement, copie une ligne dans la bonne liste. */
  mercato: {
    arrivees: [
      { date: "2026-07-07", nom: "Yves Pons", poste: "Ailier", de: "MoraBanc Andorre (Espagne)", info: "Retour au club (déjà à l’ASVEL en 2022-2023)" },
      { date: "2026-07-07", nom: "Joel Bolomboy", poste: "Pivot", de: "Étoile Rouge Belgrade (Serbie)", info: "Contrat de deux saisons" },
      { date: "2026-07", nom: "Both Gach", poste: "Ailier", de: "JL Bourg", info: "" },
      { date: "2026-08-10", nom: "Patty Mills", poste: "Meneur", de: "La Laguna Tenerife (Espagne)", info: "Contrat d’une saison" },
      { date: "2026-08-18", nom: "Marc-Owen Fodzo Dada", poste: "Meneur", de: "SLUC Nancy", info: "" },
      { date: "2026-08", nom: "Nate Sestina", poste: "Ailier fort", de: "Olimpia Milan (Italie)", info: "Contrat d’une saison" },
      { date: "2026-08-19", nom: "Jae Crowder", poste: "Ailier", de: "Vaqueros de Bayamón (Porto Rico)", info: "14 saisons en NBA" },
      { date: "2026-08-19", nom: "Myles Cale", poste: "Arrière / Ailier", de: "FC Barcelone", info: "Parti le 23 novembre" },
      { date: "2026-08-22", nom: "Hugo Besson", poste: "Arrière", de: "Tofaş (Turquie)", info: "" },
      { date: "2026-08-22", nom: "Mathis Dossou-Yovo", poste: "Pivot", de: "Nanterre 92", info: "" },
      { date: "2026-08-22", nom: "Tremont Waters", poste: "Meneur", de: "Gigantes de Carolina (Porto Rico)", info: "" },
      { date: "2026-08-22", nom: "TyTy Washington Jr.", poste: "Meneur", de: "Los Angeles Clippers (NBA)", info: "" },
      { date: "2026", nom: "Lorenz Sanz", poste: "Meneur / Arrière", de: "JDA Dijon (Espoirs)", info: "Espoirs et équipe pro" },
      { date: "2026", nom: "Yohan Bassoumba", poste: "Ailier", de: "Caen (Espoirs Élite 2)", info: "Espoirs et équipe pro" },
      { date: "2026-10-07", nom: "Juhann Begarin", poste: "Arrière / Ailier", de: "AS Monaco", info: "Pigiste médical, puis prolongé" },
      { date: "2026-12-31", nom: "Patrick Baldwin Jr", poste: "Ailier", de: "Étoile Rouge Belgrade (Serbie)", info: "Pigiste médical d’Yves Pons, pour deux mois" },
    ],
    departs: [
      { date: "2026-06", nom: "Thomas Heurtel", poste: "Meneur", vers: "", info: "Écarté depuis mai" },
      { date: "2026-06", nom: "Shaquille Harrison", poste: "Meneur", vers: "", info: "" },
      { date: "2026-06", nom: "Adam Atamna", poste: "Meneur", vers: "", info: "" },
      { date: "2026-06", nom: "Zac Seljaas", poste: "Ailier", vers: "", info: "" },
      { date: "2026-06", nom: "Paul Eboua", poste: "Ailier fort", vers: "", info: "" },
      { date: "2026-06", nom: "Armel Traoré", poste: "Ailier fort", vers: "", info: "" },
      { date: "2026-06", nom: "Amadou Sow", poste: "Pivot", vers: "", info: "" },
      { date: "2026-06", nom: "Bastien Vautier", poste: "Pivot", vers: "", info: "" },
      { date: "2026-07", nom: "Sylvain Francisco", poste: "Meneur", vers: "Panathinaikos (Grèce)", info: "Recruté au printemps, parti sans avoir joué" },
      { date: "2026-07", nom: "Melvin Ajinça", poste: "Ailier", vers: "Le Mans", info: "" },
      { date: "2026-07", nom: "Glynn Watson Jr.", poste: "Meneur", vers: "", info: "" },
      { date: "2026-08", nom: "Nick Weiler-Babb", poste: "Arrière", vers: "Étoile Rouge Belgrade (Serbie), en prêt", info: "Prêté sans avoir joué" },
      { date: "2026-08", nom: "Armoni Brooks", poste: "Arrière", vers: "Valence (Espagne), en prêt", info: "Arrivé de Milan en juillet, prêté sans avoir joué" },
      { date: "2026-08-13", nom: "Mbaye Ndiaye", poste: "Ailier fort", vers: "Olympiacos (Grèce)", info: "Après trois saisons" },
      { date: "2026-08", nom: "Braian Angola", poste: "Arrière / Ailier", vers: "", info: "" },
      { date: "2026-11-23", nom: "Myles Cale", poste: "Arrière / Ailier", vers: "", info: "D’un commun accord, après 6 matchs" },
    ],
    restent: [
      { date: "2026-07", nom: "Bodian Massa", poste: "Ailier", info: "Reste au club" },
      { date: "2026-08-21", nom: "Edwin Jackson", poste: "Ailier", info: "Prolongé" },
      { date: "2026-08-21", nom: "David Lighty", poste: "Ailier", info: "Prolongé" },
      { date: "2026-11-26", nom: "Juhann Begarin", poste: "Arrière / Ailier", info: "Prolongé jusqu’à la fin de la saison" },
    ],
    banc: "Tony Parker, président du club, devient aussi l’entraîneur après le départ de Pierric Poupet (officialisé le 15 juin 2026).",
    date: "2 janvier 2027",
  },

  departs: [
    { date: "2026-11-23", nom: "Myles Cale", texte: "Quitte le club d’un commun accord après 6 matchs.", lien: "articles/myles-cale-quitte-asvel.html" },
  ],

  /* ---------- ESPOIRS ÉLITE ET U18 ----------
     Même format que « matchs ». Laisse vide [] s'il n'y a rien.     */
  /* aConfirmer: true = la date exacte du match Espoirs n’est pas encore connue (affiché « date à confirmer »). Supprime-le quand la date est sûre. */
  matchsEspoirs: [
    { date: "2026-09-26", competition: "Espoirs Élite", domicile: false, adversaire: "Cholet", salle: "Cholet", asvel: 68, adverse: 97, journee: 1 },
    { date: "2026-10-03", competition: "Espoirs Élite", domicile: false, adversaire: "Gravelines-Dunkerque", salle: "Gravelines", asvel: 81, adverse: 80, journee: 2 },
    { date: "2026-10-10", competition: "Espoirs Élite", domicile: true, adversaire: "Roanne", salle: "Astroballe", asvel: 74, adverse: 63, journee: 3 },
    { date: "2026-10-17", competition: "Espoirs Élite", domicile: false, adversaire: "Limoges", salle: "Limoges", asvel: 70, adverse: 56, journee: 4 },
    { date: "2026-10-24", competition: "Espoirs Élite", domicile: true, adversaire: "Nancy", salle: "Astroballe", asvel: 87, adverse: 72, journee: 5 },
    /* score exact à compléter : victoire */
    { date: "2026-10-31", competition: "Espoirs Élite", domicile: false, adversaire: "Saint-Quentin", salle: "Saint-Quentin", asvel: null, adverse: null, resultat: "V", journee: 6 },
    { date: "2026-11-07", competition: "Espoirs Élite", domicile: true, adversaire: "Pau-Lacq-Orthez", salle: "Astroballe", asvel: 89, adverse: 64, journee: 7 },
    { date: "2026-11-14", competition: "Espoirs Élite", domicile: false, adversaire: "Le Mans", salle: "Le Mans", asvel: 72, adverse: 67, journee: 8 },
    { date: "2026-11-21", competition: "Espoirs Élite", domicile: true, adversaire: "Bourg-en-Bresse", salle: "Astroballe", asvel: 96, adverse: 99, journee: 9 },
    { date: "2026-11-28", competition: "Espoirs Élite", domicile: false, adversaire: "Chalon-sur-Saône", salle: "Chalon", asvel: 65, adverse: 85, journee: 10 },
    { date: "2026-12-05", competition: "Espoirs Élite", domicile: false, adversaire: "Strasbourg", salle: "Strasbourg", asvel: 107, adverse: 68, journee: 11 },
    { date: "2026-12-12", competition: "Espoirs Élite", domicile: true, adversaire: "Paris Basketball", salle: "Astroballe", heure: "17h00", asvel: 96, adverse: 100, journee: 12, note: "a.p." },
    { date: "2026-12-19", competition: "Espoirs Élite", domicile: true, adversaire: "Nanterre 92", salle: "Astroballe", heure: "16h30", asvel: 70, adverse: 78, journee: 13 },
    { date: "2027-01-09", competition: "Espoirs Élite", domicile: false, adversaire: "Boulazac", salle: "Boulazac", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 14 },
    { date: "2027-01-16", competition: "Espoirs Élite", domicile: false, adversaire: "Paris Basketball", salle: "Paris", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 15 },
    { date: "2027-01-23", competition: "Espoirs Élite", domicile: true, adversaire: "Strasbourg", salle: "Astroballe", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 16 },
    { date: "2027-01-30", competition: "Espoirs Élite", domicile: false, adversaire: "Bourg-en-Bresse", salle: "Bourg-en-Bresse", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 17 },
    { date: "2027-02-06", competition: "Espoirs Élite", domicile: true, adversaire: "Chalon-sur-Saône", salle: "Astroballe", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 18 },
    { date: "2027-02-13", competition: "Espoirs Élite", domicile: true, adversaire: "Boulazac", salle: "Astroballe", heure: "17h00", aConfirmer: true, asvel: null, adverse: null, journee: 19 },
  ],

  /* ---------- CLASSEMENT ESPOIRS ÉLITE ---------- */
  classementEspoirsDate: "20 décembre 2026 (après la 13e journée)",
  classementEspoirs: [
    { equipe: "Le Mans", joues: 13, victoires: 12, defaites: 1, pointsPour: 1127, pointsContre: 919 },
    { equipe: "Cholet", joues: 13, victoires: 11, defaites: 2, pointsPour: 1151, pointsContre: 891 },
    { equipe: "Roanne", joues: 13, victoires: 10, defaites: 3, pointsPour: 1160, pointsContre: 1035 },
    { equipe: "Paris Basketball", joues: 13, victoires: 10, defaites: 3, pointsPour: 1144, pointsContre: 1086 },
    { equipe: "Dijon", joues: 13, victoires: 9, defaites: 4, pointsPour: 1055, pointsContre: 888 },
    { equipe: "Bourg-en-Bresse", joues: 13, victoires: 8, defaites: 5, pointsPour: 1118, pointsContre: 1080 },
    { equipe: "LDLC ASVEL", joues: 13, victoires: 8, defaites: 5, pointsPour: 1063, pointsContre: 1006 },
    { equipe: "Chalon-sur-Saône", joues: 13, victoires: 7, defaites: 6, pointsPour: 1093, pointsContre: 1047 },
    { equipe: "Nanterre", joues: 13, victoires: 6, defaites: 7, pointsPour: 1052, pointsContre: 1088 },
    { equipe: "Pau-Lacq-Orthez", joues: 12, victoires: 5, defaites: 7, pointsPour: 943, pointsContre: 1018 },
    { equipe: "Gravelines-Dunkerque", joues: 12, victoires: 3, defaites: 9, pointsPour: 880, pointsContre: 918 },
    { equipe: "Nancy", joues: 13, victoires: 3, defaites: 10, pointsPour: 965, pointsContre: 1009 },
    { equipe: "Strasbourg", joues: 13, victoires: 3, defaites: 10, pointsPour: 931, pointsContre: 1043 },
    { equipe: "Limoges", joues: 13, victoires: 3, defaites: 10, pointsPour: 963, pointsContre: 1110 },
    { equipe: "Boulazac", joues: 11, victoires: 2, defaites: 9, pointsPour: 757, pointsContre: 985 },
    { equipe: "Saint-Quentin", joues: 13, victoires: 2, defaites: 11, pointsPour: 936, pointsContre: 1215 },
  ],

  /* ---------- EFFECTIF ESPOIRS ----------
     poste : "Meneur", "Arrière", "Ailier", "Ailier fort" ou "Pivot" (laisser "" si inconnu)
     moyennes par match : points, rebonds, passes ; mj = matchs joués
     null = pas encore de statistique cette saison                          */
  effectifEspoirs: [
    { nom: "Lorenz Sanz", poste: "Meneur", points: 12.8, rebonds: 4.2, passes: 5.5, mj: 13, pro: "lorenz-sanz", parcours: ["2025-2026 : JDA Dijon (Espoirs Élite)", "Depuis 2026 : ASVEL (Espoirs et équipe pro)"] },
    { nom: "Noha Sylves", poste: "Pivot", points: 12.5, rebonds: 10.1, passes: 1.5, mj: 12, parcours: ["Centre de formation de l’ASVEL", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Yohan Bassoumba", poste: "Ailier fort", points: 11.1, rebonds: 5.0, passes: 1.9, mj: 10, pro: "yohan-bassoumba", parcours: ["Caen Basket Calvados (Espoirs Élite 2)", "Depuis 2026 : ASVEL (Espoirs et équipe pro)"] },
    { nom: "Benjamin Ruol", poste: "Arrière", points: 10.8, rebonds: 5.6, passes: 2.4, mj: 10, parcours: ["Centre de formation de l’ASVEL", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Devon Agot Fortes Vieira", poste: "Meneur", points: 8.3, rebonds: 2.2, passes: 3.0, mj: 9, parcours: ["2024-2026 : Saint-Quentin (Espoirs Élite)", "Depuis 2026 : ASVEL (Espoirs)"], palmares: ["Équipe de France U17 (Coupe du monde U17 2026)"] },
    { nom: "Stanley Risal", poste: "Ailier fort", points: 8.0, rebonds: 2.0, passes: 0.8, mj: 11, parcours: ["Centre de formation de l’ASVEL", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Appolinaire Loussavouvou", poste: "Arrière", points: 6.6, rebonds: 3.6, passes: 1.6, mj: 11, parcours: ["Centre de formation de l’ASVEL", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Arthur Gruszka", poste: "Ailier", points: 5.9, rebonds: 4.1, passes: 0.9, mj: 13, parcours: ["Centre de formation de l’ASVEL", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"], palmares: ["Équipe de France U16 (EuroBasket U16 2025)"] },
    { nom: "Taïg Nonga Drieux", poste: "", points: 5.7, rebonds: 3.0, passes: 0.7, mj: 3, parcours: ["Pôle France / Centre fédéral (NM1 en 2025-2026)", "Décembre 2026 : centre de formation de l’ASVEL (Espoirs)"], palmares: ["Équipe de France U16 (EuroBasket U16 2026)"] },
    { nom: "Pape-Djibril Diouf", poste: "Meneur", points: 5.5, rebonds: 1.6, passes: 1.6, mj: 11, parcours: ["Aix-Maurienne (Espoirs Pro B)", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Quentin Doumaye", poste: "Meneur", points: 4.5, rebonds: 1.1, passes: 1.8, mj: 8, parcours: ["Oullins Sainte-Foy (jeunes)", "2025-2026 : Pôle France / Centre fédéral", "2026-2027 : ASVEL (Espoirs)"] },
    { nom: "Jah Caille-Allah-Rabaye", poste: "", points: 4.0, rebonds: 1.8, passes: 0.5, mj: 13, parcours: ["Lorgues et Le Cannet (jeunes)", "2025-2026 : Denain (Espoirs Élite 2)", "2026-2027 : ASVEL (Espoirs)"] },
    { nom: "Emmanuel Destom Alger", poste: "Ailier / Ailier fort", points: 3.9, rebonds: 0.9, passes: 0.5, mj: 8, parcours: ["Centre de formation du FC Barcelone", "Depuis 2026 : centre de formation de l’ASVEL (Espoirs)"], palmares: ["Vice-champion d’Europe U16 avec la France (2026)"] },
    { nom: "Luflore Loussavouvou", poste: "", points: 3.4, rebonds: 1.0, passes: 0.0, mj: 5, parcours: ["Formé à l’ASVEL (U15 Élite en 2023-2024)", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"], palmares: ["Présélectionné en équipe de France U16 (2026)"] },
    { nom: "Lucas Berard", poste: "", points: 1.0, rebonds: 0.5, passes: 0.5, mj: 2, parcours: ["Formé à l’ASVEL (U15 Élite en 2022-2023 et 2023-2024)", "Espoirs de l’ASVEL en 2025-2026 et 2026-2027"] },
    { nom: "Enilce Mabaka", poste: "", points: 0.0, rebonds: 0.0, passes: 0.0, mj: 1, parcours: ["Marne-la-Vallée Val Maubuée (jeunes)", "2025-2026 : Paris Basketball (U18 et Espoirs)", "2026-2027 : ASVEL (Espoirs)"] },
    { nom: "Camron Nonga Drieux", poste: "", points: null, rebonds: null, passes: null, mj: 0, parcours: ["Pôle France / Centre fédéral", "Décembre 2026 : centre de formation de l’ASVEL (Espoirs)"], palmares: ["Équipe de France U16 (EuroBasket U16 2026)"] },
  ],
  effectifEspoirsDate: "20 décembre 2026, après 13 journées",

  matchsU18: [
  ],

  /* ---------- ARTICLES ----------
     rubrique : "Match", "Mercato", "Club", "Espoirs", "Histoire"
     date : "AAAA-MM-JJ" (ou "AAAA-MM" si tu ne connais que le mois)        */
  articles: [
    { date: "2027-01-02", rubrique: "Agenda", titre: "Agenda : les 15 matchs de l'ASVEL en janvier et février 2027", resume: "EuroLeague, Betclic ÉLITE, Coupe de France et Espoirs : dates, horaires, salles et diffuseurs de tous les matchs de l'ASVEL en janvier et février.", fichier: "articles/agenda-asvel-janvier-fevrier-2027.html" },
    { date: "2026-12-31", rubrique: "Mercato", titre: "Officiel : Patrick Baldwin Jr rejoint l'ASVEL pour une pige de deux mois", resume: "Ancien premier tour de Draft NBA, l'ailier américain de 24 ans arrive de l'Étoile Rouge de Belgrade comme pigiste médical d'Yves Pons, pour deux mois. Il doit apporter le tir extérieur qui manque à Villeurbanne.", fichier: "articles/patrick-baldwin-jr-officiel-asvel.html", image: "img/covers/patrick-baldwin-jr-officiel-asvel.jpg" },
    { date: "2026-12-31", rubrique: "Bilan", titre: "Bilan 2026 : l'année folle de l'ASVEL, de Cholet à Patrick Baldwin Jr", resume: "Élimination en quarts face à Cholet, Tony Parker sur le banc, budget divisé par deux, mercato XXL, crise en EuroLeague et frères Buss : retour sur l'année 2026 de la LDLC ASVEL.", fichier: "articles/bilan-2026-asvel-annee-saison.html", image: "img/covers/bilan-2026-asvel-annee-saison.jpg" },
    { date: "2026-12-22", rubrique: "Match", titre: "L'ASVEL laisse filer le Barça (85-93), dixième revers de suite en EuroLeague", resume: "Devant une LDLC Arena pleine, les Villeurbannais ont mené de 16 points avant de s'écrouler en seconde période. Ils bouclent la phase aller à la dernière place (4-15).", fichier: "articles/asvel-barcelone-85-93-dixieme-defaite.html" },
    { date: "2026-12-20", rubrique: "Match", titre: "L'ASVEL fait tomber Nanterre (80-74), Fodzo Dada en patron", resume: "Après neuf revers de suite en EuroLeague, les Villeurbannais se relancent en Betclic ÉLITE face au dauphin du championnat. Marc-Owen Fodzo Dada signe 15 points et 21 d'évaluation.", fichier: "articles/asvel-nanterre-80-74-victoire-fodzo-dada-mvp.html" },
    { date: "2026-12-19", rubrique: "Espoirs", titre: "Espoirs : l'ASVEL cède face à Nanterre (70-78), Sanz et Sylves au niveau", resume: "Battus à l'Astroballe lors de la 13e journée, les Espoirs villeurbannais ont pu compter sur Lorenz Sanz (20 points) et un double-double de Noha Sylves.", fichier: "articles/espoirs-asvel-nanterre-70-78-sanz-sylves.html" },
    { date: "2026-12-16", rubrique: "Analyse", titre: "Budget, départs, blessures : comment l'ASVEL en est arrivée là", resume: "Un budget passé de 59 à 24 millions, quatre recrues parties, une infirmerie pleine : retour sur six mois qui ont plongé l'ASVEL en bas de l'EuroLeague.", fichier: "articles/comment-asvel-en-est-arrivee-la-budget-departs-blessures.html" },
    { date: "2026-12-16", rubrique: "Tribune", titre: "Crise à l'ASVEL : les supporters prennent la parole", resume: "Défense, recrutement, double casquette de Tony Parker, abonnés qui décrochent : après la défaite à Bologne, les supporters villeurbannais nous ont dit ce qu'ils ont sur le cœur.", fichier: "articles/crise-asvel-les-supporters-prennent-la-parole.html" },
    { date: "2026-12-14", rubrique: "Agenda", titre: "Bologne, Dubaï, Nanterre : le programme chargé de l'ASVEL cette semaine", resume: "Deux matchs d'EuroLeague, la réception de Nanterre en Betclic Élite et un rendez-vous des Espoirs : quatre rencontres en six jours pour réagir après la claque face à Paris.", fichier: "articles/programme-semaine-asvel-14-20-decembre.html" },
    { date: "2026-12-12", rubrique: "Espoirs", titre: "Espoirs : l'ASVEL craque en prolongation face à Paris (96-100)", resume: "Les Espoirs menaient de 20 points à la pause mais se sont inclinés après prolongation. Benjamin Ruol (21 pts, 14 reb) et Noha Sylves (17 pts, 15 reb) signent un double-double.", fichier: "articles/espoirs-asvel-paris-96-100-prolongation.html" },
    { date: "2026-12-13", rubrique: "Club", titre: "Vente de l'ASVEL : Tony Parker évoque une « excellente conversation » avec les frères Buss", resume: "Invité du podcast EurohooPOD, le président de l'ASVEL s'est montré positif au sujet des discussions avec Jesse et Joey Buss, alors que la vente du club approche.", fichier: "articles/tony-parker-excellente-conversation-freres-buss.html" },
    { date: "2026-12-13", rubrique: "Match", titre: "Privée de quatre cadres, l'ASVEL coule face à Paris (89-108)", resume: "Sans Mills, Crowder, Pons et Begarin, l'ASVEL a lourdement chuté à l'Astroballe contre le leader parisien. Edwin Jackson refuse pourtant de parler des absences.", fichier: "articles/asvel-paris-89-108-defaite-jackson-recadre.html" },
    { date: "2026-12-12", rubrique: "Club", titre: "Rachat de l'ASVEL : qui sont Jesse et Joey Buss, les héritiers des Lakers ?", resume: "Selon L'Équipe, le fonds des frères Buss est tout proche d'acquérir la majorité de l'ASVEL. Parcours, fortune, projet : ce qu'il faut savoir sur les possibles futurs propriétaires du club.", fichier: "articles/rachat-asvel-qui-sont-les-freres-buss.html" },
    { date: "2026-12-12", rubrique: "Espoirs", titre: "Game Day Espoirs : l'ASVEL reçoit Paris Basketball (12ᵉ journée)", resume: "Les Espoirs de la LDLC ASVEL reçoivent Paris Basketball à l'Astroballe à 17h00 pour la 12ᵉ journée d'Espoirs Élite.", fichier: "articles/game-day-espoirs-asvel-paris-12e-journee.html" },
    { date: "2026-12-05", rubrique: "Espoirs", titre: "Les Espoirs de l'ASVEL écrasent Strasbourg (68-107)", resume: "Large victoire des Espoirs à Strasbourg pour la 11ᵉ journée d'Espoirs Élite. L'ASVEL remonte à 8 victoires pour 3 défaites.", fichier: "articles/espoirs-asvel-ecrasent-strasbourg-68-107.html" },
    { date: "2026-11-28", rubrique: "Espoirs", titre: "Coup d'arrêt pour les Espoirs : Bourg puis Chalon", resume: "Après sept victoires de suite, les Espoirs de l'ASVEL ont perdu contre Bourg-en-Bresse (96-99) puis à Chalon-sur-Saône (85-65).", fichier: "articles/espoirs-asvel-deux-defaites-bourg-chalon.html" },
    { date: "2026-11-14", rubrique: "Espoirs", titre: "Les Espoirs font tomber Le Mans, jusque-là invaincu (67-72)", resume: "Victoire de prestige à Le Mans pour la 8ᵉ journée : l'ASVEL inflige sa première défaite de la saison au leader et monte à 7-1.", fichier: "articles/espoirs-asvel-font-tomber-le-mans-67-72.html" },
    { date: "2026-11-24", rubrique: "Match", titre: "ASVEL vs Milan : la remontée inachevée (95-91)", resume: "L'ASVEL chuté 95-91 face à Olimpia Milano après avoir remonté 26 points de retard. Cinquième défaite consécutive.", fichier: "articles/asvel-milan-remontee-inachevee.html" },
    { date: "2026-11-23", rubrique: "Mercato", titre: "Myles Cale quitte l'ASVEL", resume: "L'ailier américain Myles Cale quitte l'ASVEL d'un commun accord après seulement six matchs. Juhann Begarin devrait être prolongé.", fichier: "articles/myles-cale-quitte-asvel.html" },
    { date: "2026-11-20", rubrique: "Match", titre: "Semaine turque catastrophique : 222 points encaissés", resume: "En déplacement à Istanbul, l'ASVEL subit deux lourdes défaites en EuroLeague : 115-81 à Fenerbahçe puis 107-81 à Anadolu Efes.", fichier: "articles/semaine-turque-222-points.html" },
    { date: "2026-11-15", rubrique: "Match", titre: "L'ASVEL chute au Mans (109-93)", resume: "L'ASVEL perd contre Le Mans 109-93 en Betclic ÉLITE. Deuxième défaite en championnat, chute à la 5e place.", fichier: "articles/asvel-mans-chute-109-93.html" },
    { date: "2026-10-07", rubrique: "Mercato", titre: "Juhann Begarin rejoint LDLC ASVEL comme pigiste médical", resume: "LDLC ASVEL accueille un nouveau renfort : Juhann Begarin rejoint Villeurbanne pour une durée initiale d’un mois afin de pallier l’absence de Mathis Dossou-Yovo.", fichier: "articles/juhann-begarin-asvel-pigiste-medical.html" },
    { date: "2026-10-01", rubrique: "Club", titre: "Tony Parker clarifie la situation de l’ASVEL dans le dossier Joffrey Lauvergne", resume: "Par la voix de Tony Parker, l’ASVEL affirme ne faire l’objet, pour le moment, d’aucune sanction l’empêchant de recruter. Des échanges sont toujours en cours avec l’EuroLeague.", fichier: "articles/tony-parker-clarifie-situation-asvel-lauvergne.html" },
    { date: "2026-10-01", rubrique: "Club", titre: "Recrutement interdit pour l’ASVEL : une dette envers Joffrey Lauvergne en cause ?", resume: "Selon Eurohoops, l’ASVEL serait interdite d’enregistrer de nouveaux joueurs en raison d’une dette de 300 000 euros envers son ancien pivot Joffrey Lauvergne.", fichier: "articles/recrutement-interdit-asvel-dette-lauvergne.html" },
    { date: "2026-09-21", rubrique: "Club", titre: "Les frères Buss auraient une exclusivité pour négocier un possible rachat de LDLC ASVEL", resume: "Selon Eurohoops, Joey et Jesse Buss bénéficieraient d’une période de négociation exclusive jusqu’aux premiers jours de novembre autour d’une possible acquisition de LDLC ASVEL. Aucune vente définitive n’a été annoncée.", fichier: "articles/freres-buss-exclusivite-negociation-asvel.html" },
    { date: "2026-09-18", rubrique: "Club", titre: "Nadir Hifi, Sylvain Francisco : Tony Parker dévoile les coulisses de deux dossiers manqués par l’ASVEL", resume: "Tony Parker revient sur les coulisses de deux pistes manquées : Nadir Hifi, freiné par un désaccord sportif avec TJ Parker, et Sylvain Francisco, stoppé par un changement de calendrier.", fichier: "articles/tony-parker-hifi-francisco-dossiers-manques.html" },
    { date: "2026-08-31", rubrique: "Histoire", titre: "ASVEL : de 1948 à aujourd’hui, l’histoire d’un géant du basket français", resume: "Née en 1948 de la fusion de deux clubs, l’ASVEL est devenue une institution du basket français forte de 21 titres de champion de France. Retour sur près de huit décennies d’histoire.", fichier: "articles/histoire-asvel-1948-aujourdhui.html" },
    { date: "2026-08-29", rubrique: "Club", titre: "Vincent Collet a hésité à rester à l’ASVEL cet été", resume: "De retour sur le banc pour un match amical face à Saint-Chamond en l’absence de Tony Parker, Vincent Collet a confié avoir envisagé de quitter le projet villeurbannais après un été compliqué.", fichier: "articles/vincent-collet-hesitation-asvel.html" },
    { date: "2026-08-22", rubrique: "Mercato", titre: "Officiel : TyTy Washington s’engage avec l’ASVEL", resume: "Le club a officiellement confirmé la signature de TyTy Washington. L’ancien premier tour de Draft NBA découvrira l’EuroLeague sous le maillot villeurbannais.", fichier: "articles/tyty-washington-officiel-asvel.html" },
    { date: "2026-08-22", rubrique: "Mercato", titre: "Officiel : Tremont Waters portera le numéro 51 à l’ASVEL", resume: "Le club a officiellement confirmé la signature de Tremont Waters. Le meneur portoricain, passé par la NBA et les Metropolitans 92, portera le numéro 51 à Villeurbanne.", fichier: "articles/tremont-waters-officiel-asvel.html" },
    { date: "2026-08-22", rubrique: "Mercato", titre: "Officiel : Mathis Dossou-Yovo portera le numéro 12 à l’ASVEL", resume: "Le club a officiellement confirmé la signature de Mathis Dossou-Yovo. L’intérieur français, auteur d’une grosse saison à Nanterre, portera le numéro 12 à Villeurbanne.", fichier: "articles/mathis-dossou-yovo-officiel-asvel.html" },
    { date: "2026-08-22", rubrique: "Club", titre: "L’effectif villeurbannais est au complet pour 2026-2027", resume: "Retour sur un mercato estival mouvementé : l’ASVEL boucle son recrutement avec un groupe de 15 joueurs pour la saison 2026-2027.", fichier: "articles/effectif-complet-recap-asvel.html" },
    { date: "2026-08-22", rubrique: "Club", titre: "Tony Parker a sacrifié une grande partie de son salaire pour l’ASVEL", resume: "Pour permettre à l’ASVEL de recruter malgré les difficultés budgétaires du club, Tony Parker aurait accepté une baisse spectaculaire de sa rémunération.", fichier: "articles/tony-parker-salaire-sacrifice-asvel.html" },
    { date: "2026-08-22", rubrique: "Mercato", titre: "Officiel : Hugo Besson portera le numéro 25 à l’ASVEL", resume: "Le club a officiellement confirmé la signature d’Hugo Besson. L’arrière-meneur français, passé par la Draft NBA et les Metropolitans 92, portera le numéro 25 à Villeurbanne.", fichier: "articles/hugo-besson-officiel-asvel.html" },
    { date: "2026-08-21", rubrique: "Mercato", titre: "L’ASVEL sur le point d’accueillir quatre nouvelles recrues avant la reprise", resume: "Hugo Besson, Mathis Dossou-Yovo, Tremont Waters et TyTy Washington rejoignent officiellement l’ASVEL, qui aligne désormais 15 joueurs pour la reprise collective de lundi.", fichier: "articles/asvel-quatre-recrues-reprise-collective.html" },
    { date: "2026-08-21", rubrique: "Mercato", titre: "Edwin Jackson et David Lighty prolongent l’aventure à l’ASVEL", resume: "Edwin Jackson a prolongé début août, et David Lighty vient d’annoncer qu’il reste au club. Deux figures expérimentées qui continuent l’aventure villeurbannaise, même si le rôle exact de Lighty reste flou.", fichier: "articles/jackson-lighty-prolongation-asvel.html" },
    { date: "2026-08-21", rubrique: "Mercato", titre: "Mathis Dossou-Yovo : la piste ASVEL reprend de la consistance", resume: "Selon BeBasket, l’ASVEL et Mathis Dossou-Yovo ont repris langue alors que son accord avec Monaco reste fragilisé par l’incertitude entourant le club de la Principauté.", fichier: "articles/mathis-dossou-yovo-asvel.html" },
    { date: "2026-08-19", rubrique: "Mercato", titre: "Hugo Besson, une nouvelle pièce pour le projet villeurbannais", resume: "Selon BeBasket, Hugo Besson est en passe de rejoindre l’ASVEL. L’arrière français de 25 ans, auteur d’une saison convaincante en Turquie, découvrirait l’EuroLeague pour la première fois.", fichier: "articles/hugo-besson-nouvelle-piece-asvel.html" },
    { date: "2026-08-19", rubrique: "Mercato", titre: "Myles Cale rejoint l’ASVEL après son passage à Barcelone", resume: "L’ASVEL a annoncé la signature de Myles Cale, ailier américain de 27 ans passé notamment par le FC Barcelone, Trento et Limburg United.", fichier: "articles/myles-cale-asvel.html" },
    { date: "2026-08-19", rubrique: "Mercato", titre: "ASVEL – Mercato : Tremont Waters dans le viseur de Villeurbanne", resume: "Tremont Waters est cité parmi les pistes de l’ASVEL pour renforcer le poste de meneur. Le Portoricain de 28 ans, passé par la NBA et les Metropolitans 92, possède déjà une expérience du championnat français.", fichier: "articles/tremont-waters-asvel.html" },
    { date: "2026-08-19", rubrique: "Mercato", titre: "Jae Crowder s’engage avec l’ASVEL, une expérience NBA rare pour Villeurbanne", resume: "L’ASVEL a officialisé la signature de Jae Crowder pour la saison 2026-2027. L’ailier américain de 36 ans apporte 14 saisons de NBA et deux finales disputées.", fichier: "articles/jae-crowder-asvel.html" },
    { date: "2026-08-19", rubrique: "Mercato", titre: "Le nom d’Hugo Besson évoqué du côté de l’ASVEL", resume: "L’arrière français de 25 ans, drafté par les Indiana Pacers en 2022, a été cité par le journaliste Gabriel Pantel-Jouve parmi les noms évoqués autour du club villeurbannais.", fichier: "articles/hugo-besson-asvel.html" },
    { date: "2026-08-18", rubrique: "Mercato", titre: "Plusieurs JFL dans le viseur de l’ASVEL", resume: "Après la signature actée de Marc-Owen Fodzo Dada, l’ASVEL étudie d’autres pistes pour compléter sa base JFL, dont Axel Toupane, Sekou Doumbouya et Daniel Batcho.", fichier: "articles/asvel-mercato-jfl.html" },
    { date: "2026-08-18", rubrique: "Mercato", titre: "Officiel : Marc-Owen Fodzo Dada s’engage avec l’ASVEL", resume: "L’ASVEL a officialisé l’arrivée du jeune meneur Marc-Owen Fodzo Dada, en provenance du SLUC Nancy. Le Français de 19 ans portera le numéro 1 à Villeurbanne.", fichier: "articles/fodzo-dada-officiel-asvel.html" },
    { date: "2026-08-18", rubrique: "Mercato", titre: "TyTy Washington vers l’ASVEL ? Le meneur américain en discussions avancées", resume: "TyTy Washington Jr., ancien premier tour de Draft NBA, est en discussions avancées avec l’ASVEL. Parcours, statistiques et profil du meneur américain.", fichier: "articles/tyty-washington-asvel.html" },
    { date: "2026-08-15", rubrique: "Mercato", titre: "L’ASVEL cible Petr Cornelie pour renforcer son secteur intérieur", resume: "L’ASVEL aurait manifesté un intérêt pour Petr Cornelie. À 31 ans, l’intérieur français possède un CV solide, avec des passages en NBA, au Real Madrid et à Monaco, et un titre en EuroLeague en 2023.", fichier: "articles/petr-cornelie-asvel.html" },
    { date: "2026-08-15", rubrique: "Mercato", titre: "Les frères Buss à Lyon : Tony Parker avance sur l’avenir de l’ASVEL", resume: "Selon Le Progrès, Tony Parker a reçu mercredi à Lyon plusieurs investisseurs potentiels, parmi lesquels Joey et Jesse Buss, deux fils de Jerry Buss, l’ancien propriétaire des Los Angeles Lakers.", fichier: "articles/freres-buss-asvel.html" },
    { date: "2026-08-15", rubrique: "Mercato", titre: "L’ASVEL avance sur Marc-Owen Fodzo Dada, un jeune JFL à fort potentiel", resume: "Selon BeBasket, l’ASVEL est en discussions avancées avec le SLUC Nancy pour recruter Marc-Owen Fodzo Dada, meneur-arrière de 19 ans formé localement.", fichier: "articles/fodzo-dada-asvel.html" },
    { date: "2026-08-14", rubrique: "Club", titre: "Joffrey Lauvergne livre un constat sévère sur le projet de l’ASVEL", resume: "Joffrey Lauvergne revient sur ses trois saisons à l’ASVEL et évoque le manque de stabilité du projet villeurbannais.", fichier: "articles/joffrey-lauvergne-asvel.html" },
    { date: "2026-08-14", rubrique: "Club", titre: "ASVEL : « Une honte, un fiasco, un manque de respect total »… la colère monte chez les supporters", resume: "Manque de communication, instabilité permanente, départs à répétition, promesses non tenues : chez les supporters de l'ASVEL, la frustration semble avoir laissé place à une véritable rupture de confiance.", fichier: "articles/supporters-colere-asvel.html" },
    { date: "2026-08-13", rubrique: "Mercato", titre: "Mbaye Ndiaye quitte LDLC ASVEL après trois saisons", resume: "Mbaye Ndiaye rejoint l’Olympiacos pour deux saisons. LDLC ASVEL récupère une indemnité de 400 000 euros.", fichier: "articles/mbaye-ndiaye-quitte-asvel.html" },
    { date: "2026-08-13", rubrique: "Club", titre: "Le projet villeurbannais est-il en train de tourner au fiasco ?", resume: "Budget ramené de 59 à 24 millions d’euros, recrues déjà reparties : le projet construit par Tony Parker traverse une crise majeure.", fichier: "articles/projet-villeurbannais-fiasco.html" },
    { date: "2026-08", rubrique: "Mercato", titre: "Nate Sestina s’engage pour une saison à Villeurbanne", resume: "L’ailier-fort américain, passé par Fenerbahçe, Valence et Milan, vient renforcer la raquette et apporter son adresse extérieure.", fichier: "articles/nate-sestina-asvel.html" },
    { date: "2026-07-07", rubrique: "Mercato", titre: "Joel Bolomboy rejoint l’ASVEL pour deux saisons", resume: "Le pivot expérimenté, champion d’EuroLeague avec le CSKA Moscou, est lié au club villeurbannais jusqu’en 2028.", fichier: "articles/joel-bolomboy-asvel.html" },
  ],

  /* STATS DES JOUEURS (fiches joueurs) : TOTAUX de la saison par compétition.
     mj = matchs joués, min = minutes, pts = points, reb = rebonds, pd = passes, eval = évaluation.
     Les moyennes par match sont calculées automatiquement. */
  statsJoueursDate: "31 décembre 2026 (après ASVEL – Olympiacos, dernier match de 2026)",
  statsJoueurs: {
    "Patty Mills": {"Betclic ÉLITE": {"mj": 10, "min": 235, "pts": 153, "reb": 24, "pd": 24, "eval": 150}, "EuroLeague": {"mj": 14, "min": 306, "pts": 202, "reb": 12, "pd": 34, "eval": 167}},
    "Tremont Waters": {"Betclic ÉLITE": {"mj": 12, "min": 257, "pts": 159, "reb": 12, "pd": 59, "eval": 164}, "EuroLeague": {"mj": 19, "min": 354, "pts": 167, "reb": 17, "pd": 73, "eval": 142}, "Coupe de France": {"mj": 1, "min": 21, "pts": 15, "reb": 2, "pd": 4, "eval": 15}},
    "Jae Crowder": {"Betclic ÉLITE": {"mj": 11, "min": 280, "pts": 144, "reb": 56, "pd": 37, "eval": 151}, "EuroLeague": {"mj": 14, "min": 320, "pts": 154, "reb": 51, "pd": 48, "eval": 149}, "Coupe de France": {"mj": 1, "min": 19, "pts": 11, "reb": 4, "pd": 1, "eval": 6}},
    "Both Gach": {"Betclic ÉLITE": {"mj": 13, "min": 321, "pts": 135, "reb": 53, "pd": 18, "eval": 149}, "EuroLeague": {"mj": 20, "min": 443, "pts": 201, "reb": 53, "pd": 37, "eval": 214}, "Coupe de France": {"mj": 1, "min": 27, "pts": 14, "reb": 3, "pd": 2, "eval": 12}},
    "Hugo Besson": {"Betclic ÉLITE": {"mj": 14, "min": 287, "pts": 125, "reb": 32, "pd": 28, "eval": 97}, "EuroLeague": {"mj": 19, "min": 355, "pts": 192, "reb": 56, "pd": 39, "eval": 188}, "Coupe de France": {"mj": 1, "min": 14, "pts": 8, "reb": 1, "pd": 0, "eval": 5}},
    "Marc-Owen Fodzo Dada": {"Betclic ÉLITE": {"mj": 14, "min": 231, "pts": 124, "reb": 29, "pd": 33, "eval": 114}, "EuroLeague": {"mj": 19, "min": 274, "pts": 115, "reb": 25, "pd": 36, "eval": 98}, "Coupe de France": {"mj": 1, "min": 21, "pts": 11, "reb": 3, "pd": 4, "eval": 17}},
    "TyTy Washington Jr.": {"Betclic ÉLITE": {"mj": 7, "min": 179, "pts": 55, "reb": 18, "pd": 34, "eval": 76}, "EuroLeague": {"mj": 16, "min": 350, "pts": 159, "reb": 47, "pd": 52, "eval": 184}, "Coupe de France": {"mj": 1, "min": 24, "pts": 11, "reb": 2, "pd": 2, "eval": 7}},
    "Mathis Dossou-Yovo": {"Betclic ÉLITE": {"mj": 3, "min": 63, "pts": 22, "reb": 18, "pd": 3, "eval": 29}, "EuroLeague": {"mj": 6, "min": 92, "pts": 47, "reb": 20, "pd": 5, "eval": 47}},
    "Joel Bolomboy": {"Betclic ÉLITE": {"mj": 12, "min": 297, "pts": 85, "reb": 85, "pd": 21, "eval": 162}, "EuroLeague": {"mj": 18, "min": 363, "pts": 124, "reb": 75, "pd": 13, "eval": 181}, "Coupe de France": {"mj": 1, "min": 25, "pts": 6, "reb": 8, "pd": 3, "eval": 15}},
    "Nate Sestina": {"Betclic ÉLITE": {"mj": 13, "min": 212, "pts": 85, "reb": 32, "pd": 9, "eval": 76}, "EuroLeague": {"mj": 20, "min": 332, "pts": 134, "reb": 51, "pd": 25, "eval": 156}, "Coupe de France": {"mj": 1, "min": 20, "pts": 11, "reb": 3, "pd": 3, "eval": 13}},
    "Yves Pons": {"Betclic ÉLITE": {"mj": 8, "min": 98, "pts": 42, "reb": 16, "pd": 3, "eval": 49}, "EuroLeague": {"mj": 10, "min": 133, "pts": 41, "reb": 22, "pd": 2, "eval": 56}, "Coupe de France": {"mj": 1, "min": 4, "pts": 3, "reb": 1, "pd": 1, "eval": 3}},
    "Juhann Begarin": {"Betclic ÉLITE": {"mj": 2, "min": 41, "pts": 10, "reb": 9, "pd": 4, "eval": 19}},
    "Yohan Bassoumba": {"Betclic ÉLITE": {"mj": 5, "min": 39, "pts": 17, "reb": 6, "pd": 0, "eval": 13}, "EuroLeague": {"mj": 8, "min": 53, "pts": 12, "reb": 7, "pd": 3, "eval": 9}},
    "Edwin Jackson": {"Betclic ÉLITE": {"mj": 12, "min": 140, "pts": 38, "reb": 18, "pd": 13, "eval": 39}, "EuroLeague": {"mj": 7, "min": 102, "pts": 41, "reb": 8, "pd": 12, "eval": 28}, "Coupe de France": {"mj": 1, "min": 13, "pts": 2, "reb": 0, "pd": 2, "eval": 5}},
    "Bodian Massa": {"Betclic ÉLITE": {"mj": 13, "min": 140, "pts": 30, "reb": 42, "pd": 3, "eval": 52}, "EuroLeague": {"mj": 19, "min": 272, "pts": 60, "reb": 50, "pd": 14, "eval": 95}, "Coupe de France": {"mj": 1, "min": 12, "pts": 3, "reb": 7, "pd": 0, "eval": 10}},
    "David Lighty": {"Betclic ÉLITE": {"mj": 4, "min": 26, "pts": 6, "reb": 2, "pd": 2, "eval": 7}, "EuroLeague": {"mj": 16, "min": 179, "pts": 53, "reb": 19, "pd": 10, "eval": 62}},
    "Lorenz Sanz": {"Betclic ÉLITE": {"mj": 3, "min": 10, "pts": 4, "reb": 2, "pd": 1, "eval": 3}, "EuroLeague": {"mj": 2, "min": 4, "pts": 0, "reb": 1, "pd": 0, "eval": -1}}
  },

};
