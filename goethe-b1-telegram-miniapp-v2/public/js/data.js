window.EXAM_DATA = {
  einheiten: [
    {
      id: 1,
      title: "Einheit 1",
      topic: "Computersucht, Kulturen & Berufswahl",
      lesen: {
        teil1: {
          title: "Teil 1: Blog — Computersucht in der Familie (gingerblog.de)",
          instruction: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen Richtig oder Falsch?",
          sentences: [
            { id: "s1", text: "Wie sich Computersüchtige verhalten, wussten wir früher nicht. Bis wir einen in der Familie hatten: unseren Sohn. Irgendwann saß er nämlich nur noch vor dem Computer." },
            { id: "s2", text: "Früher hatte er viele Freunde, aber plötzlich beschränkten sich seine Kontakte nur noch auf ein Minimum." },
            { id: "s3", text: "In die Schule ging er nur noch mit großem inneren Widerstand und seinen Abschluss schaffte er gerade so.", q: 1 },
            { id: "s4", text: "Nach dem Schulabschluss war er weder bereit, eine Ausbildung anzufangen noch einen Job zu suchen. Er fühlte sich total lustlos." },
            { id: "s5", text: "Immerhin nahm er nach einiger Zeit tatsächlich einen Job an, aber nur, weil wir darauf bestanden.", q: 2 },
            { id: "s6", text: "Das Leben ohne Computer war für ihn viel härter, als er gedacht hatte. Wenn er nach Haus kam, war er so müde, dass er sofort einschlief. Er hielt das nicht lange aus und hörte wieder auf zu arbeiten.", q: 3 },
            { id: "s7", text: "An diesem Punkt verstand er, dass er ein Problem hatte und Hilfe brauchte. Er ging zur Beratungsstelle für Jugendliche. Dort bekam er die nötige Beratung und Hilfe, seine Computersucht unter Kontrolle zu bringen." },
            { id: "s8", text: "Er schaffte es allmählich, wieder zu einem normalen und gesunden Maß an PC-Konsum zurückzukehren, indem er neue Aktivitäten ausprobierte. Er las und unternahm viel und lernte Geige spielen, was ihm besonderen Spaß machte." },
            { id: "s9", text: "Nach einiger Zeit trat er auch einem Verein für Umweltschutz bei und fing an Fußball zu spielen. Dort lernte er viele nette Leute kennen, zu denen er den Kontakt nicht verlieren wollte.", q: 4 },
            { id: "s10", text: "Das ist jetzt schon ein paar Jahre her und heute können wir mit Sicherheit sagen, dass unser Sohn von seiner Computersucht befreit ist.", q: 5 },
            { id: "s11", text: "Er hat jetzt einen Job, der seinen Interessen und seiner Persönlichkeit entspricht, er hat ein Auto, eine hübsche Freundin und wohnt in seiner eigenen Wohnung. Aber dieses Glück hat er nicht umsonst bekommen: Den richtigen und sinnvollen Gebrauch des Computers musste er auf die harte Tour lernen.", q: 6 }
          ],
          questions: [
            { num: 1, text: "Der Sohn hat die Schule nicht beendet.", answer: "Falsch", exp: "Matnda: 'seinen Abschluss schaffte er gerade so' — maktabni bitirgan." },
            { num: 2, text: "Die Eltern wollten, dass der Sohn eine Arbeitsstelle findet.", answer: "Richtig", exp: "Matnda: 'weil wir darauf bestanden' — ota-onasi ish topishini xohlagan." },
            { num: 3, text: "Die Arbeit war zu anstrengend für den Sohn.", answer: "Richtig", exp: "Matnda: 'war er so müde, dass er sofort einschlief. Er hielt das nicht lange aus'." },
            { num: 4, text: "In der Beratungsstelle hat der Sohn viele nette Leute kennen gelernt.", answer: "Falsch", exp: "Yaxshi tanishlarni atrof-muhit klubi va futbolda orttirgan." },
            { num: 5, text: "Computer stellen für den Sohn keine Gefahr mehr dar.", answer: "Richtig", exp: "Matnda: 'von seiner Computersucht befreit ist'." },
            { num: 6, text: "Der Sohn hat viel Geld ausgegeben, um sich von seiner Sucht zu befreien.", answer: "Falsch", exp: "'nicht umsonst bekommen' — osonlikcha bo'lmadi ma'nosida." }
          ]
        },
        teil2: {
          title: "Teil 2: Presse — Das Festival der Kulturen & 95 Prozent deutsch",
          instruction: "Lesen Sie die Texte aus der Presse und die Aufgaben 7 bis 12 dazu. Wählen Sie a, b oder c.",
          sentences: [
            { id: "t2_1", text: "Text A: Das Programm des Festivals umfasst neben einem musikalischen Schwerpunkt mit einer Vielzahl von Konzerten auch Tanz- und Theateraufführungen." },
            { id: "t2_2", text: "Alle Vereine sind herzlich zur Mitarbeit eingeladen. Beteiligen Sie sich selbst am Programm in der Innenstadt, schlagen Sie professionelle Künstler vor und fragen Sie auch im Mitglieder- und Freundeskreis nach geeigneten Beiträgen.", q: 7 },
            { id: "t2_3", text: "Im Rahmen des Festivals der Kulturen besteht für Sie nun die Möglichkeit, bis zu drei Personen aus Musik, Tanz, Schauspiel und Literatur zu benennen, die auf den Bühnen in der Innenstadt präsentiert werden könnten.", q: 8 },
            { id: "t2_4", text: "Insbesondere sind hier auch Künstler oder Initiativen gefragt, die zu aktuellen Phänomenen unserer Gesellschaft arbeiten bzw. diese in ihrem künstlerischen Schaffen vorstellen und/oder interessiert sind, kulturelle und religiöse Vielfalt künstlerisch und ästhetisch darzustellen.", q: 9 },
            { id: "t2_5", text: "Text B: Der Sohn eines Bandarbeiters und einer Analphabetin steigt in der Musikbranche auf. Dalan G. kommt aus der Türkei und ist heute 38 Jahre alt. Er arbeitet als selbständiger Sounddesigner.", q: 10 },
            { id: "t2_6", text: "Er ist jemand, der sich völlig an deutsche Verhältnisse angepasst hat. Doch schon der Begriff 'Integration' regt ihn auf. 'Weil er viel zu unklar ist.'", q: 11 },
            { id: "t2_7", text: "Dalan sagt, er nehme sich das Beste aus beiden Kulturen. 'Aber ich bin zu 95 Prozent deutsch.'", q: 12 }
          ],
          questions: [
            { num: 7, text: "Das Programm des Festivals der Kulturen ...", options: ["a) soll unter anderem aus Beiträgen professioneller Künstler bestehen.", "b) können sowohl Privatleute als auch Vereine mitgestalten.", "c) enthält vor allem Beiträge, die den Frieden thematisieren."], answer: "a", exp: "'schlagen Sie professionelle Künstler vor'." },
            { num: 8, text: "Wer sich an der Gestaltung des Programms beteiligen will, ...", options: ["a) soll mindestens drei Künstler aus verschiedenen Bereichen vorschlagen.", "b) kann höchstens drei Personen aus der Kunstszene vorschlagen.", "c) muss selber Künstler sein."], answer: "b", exp: "'bis zu drei Personen' = eng ko'pi bilan uch kishi." },
            { num: 9, text: "Die kulturellen Beiträge der Künstler ...", options: ["a) dürfen auf keinen Fall religiöse Themen ansprechen.", "b) können auch mit gesellschaftlichen Themen zu tun haben.", "c) sollen die Bürger für soziale Probleme sensibilisieren."], answer: "b", exp: "'zu aktuellen Phänomenen unserer Gesellschaft arbeiten'." },
            { num: 10, text: "In diesem Text geht es ...", options: ["a) um einen Deutschen, der im Ausland aufgewachsen ist.", "b) um den Sohn eines Gastarbeiters in Deutschland.", "c) um die Geschichte eines Bandarbeiters."], answer: "b", exp: "Dalan Germaniyadagi ishchining o'g'li." },
            { num: 11, text: "Der Sounddesigner regt sich auf, ...", options: ["a) wenn man von Integration spricht.", "b) wenn sich die Leute nicht integrieren wollen.", "c) dass Einheimische keine Ausländer akzeptieren."], answer: "a", exp: "'Doch schon der Begriff Integration regt ihn auf'." },
            { num: 12, text: "Dalan fühlt sich ...", options: ["a) von seinen Eltern nicht verstanden.", "b) viel mehr wie ein Deutscher als wie ein Türke.", "c) nicht wohl in Deutschland."], answer: "b", exp: "'Aber ich bin zu 95 Prozent deutsch'." }
          ]
        },
        teil3: {
          title: "Teil 3: Situationen & Anzeigen (Einheit 1)",
          instruction: "Lesen Sie die Situationen 13 bis 19 und die Anzeigen a bis j.",
          sentences: [
            { id: "a", text: "Anzeige [a] Arbeiten auf dem Bauernhof: Alter Bauernhof, sanieren, wer geschickt ist kann sich melden.", q: 19 },
            { id: "c", text: "Anzeige [c] Suche Köchin: Einmal die Woche kochen und 2-3 Stunden beim Haushalt helfen.", q: 15 },
            { id: "e", text: "Anzeige [e] Hostessen gesucht: Französisch sprechende Hostessen für Messe in Düsseldorf.", q: 13 },
            { id: "g", text: "Anzeige [g] Lust aufs Reisen? Saisonale Reiseleiterin in Salalah, Oman, Dauer 6 Monate.", q: 17 },
            { id: "h", text: "Anzeige [h] Büroarbeit und anderes: Oktober-Dezember im Büro mithelfen.", q: 18 },
            { id: "i", text: "Anzeige [i] Suche Hilfskraft für Garten: Schüler/-in alle 2-3 Wochen ca. 1-3 Std. Rasen mähen.", q: 16 }
          ],
          questions: [
            { num: 13, text: "Natalie Balmain aus Marseille studiert in Köln und möchte in den Semesterferien Geld verdienen.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "e", exp: "Fransuz tilini biladigan hostessa e'loni (e) mos." },
            { num: 14, text: "Jessica sucht einen Job, bei dem sie ihre Englischkenntnisse verbessern kann.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "0", exp: "Mos e'lon yo'q (0)." },
            { num: 15, text: "Petra Schöning sucht eine Tätigkeit als Haushaltshilfe für 2-3 Tage die Woche.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "c", exp: "Uy ishlarida yordam berish (c) mos." },
            { num: 16, text: "Franz möchte sein Taschengeld ein bisschen aufbessern und ein paar Stunden im Monat arbeiten.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "i", exp: "Bog'da ishlash (i) mos." },
            { num: 17, text: "Angelika Fischer ist abenteuerlustig und möchte für eine Zeit in einem fremden Land arbeiten.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "g", exp: "Oman'da sayohat rahbari (g) mos." },
            { num: 18, text: "Julia Leupin tritt ihre neue Stelle zu Beginn des neuen Jahres an und möchte die Zeit bis dahin überbrücken.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "h", exp: "Oktabr-dekabr ofis ishi (h) mos." },
            { num: 19, text: "Der Rentner Hugo Walther sucht nach einer Beschäftigung, bei der seine handwerklichen Fähigkeiten gefragt sind.", options: ["a", "c", "e", "g", "h", "i", "0"], answer: "a", exp: "Fermani ta'mirlash (a) mos." }
          ]
        },
        teil4: {
          title: "Teil 4: Leserbriefe — Schuluniformen (Einheit 1)",
          instruction: "Lesen Sie die Texte 20 bis 26. Ist die Person für Schuluniformen?",
          sentences: [
            { id: "lb20", text: "20 Gina, 20: Schuluniformen finde ich gut! Weniger Stress am Kleiderschrank, weniger Sozial-Mobbing.", q: 20 },
            { id: "lb21", text: "21 Franziska, 16: Also, ich bin gegen eine Schuluniform, weil man da nicht seinen eigenen Stil zeigen kann.", q: 21 },
            { id: "lb22", text: "22 Peter, 17: Also, ich finde, das bringt rein gar nichts! Alles wird langweilig und monoton.", q: 22 },
            { id: "lb23", text: "23 Astrid, 16: Der Hauptgrund für eine Schuluniform ist die Stärkung des Gemeinschaftsgefühls.", q: 23 },
            { id: "lb24", text: "24 Karl, 16: Das geht einfach nicht... wiegt die Nachteile für mich nicht auf.", q: 24 },
            { id: "lb25", text: "25 Max, 45: Schule ist Pflicht und dann noch gezwungen werden UNIFORM zu tragen?", q: 25 },
            { id: "lb26", text: "26 Philipp, 16: Ich finde Schuluniformen richtig gut!", q: 26 }
          ],
          questions: [
            { num: 20, text: "Gina (20, Köln)", answer: "JA", exp: "Yoqlaydi." },
            { num: 21, text: "Franziska (16, Hamburg)", answer: "NEIN", exp: "Qarshi." },
            { num: 22, text: "Peter (17, Giffhorn)", answer: "NEIN", exp: "Qarshi." },
            { num: 23, text: "Astrid (16, Berlin)", answer: "JA", exp: "Yoqlaydi." },
            { num: 24, text: "Karl (16, Salzburg)", answer: "NEIN", exp: "Qarshi." },
            { num: 25, text: "Max (45, Garmisch)", answer: "NEIN", exp: "Qarshi." },
            { num: 26, text: "Philipp (16, Bonn)", answer: "JA", exp: "Yoqlaydi." }
          ]
        },
        teil5: {
          title: "Teil 5: Austauschjahr in den USA oder Kanada (Einheit 1)",
          instruction: "Wählen Sie a, b oder c.",
          sentences: [
            { id: "t5_1", text: "Visum: Die Beantragung des Visums ist ein wichtiges Element bei der Vorbereitung auf deinen Auslandsaufenthalt in den USA oder Kanada.", q: 28 },
            { id: "t5_2", text: "Flüge: Wir können dir ein gutes Preis-Leistungsverhältnis bieten und ermöglichen Gruppenflüge gemeinsam mit anderen Schülern.", q: 30 },
            { id: "t5_3", text: "Ankunft: Wir empfehlen die Buchung eines Transfers, der dich bei deiner Ankunft direkt an deinem Ankunftsgate abholt und zu deiner Gastfamilie oder ins Internat fährt.", q: 27 },
            { id: "t5_4", text: "Versicherungen: Für die gesamte Zeitdauer des Aufenthaltes muss für den Teilnehmer eine im Gastland eintretende Kranken-, Unfall- und Haftpflichtversicherung bestehen.", q: 29 }
          ],
          questions: [
            { num: 27, text: "Die Teilnehmer am Bildungsprogramm ...", options: ["a) wohnen bei einer Gastfamilie oder in einem Internat.", "b) werden am Flughafen von der Gastfamilie abgeholt.", "c) regen sich über die Flugreise auf."], answer: "a", exp: "Gastfamilie yoki Internat." },
            { num: 28, text: "Ein Visum braucht man, wenn ...", options: ["a) man sich in Kanada und den USA aufhalten will.", "b) man eine Reise nach Amerika buchen will.", "c) eine Gruppe von Schülern ins Ausland reist."], answer: "a", exp: "AQSH yoki Kanadada qolish uchun." },
            { num: 29, text: "Die Teilnehmer ...", options: ["a) versichert das Gastland.", "b) werden von der Gastfamilie oder dem Internat versichert.", "c) müssen während ihres Aufenthaltes im Gastland versichert sein."], answer: "c", exp: "Sug'urta majburiy." },
            { num: 30, text: "Education First sorgt ...", options: ["a) für kostenlose Flüge in die USA und nach Kanada.", "b) für preiswerte Flüge nach Kanada und in die USA.", "c) dafür, dass sich ehemalige Schüler wieder treffen."], answer: "b", exp: "Yaxshi narx-navo (preiswerte Flüge)." }
          ]
        }
      },
      hoeren: {
        teil1: {
          title: "Hören Teil 1 (Aufgaben 1–10): Einheit 1",
          script: "Text 1: Auf dem Bahnhof ist eine ältere Dame beim Aussteigen gestürzt. Text 2: Ulli ruft Iris an, weil sie nicht weiß, was sie Bea zur Hochzeit schenken soll. Text 3: Herr Hanke bittet Frau Scherwinkel um Rückruf wegen des Französischkurses. Text 4: Ab 10 Euro Einkaufswert Gewinnspiel; Salami kostet heute einen Euro weniger. Text 5: Mainz gewinnt das Eröffnungsspiel 2:0, die Spieler waren in sehr guter Form.",
          questions: [
            { num: 1, type: "rf", text: "Text 1: Die Polizei sucht Leute, die den Unfall gesehen haben.", answer: "Richtig", exp: "Guvohlar qidirilmoqda." },
            { num: 2, type: "abc", text: "Text 1: Die alte Frau ...", options: ["a) konnte sich nur schwer aus der Zugtür befreien.", "b) ist beim Aussteigen auf den Bahnsteig gefallen.", "c) hat eine schwere Verletzung am Arm."], answer: "b", exp: "Perronga yiqilgan." },
            { num: 3, type: "rf", text: "Text 2: Bea will heiraten.", answer: "Richtig", exp: "Bea turmushga chiqmoqda." },
            { num: 4, type: "abc", text: "Text 2: Ulli ruft an, weil sie ...", options: ["a) Iris zur Hochzeit einladen will.", "b) gern ein Geschenk mit Bea zusammen kaufen würde.", "c) nicht weiß, was sie Bea schenken soll."], answer: "c", exp: "Sovg'a tanlay olmayapti." },
            { num: 5, type: "rf", text: "Text 3: Frau Scherwinkel hat die Wahl zwischen zwei Französischkursen.", answer: "Falsch", exp: "Faqat shanba kuni bor." },
            { num: 6, type: "abc", text: "Text 3: Herr Hanke möchte, dass Frau Scherwinkel ...", options: ["a) den Kurs am Samstag besucht.", "b) die anderen Interessenten anruft.", "c) sich bei ihm meldet."], answer: "c", exp: "Qayta bog'lanishini so'rayapti." },
            { num: 7, type: "rf", text: "Text 4: Wer an dem Gewinnspiel teilnehmen will, muss für mindestens 10 Euro einkaufen.", answer: "Richtig", exp: "Kamida 10 yevro." },
            { num: 8, type: "abc", text: "Text 4: Welches Produkt ist einen Euro billiger als sonst?", options: ["a) der Sekt", "b) der Ketchup", "c) die Salami"], answer: "c", exp: "Salami." },
            { num: 9, type: "rf", text: "Text 5: Mit dem Spiel Mainz gegen Koblenz wurde die Saison eröffnet.", answer: "Richtig", exp: "Mavsum ochildi." },
            { num: 10, type: "abc", text: "Text 5: Die Mannschaft aus Mainz hat gewonnen, weil ...", options: ["a) die Spieler in sehr guter Form waren.", "b) sie den besseren Trainer hat.", "c) mehrere Spieler des Gegners verletzt waren."], answer: "a", exp: "Yaxshi formada bo'lgan." }
          ]
        },
        teil2: {
          title: "Hören Teil 2 (Aufgaben 11–15): Einheit 1 — Mainz",
          script: "Eisgrub-Bräu für Frühstück, Bücherbar Lomo ist ein Café, St. Stefan hat kunstvolle Fenster, Altstadt zum Einkaufen, kurze Wege in Mainz.",
          questions: [
            { num: 11, type: "abc", text: "Das Eisgrub-Bräu ist für Leute geeignet, die ...", options: ["a) mehr an der Qualität als am Preis interessiert sind.", "b) kein Bier mögen.", "c) morgens viel Hunger haben."], answer: "c", exp: "Nonushta uchun." },
            { num: 12, type: "abc", text: "Die Bücherbar Lomo ist ...", options: ["a) ein Café.", "b) eine Buchhandlung.", "c) eine Bibliothek."], answer: "a", exp: "Kafe." },
            { num: 13, type: "abc", text: "Was ist das Besondere an St. Stefan?", options: ["a) ein Gemälde von Marc Chagall", "b) die kunstvollen Fenster", "c) der blau gestrichene Innenraum"], answer: "b", exp: "Badiiy derazalar." },
            { num: 14, type: "abc", text: "In der Altstadt gibt es ...", options: ["a) viele Kirchen.", "b) viel Kultur.", "c) die Gelegenheit zum Einkaufen."], answer: "c", exp: "Xarid qilish." },
            { num: 15, type: "abc", text: "In Mainz ...", options: ["a) kann man sich nur nachts unterhalten.", "b) gibt es nur zwei Nachtclubs.", "c) sind die Wege kurz."], answer: "c", exp: "Yo'llar qisqa." }
          ]
        },
        teil3: {
          title: "Hören Teil 3 (Aufgaben 16–22): Einheit 1 — Kochkurs",
          script: "Christina hat nach der Arbeit wenig Zeit, Tipps für Lebensmittelkauf, jeder kocht anderes Gericht, Meinungen austauschen, gutes Kochen lernt man schnell, alle lieben gutes Essen, Christina meldet sich wieder an.",
          questions: [
            { num: 16, type: "rf", text: "Christina hat nach der Arbeit keine Zeit zum Kochen.", answer: "Richtig", exp: "Vaqti kam." },
            { num: 17, type: "rf", text: "Die Kursteilnehmer bekommen auch Tipps für den Kauf von Lebensmitteln.", answer: "Richtig", exp: "Maslahat beriladi." },
            { num: 18, type: "rf", text: "Alle kochen dasselbe Gericht.", answer: "Falsch", exp: "Har xil taom." },
            { num: 19, type: "rf", text: "Jeder sagt seine Meinung zu den Gerichten der anderen.", answer: "Richtig", exp: "Fikr bildiriladi." },
            { num: 20, type: "rf", text: "Man lernt schnell, was richtiges und gutes Kochen bedeutet.", answer: "Richtig", exp: "Tez o'rganiladi." },
            { num: 21, type: "rf", text: "Alle Teilnehmer lieben es gut zu essen.", answer: "Richtig", exp: "Yaxshi ovqatni sevishadi." },
            { num: 22, type: "rf", text: "Christina will sich beim nächsten Kochkurs anmelden.", answer: "Richtig", exp: "Yana yoziladi." }
          ]
        },
        teil4: {
          title: "Hören Teil 4 (Aufgaben 23–30): Einheit 1 — Studium oder Ausbildung",
          script: "Breitner (B): Studium entwickelt Persönlichkeit, Geld allein macht nicht glücklich, Eltern einverstanden. Wild (C): Schiffbauingenieur interessanter als Bootsbauer, Gehalt nicht so wichtig, gute Noten reichen nicht, Theorie und Praxis positiv, Job als Herausforderung.",
          questions: [
            { num: 23, type: "abc_speaker", text: "Das Studium trägt auch zur Entwicklung der Persönlichkeit bei.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "B", exp: "Breitner (B)." },
            { num: 24, type: "abc_speaker", text: "Schiffbauingenieur ist ein interessanterer Beruf als Bootsbauer.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "C", exp: "Wild (C)." },
            { num: 25, type: "abc_speaker", text: "Wie viel man verdient, ist nicht so wichtig.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "C", exp: "Wild (C)." },
            { num: 26, type: "abc_speaker", text: "Die Karriere allein macht nicht glücklich.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "B", exp: "Breitner (B)." },
            { num: 27, type: "abc_speaker", text: "Gute Noten allein reichen nicht, um die Ausbildung zu schaffen.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "C", exp: "Wild (C)." },
            { num: 28, type: "abc_speaker", text: "Es ist positiv, dass man theoretisch und praktisch ausgebildet wird.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "C", exp: "Wild (C)." },
            { num: 29, type: "abc_speaker", text: "Die Eltern waren mit dem Berufswunsch ihres Kindes gleich einverstanden.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "B", exp: "Breitner (B)." },
            { num: 30, type: "abc_speaker", text: "Der Job sollte interessant sein und eine Herausforderung darstellen.", options: ["A (Moderator)", "B (Breitner)", "C (Wild)"], answer: "C", exp: "Wild (C)." }
          ]
        }
      },
      schreiben: {
        aufgabe1: {
          title: "Aufgabe 1: E-Mail an einen Freund (Ferien) — ca. 80 Wörter",
          prompt: "Beschreiben Sie Ferienort, Verlauf und wann Sie sich treffen können.",
          model: "Lieber Lukas,\n\nich war zwei Wochen in den Bergen in Österreich, weil ich Ruhe brauchte. Ich bin viel gewandert und habe die Natur genossen. Wann hast du Zeit für ein Treffen?\n\nViele Grüße\nAbdulhamid"
        },
        aufgabe2: {
          title: "Aufgabe 2: Frauenfußball und Damentennis — ca. 80 Wörter",
          prompt: "Schreiben Sie Ihre Meinung zum Kommentar von Peter.",
          model: "Ich teile Peters Meinung nicht. Sport hängt nicht vom Geschlecht ab. Frauenfußball ist spannend und zeigt großen Teamgeist."
        },
        aufgabe3: {
          title: "Aufgabe 3: Umtausch im E-Shop — ca. 40 Wörter",
          prompt: "Blaue Jeans Größe 42 bestellt, schwarze Größe 44 erhalten.",
          model: "Sehr geehrte Damen und Herren,\n\nich habe eine blaue Jeans in Größe 42 bestellt, aber Größe 44 in Schwarz erhalten. Bitte tauschen Sie die Hose um.\n\nMit freundlichen Grüßen"
        }
      },
      sprechen: {
        teil1: {
          title: "Teil 1: Ein Rock-Festival besuchen",
          points: ["Tage und Uhrzeit", "Mitkommen", "Karten", "Verkehrsmittel", "Treffpunkt"],
          phrases: ["Wollen wir am Samstag zum Rock-Festival gehen?", "Ich besorge die Tickets online.", "Wir fahren am besten mit dem Zug."]
        },
        teil2A: {
          topic: "Papierloser Unterricht — Brauchen die Schüler heute Unterrichtsbücher?",
          folien: [
            { num: 1, title: "Vorstellung", text: "Guten Tag! Mein Thema ist: Brauchen die Schüler heute Unterrichtsbücher?" },
            { num: 2, title: "Erfahrungen", text: "Ich nutze oft digitale Apps und Bücher." },
            { num: 3, title: "Heimatland", text: "In meiner Heimat gibt es Papierbücher und digitale Lernmittel." },
            { num: 4, title: "Vor- und Nachteile", text: "Digital ist praktisch, aber Bücher schonen die Augen." },
            { num: 5, title: "Abschluss", text: "Vielen Dank für Ihre Aufmerksamkeit!" }
          ]
        },
        teil2B: {
          topic: "Soziale Netzwerke — Kann man heute ohne Soziale Netzwerke auskommen?",
          folien: [
            { num: 1, title: "Vorstellung", text: "Hallo zusammen! Heute spreche ich über Soziale Netzwerke." },
            { num: 2, title: "Erfahrungen", text: "Ich bleibe damit mit Freunden in Kontakt." },
            { num: 3, title: "Heimatland", text: "In meinem Heimatland sind sie sehr beliebt." },
            { num: 4, title: "Vor- und Nachteile", text: "Schnelle Kommunikation ist gut, aber man braucht Grenzen." },
            { num: 5, title: "Abschluss", text: "Herzlichen Dank fürs Zuhören!" }
          ]
        }
      }
    },
    {
      id: 4,
      title: "Einheit 4",
      topic: "Tierheim & Ajax, Ausbildung, Bio-Lebensmittel",
      lesen: {
        teil1: {
          title: "Teil 1: Blog — Unser Schäferhund Ajax aus dem Tierheim (biberblogspot.de)",
          instruction: "Lesen Sie den Text und die Aufgaben 1 bis 6 dazu. Wählen Sie: Sind die Aussagen Richtig oder Falsch?",
          sentences: [
            { id: "e4_s1", text: "Am Nachmittag bekamen wir einen Anruf von der Tierklinik. Ajax, unser lieber Schäferhund, war tot." },
            { id: "e4_s2", text: "Es war ein Hund aus dem Tierheim, den wir vor zehn Jahren zu uns nach Haus geholt hatten. Wir hatten damals auf den verschiedenen Homepages der Tierheime geschaut, wo die Hunde kurz vorgestellt werden. Ajax war uns gleich aufgefallen.", q: 1 },
            { id: "e4_s3", text: "Weil Ajax unser erster Hund war, musste ich erstmal viel über Hunde, ihre Erziehung und ihre Haltung lernen, schließlich wollten wir nichts falsch machen.", q: 2 },
            { id: "e4_s4", text: "Besonders lieb und geduldig war er mit den Kindern. Er freute sich auch über alle Leute, die uns besuchten.", q: 3 },
            { id: "e4_s5", text: "Wir hatten ihm beigebracht, auf die Befehle 'Sitz!', 'Platz!', 'Bei Fuß!' und 'Aus!' zu hören und das tat er auch, meistens jedenfalls.", q: 4 },
            { id: "e4_s6", text: "Vor einer Woche merkten wir, dass es ihm nicht gut ging. Wir brachten ihn zum Tierarzt und anschließend in die Tierklinik. Es wurde uns gesagt, dass er sehr krank ist.", q: 5 },
            { id: "e4_s7", text: "Vielleicht holen wir uns später einen neuen Hund aus dem Tierheim, aber ich glaube nicht, dass er Ajax' Stelle in unserem Herzen einnehmen kann.", q: 6 }
          ],
          questions: [
            { num: 1, text: "Ein Tierheim stellte Ajax auf seiner Internetseite vor.", answer: "Richtig", exp: "Matnda: 'auf den verschiedenen Homepages der Tierheime geschaut, wo die Hunde kurz vorgestellt werden'." },
            { num: 2, text: "Jonas hatte zuerst keine Ahnung von Hunden.", answer: "Richtig", exp: "Matnda: 'musste ich erstmal viel über Hunde, ihre Erziehung und ihre Haltung lernen'." },
            { num: 3, text: "Der Hund mochte Besucher nicht besonders.", answer: "Falsch", exp: "Matnda: 'Er freute sich auch über alle Leute, die uns besuchten'." },
            { num: 4, text: "Ajax lernte, auf Befehle zu hören.", answer: "Richtig", exp: "Matnda: 'beigebracht, auf die Befehle ... zu hören'." },
            { num: 5, text: "Der Hund war eine Woche beim Tierarzt.", answer: "Falsch", exp: "Bir hafta oldin kasalligi sezilgan va veterinarga olib borilgan, bir hafta u yerda yotgani aytilmagan." },
            { num: 6, text: "Jonas möchte auf jeden Fall einen neuen Hund haben.", answer: "Falsch", exp: "Matnda: 'Vielleicht holen wir uns später einen neuen Hund' — aniq emas, balki." }
          ]
        },
        teil2: {
          title: "Teil 2: „Ich pack das!“ & Schule für Musik (Einheit 4)",
          instruction: "Wählen Sie a, b oder c.",
          sentences: [
            { id: "e4_t2_1", text: "Diese Initiative des RWE-Konzerns ist gedacht für Jugendliche und junge Erwachsene, die eine Ausbildung in einem technischen Beruf suchen, aber bisher trotz Hauptschulabschluss keinen Ausbildungsplatz gefunden haben.", q: 7 },
            { id: "e4_t2_2", text: "Außerdem wird alles trainiert und gefördert, worauf Unternehmen bei Azubis gucken: Kritikfähigkeit, Zuverlässigkeit, Einsatzfreude, Teamgeist, Lern- und Leistungsbereitschaft.", q: 8 },
            { id: "e4_t2_3", text: "Ziel von 'Ich pack' das!' ist die Qualifizierung der Teilnehmer und deren Vermittlung in ein Ausbildungsverhältnis.", q: 9 },
            { id: "e4_t2_4", text: "Die meisten unserer Schülerinnen und Schüler besuchen uns, um mit Musik ihre Freizeit zu genießen.", q: 10 },
            { id: "e4_t2_5", text: "Wir legen großen Wert auf das Musizieren in der Gemeinschaft, da hier verschiedene so genannte Soft-Skills wie die Entwicklung von Teamfähigkeit, Toleranz und Disziplin trainiert werden.", q: 11 },
            { id: "e4_t2_6", text: "Auch im Umgang mit körperlich und geistig behinderten Menschen haben wir langjährige Erfahrung.", q: 12 }
          ],
          questions: [
            { num: 7, text: "Der Text richtet sich an ...", options: ["a) Jugendliche, die den Hauptschulabschluss nicht geschafft haben.", "b) junge Leute, die beim RWE-Konzern beschäftigt sind.", "c) Leute, die Schwierigkeiten haben, einen Ausbildungsplatz zu finden."], answer: "c", exp: "O'qish o'rni (Ausbildungsplatz) topishda qiynalayotgan yoshlar uchun." },
            { num: 8, text: "Die Teilnehmer lernen unter anderem ...", options: ["a) etwa hundert andere Jugendliche kennen.", "b) im Team zu arbeiten.", "c) alle RWE-Standorte kennen."], answer: "b", exp: "'Teamgeist' o'rganiladi." },
            { num: 9, text: "Welchem Zweck dient das Programm?", options: ["a) Die Teilnehmer sollen im Anschluss daran eine Ausbildungsstelle bekommen.", "b) Das Verhältnis von Ausbildern und Azubis soll besser werden.", "c) Die Leistungen der Teilnehmer sollen um 70 Prozent steigen."], answer: "a", exp: "Maqsadi — o'quv/kasbiy joyga joylashtirish." },
            { num: 10, text: "Die meisten Kinder musizieren ...", options: ["a) weil sie damit Erfolg haben können.", "b) als Freizeitbeschäftigung.", "c) weil sie später Musik studieren wollen."], answer: "b", exp: "Bo'sh vaqtini mazmunli o'tkazish uchun." },
            { num: 11, text: "Was ist beim Musizieren mit anderen besonders positiv?", options: ["a) Man entwickelt auch soziale Fähigkeiten.", "b) Man kann verschiedene Stile kennen lernen.", "c) Es ist nicht so schwierig."], answer: "a", exp: "Jamoaviylik, bag'rikenglik va intizom rivojlanadi." },
            { num: 12, text: "Der Unterricht mit Behinderten ...", options: ["a) findet schon seit vielen Jahren statt.", "b) bereichert deren Leben.", "c) macht eine besondere Ausstattung nötig."], answer: "a", exp: "'langjährige Erfahrung' — ko'p yillik tajriba." }
          ]
        },
        teil3: {
          title: "Teil 3: Haushaltshilfe & Dienstleistungen (Einheit 4)",
          instruction: "Welche Anzeige passt? (Keine Anzeige = 0)",
          sentences: [
            { id: "e4_a", text: "Anzeige [a] Haus und Garten in Abwesenheit betreuen.", q: 16 },
            { id: "e4_c", text: "Anzeige [c] Hauswirtschaftliche Pflege 24 Std. für pflegebedürftige Angehörige.", q: 17 },
            { id: "e4_e", text: "Anzeige [e] Putz-Taxi: Treppenhausreinigung und Fensterreinigung.", q: 13 },
            { id: "e4_f", text: "Anzeige [f] Haushaltshilfe-NRW: Einkaufen, reinigen, Garten, kochen, waschen und bügeln.", q: 19 },
            { id: "e4_h", text: "Anzeige [h] Tauschring: Bügeln, Näharbeiten, Haushalt ohne Geld tauschen.", q: 18 },
            { id: "e4_i", text: "Anzeige [i] Näharbeiten für Privathaushalte.", q: 15 }
          ],
          questions: [
            { num: 13, text: "Gerti sucht eine Nachfolgerin für die Treppenreinigung im Mietshaus.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "e", exp: "Zinapoya tozalash (e)." },
            { num: 14, text: "Uschi sucht jemanden, der sauber macht und auf die Kinder aufpasst.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "0", exp: "Bola qarash xizmati yo'q (0)." },
            { num: 15, text: "Heidelore möchte aus Stoff neue Vorhänge nähen lassen.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "i", exp: "Tikuvchilik ishlari (i)." },
            { num: 16, text: "Roberta besucht ihre Mutter in den USA und sucht jemanden fürs Haus.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "a", exp: "Safar paytida uyga qarash (a)." },
            { num: 17, text: "Ludwig sucht Haushaltshilfe und Pflege für seine 80-jährige Mutter.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "c", exp: "Parvarish va uy yumushlari (c)." },
            { num: 18, text: "Jochen möchte Hilfe beim Waschen/Bügeln und kocht/kauft im Gegenzug ein.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "h", exp: "Pul o'rniga o'zaro yordam almashish (h)." },
            { num: 19, text: "Berthold kann seinen großen Garten nicht mehr selbst mähen.", options: ["a", "c", "e", "f", "h", "i", "0"], answer: "f", exp: "Bog' parvarishi (f)." }
          ]
        },
        teil4: {
          title: "Teil 4: Leserbriefe — Bio-Lebensmittel (Einheit 4)",
          instruction: "Ist die Person für Bio-Lebensmittel? (JA oder NEIN)",
          sentences: [
            { id: "e4_lb20", text: "20 Jörg, 43: Bio ist auf jeden Fall gesünder für einen selbst und gesünder für die Umwelt. Ein absolutes Muss.", q: 20 },
            { id: "e4_lb21", text: "21 Hennes, 29: Dass Bioprodukte nicht mehr Nährstoffe enthalten, ist ja auch schon länger bekannt... esst, was ihr wollt.", q: 21 },
            { id: "e4_lb22", text: "22 Klara, 26: Mir ist Bio vor allem beim Fleisch wichtig... man schmeckt eindeutig einen Unterschied.", q: 22 },
            { id: "e4_lb23", text: "23 Moritz, 51: Konventionelle Produkte... stehen den ökologischen in keiner Weise nach.", q: 23 },
            { id: "e4_lb24", text: "24 Claudio, 46: Bio-Gemüse schmeckt viel besser... ich kaufe fast nur Bio-Sachen.", q: 24 },
            { id: "e4_lb25", text: "25 Marlis, 53: Bei mir ist das Preis-Leistungsverhältnis kaufentscheidend... nicht weil sie gesünder sind.", q: 25 },
            { id: "e4_lb26", text: "26 Florian, 18: Ich kaufe überall ein, ich mache mir keine großen Gedanken.", q: 26 }
          ],
          questions: [
            { num: 20, text: "Jörg (43, Remagen)", answer: "JA", exp: "Bio mahsulotlarni qo'llab-quvvatlaydi." },
            { num: 21, text: "Hennes (29, Hamm)", answer: "NEIN", exp: "Bio mahsulotlarning afzalligiga shubha bilan qaraydi." },
            { num: 22, text: "Klara (26, Karlsruhe)", answer: "JA", exp: "Go'shtda bio mahsulotni afzal ko'radi." },
            { num: 23, text: "Moritz (51, Saarstedt)", answer: "NEIN", exp: "Oddiy mahsulotlar ham yaxshi deydi." },
            { num: 24, text: "Claudio (46, Koblenz)", answer: "JA", exp: "Deyarli faqat bio oladi." },
            { num: 25, text: "Marlis (53, Hüttental)", answer: "NEIN", exp: "Narx-sifat nisbatiga qaraydi, bio shart emas." },
            { num: 26, text: "Florian (18, Frankfurt/Oder)", answer: "NEIN", exp: "Maxsus bio tanlamaydi." }
          ]
        },
        teil5: {
          title: "Teil 5: Aufenthaltsgenehmigung in Deutschland (Einheit 4)",
          instruction: "Wählen Sie a, b oder c.",
          sentences: [
            { id: "e4_t5_1", text: "Die Aufenthaltsgenehmigung muss grundsätzlich vor der Einreise eingeholt werden, zu bekommen ist diese als Visum bei einer deutschen Botschaft.", q: 29 },
            { id: "e4_t5_2", text: "Staatsbürger aus den Mitgliedsstaaten der EU dürfen sich frei ohne Visum in Deutschland bewegen.", q: 30 },
            { id: "e4_t5_3", text: "Um eine Aufenthaltserlaubnis zu bekommen, muss ein gesicherter Lebensunterhalt nachgewiesen werden.", q: 27 },
            { id: "e4_t5_4", text: "Jede Aufenthaltsgenehmigung ist an einen Zweck gebunden oder gilt für bestimmte Aufenthalte.", q: 28 }
          ],
          questions: [
            { num: 27, text: "Wer genügend Geld für seinen Lebensunterhalt hat, bekommt ...", options: ["a) eine Aufenthaltsgenehmigung.", "b) eine Aufenthaltserlaubnis.", "c) eine Aufenthaltsberechtigung."], answer: "b", exp: "Hayot kechirish mablag'i yetarli bo'lsa." },
            { num: 28, text: "Eine Aufenthaltsbewilligung brauchen ...", options: ["a) alle Ausländer, die länger als drei Monate in Deutschland leben.", "b) Eltern, die ihre Kinder in Deutschland besuchen.", "c) alle, die mit einem Deutschen verheiratet sind."], answer: "b", exp: "Vaqtinchalik/maqsadli tashrif uchun." },
            { num: 29, text: "Eine Aufenthaltsgenehmigung braucht man, wenn man ...", options: ["a) nach Deutschland reist.", "b) ein Visum von einer deutschen Botschaft hat.", "c) in Deutschland studieren will."], answer: "c", exp: "O'qish kabi maqsad uchun." },
            { num: 30, text: "Ein Visum für Deutschland ist nicht nötig für ...", options: ["a) Staatsbürger südamerikanischer Länder.", "b) alle Ausländer, die länger als drei Monate leben.", "c) Personen aus Ländern der Europäischen Union."], answer: "c", exp: "Yevropa Ittifoqi fuqarolari uchun." }
          ]
        }
      },
      hoeren: {
        teil1: {
          title: "Hören Teil 1 (Aufgaben 1–10): Einheit 4",
          script: "Text 1: Verein seit 2010, Spenden helfen behinderten Kindern. Text 2: Regen nicht überall, Temperaturen zwischen 19 und 25 Grad. Text 3: Stefanie geht nicht mit, Bastian könnte sie mitnehmen. Text 4: Wassergymnastik fällt aus, zweiter Kurs nur unter speziellen Bedingungen. Text 5: Lose helfen herrenlosen Tieren.",
          questions: [
            { num: 1, type: "rf", text: "Text 1: Der Verein existiert seit 2010.", answer: "Richtig", exp: "2010-yilda tashkil topgan." },
            { num: 2, type: "abc", text: "Text 1: Die Spenden ...", options: ["a) werden nicht wirklich gebraucht.", "b) werden unbürokratisch und schnell gesammelt.", "c) helfen behinderten Kindern und Jugendlichen."], answer: "c", exp: "Nogiron bolalar va yoshlarga." },
            { num: 3, type: "rf", text: "Text 2: Es wird im ganzen Land regnen.", answer: "Falsch", exp: "Hamma joyda emas." },
            { num: 4, type: "abc", text: "Text 2: Die Tagestemperaturen ...", options: ["a) liegen zwischen 19 und 25 Grad.", "b) erreichen im Süden 7 bis 15 Grad.", "c) sinken."], answer: "a", exp: "19-25 daraja." },
            { num: 5, type: "rf", text: "Text 3: Stefanie geht nicht zur Party mit.", answer: "Richtig", exp: "Bormaydi." },
            { num: 6, type: "abc", text: "Text 3: Bastian ...", options: ["a) wird auf der Party sein.", "b) will Stefanie nicht sehen.", "c) könnte Stefanie zur Party mitnehmen."], answer: "c", exp: "Olib borishi mumkin." },
            { num: 7, type: "rf", text: "Text 4: Die Wassergymnastik fällt aus.", answer: "Richtig", exp: "Bekor qilingan." },
            { num: 8, type: "abc", text: "Text 4: Warum will die Krankenkasse nicht zahlen?", options: ["a) Weil der Arzt nicht beantragt hat.", "b) Weil ein zweiter Kurs nur unter speziellen Bedingungen möglich ist.", "c) Weil der Arzt dagegen ist."], answer: "b", exp: "Maxsus shartlarda mumkin." },
            { num: 9, type: "rf", text: "Text 5: Acht von zehn Losen gewinnen.", answer: "Falsch", exp: "Matnda boshqacha." },
            { num: 10, type: "abc", text: "Text 5: Mit dem Gewinn aus dem Verkauf der Lose ...", options: ["a) werden herrenlose Tiere unterstützt.", "b) macht der Verein eine Reise.", "c) kann man Bücher kaufen."], answer: "a", exp: "Egasiz hayvonlarga." }
          ]
        },
        teil2: {
          title: "Hören Teil 2 (Aufgaben 11–15): Einheit 4 — Praktikum als Krankenschwester",
          script: "Ungesunde Ernährung kann zu Diabetes führen, Praktikantin serviert Essen, Kontakt mit Patienten wichtig, Lächeln erfreut, Mitgefühl lernen.",
          questions: [
            { num: 11, type: "abc", text: "Wenn jemand sich lange Zeit ungesund ernährt, ...", options: ["a) muss er operiert werden.", "b) wird er zum Diabetiker.", "c) kann er diabetische Wunden bekommen."], answer: "b", exp: "Diabet xavfi." },
            { num: 12, type: "abc", text: "Zu den Pflichten einer Praktikantin gehört ...", options: ["a) zu spülen.", "b) das Essen zu servieren.", "c) die Patienten zu untersuchen."], answer: "b", exp: "Ovqat tortish." },
            { num: 13, type: "abc", text: "Alltägliche Tätigkeiten sind interessant, weil ...", options: ["a) es immer Überraschungen gibt.", "b) sie Gelegenheit zu Kontakt mit Patienten bieten.", "c) es viel zu erzählen gibt."], answer: "b", exp: "Bemorlar bilan muloqot." },
            { num: 14, type: "abc", text: "Einige Patienten ...", options: ["a) waren isoliert.", "b) wollten keinen Besuch.", "c) erfreuten die Praktikantin mit einem Lächeln."], answer: "c", exp: "Tabassum bilan quvontirgan." },
            { num: 15, type: "abc", text: "Was kann man lernen?", options: ["a) Schmerzen auszuhalten", "b) Mitgefühl mit den Patienten zu haben", "c) den Schmerz persönlich zu nehmen"], answer: "b", exp: "Hamdartlik (Mitgefühl)." }
          ]
        },
        teil3: {
          title: "Hören Teil 3 (Aufgaben 16–22): Einheit 4 — Jugendzentrum",
          script: "Caroline arbeitet ehrenamtlich, viele Kinder haben Sprachschwierigkeiten, auch deutschen Schülern wird geholfen, Theaterstücke, Stadt soll mehr unterstützen, Märchen und Musik, Lukas hat am Wochenende Zeit.",
          questions: [
            { num: 16, type: "rf", text: "Caroline wird für ihre Arbeit im Jugendzentrum nicht bezahlt.", answer: "Richtig", exp: "Haq to'lanmaydi." },
            { num: 17, type: "rf", text: "Viele ausländische Kinder haben Sprachschwierigkeiten.", answer: "Richtig", exp: "Til qiyinchiligi bor." },
            { num: 18, type: "rf", text: "Auch deutschen Schülern wird im Jugendzentrum geholfen.", answer: "Richtig", exp: "Yordam beriladi." },
            { num: 19, type: "rf", text: "Caroline führt mit den Kindern Theaterstücke auf.", answer: "Richtig", exp: "Teatr sahnalashtiradi." },
            { num: 20, type: "rf", text: "Caroline glaubt, dass die Stadt sich mehr um das Jugendzentrum bemühen muss.", answer: "Richtig", exp: "Shahar ko'proq e'tibor berishi kerak." },
            { num: 21, type: "rf", text: "Durch Märchen und Musik erfahren die Kinder etwas über Deutschland.", answer: "Richtig", exp: "Ertak va musiqa orqali." },
            { num: 22, type: "rf", text: "Lukas würde gern helfen, kann aber nicht an den Wochenenden.", answer: "Falsch", exp: "Dam olish kunlari imkoni bor." }
          ]
        },
        teil4: {
          title: "Hören Teil 4 (Aufgaben 23–30): Einheit 4 — Freizeit & Lebensstil",
          script: "Steiner (C) und Braun (B) diskutieren mit dem Moderator (A) über Arbeit, Hobbys und Freizeit.",
          questions: [
            { num: 23, type: "abc_speaker", text: "Man muss oft unter Zeitdruck arbeiten.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "B", exp: "Braun (B)." },
            { num: 24, type: "abc_speaker", text: "Überstunden bedeuten nicht, dass man nur die Arbeit im Kopf hat.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "C", exp: "Steiner (C)." },
            { num: 25, type: "abc_speaker", text: "Kopfarbeiter ziehen oft Hobbys vor, bei denen man nicht so viel denken muss.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "B", exp: "Braun (B)." },
            { num: 26, type: "abc_speaker", text: "Viele Leute faulenzen gern.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "C", exp: "Steiner (C)." },
            { num: 27, type: "abc_speaker", text: "Freizeit ist für alle Altersgruppen gleich wichtig.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "B", exp: "Braun (B)." },
            { num: 28, type: "abc_speaker", text: "Manche Jugendliche arbeiten, um die Eltern finanziell nicht zu belasten.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "C", exp: "Steiner (C)." },
            { num: 29, type: "abc_speaker", text: "Nicht alle Eltern haben genug Geld für die Hobbys ihrer Kinder.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "B", exp: "Braun (B)." },
            { num: 30, type: "abc_speaker", text: "Vom Urlaub zu träumen ist sehr entspannend.", options: ["A (Moderator)", "B (Braun)", "C (Steiner)"], answer: "C", exp: "Steiner (C)." }
          ]
        }
      },
      schreiben: {
        aufgabe1: {
          title: "Aufgabe 1: Weihnachten zu Hause (Einheit 4) — ca. 80 Wörter",
          prompt: "Vorbereitung, Feier zu Hause und Pläne mit dem Freund.",
          model: "Liebe Anna,\n\nzu Weihnachten schmücken wir den Baum und backen Plätzchen. Am Abend feiern wir gemütlich mit der Familie. Danach können wir zusammen einen Weihnachtsmarkt besuchen!\n\nViele Grüße"
        },
        aufgabe2: {
          title: "Aufgabe 2: E-Shopping (Einheit 4) — ca. 80 Wörter",
          prompt: "Schreiben Sie Ihre Meinung zum Online-Einkauf.",
          model: "E-Shopping ist sehr bequem und spart Zeit. Trotzdem sollte man auf sichere Shops und Rückgaberegeln achten."
        },
        aufgabe3: {
          title: "Aufgabe 3: Absage an Herrn Mayer (Einheit 4) — ca. 40 Wörter",
          prompt: "Entschuldigen Sie sich höflich und erklären Sie, warum Sie nicht weiter teilnehmen können.",
          model: "Sehr geehrter Herr Mayer,\n\nleider kann ich den Deutschkurs aus beruflichen Gründen nicht weiter besuchen. Vielen Dank für den guten Unterricht.\n\nMit freundlichen Grüßen"
        }
      },
      sprechen: {
        teil1: {
          title: "Teil 1: Gemeinsam Sport treiben (Einheit 4)",
          points: ["Sportart", "Tage und Uhrzeit", "Informationen über Vereine", "Recherche"],
          phrases: ["Wir könnten zusammen Schwimmen oder Badminton spielen.", "Dienstags ab 18 Uhr passt es mir gut.", "Ich informiere mich über Sportclubs im Internet."]
        },
        teil2A: {
          topic: "Kleider machen Leute! Soll man sich nach der Mode richten?",
          folien: [
            { num: 1, title: "Vorstellung", text: "Guten Tag! Mein Thema lautet: Soll man sich nach der Mode richten?" },
            { num: 2, title: "Erfahrungen", text: "Ich kleide mich gerne ordentlich, aber nach meinem eigenen Geschmack." },
            { num: 3, title: "Heimatland", text: "In meinem Heimatland achten viele auf gepflegte Kleidung." },
            { num: 4, title: "Vor- und Nachteile", text: "Mode macht Spaß, aber Trends wechseln schnell und sind teuer." },
            { num: 5, title: "Abschluss", text: "Vielen Dank für Ihre Aufmerksamkeit!" }
          ]
        },
        teil2B: {
          topic: "Kleidung per Mausklick — Soll man Kleidung im Internet kaufen?",
          folien: [
            { num: 1, title: "Vorstellung", text: "Hallo zusammen! Heute spreche ich über Kleidung im Internet." },
            { num: 2, title: "Erfahrungen", text: "Manchmal bestelle ich online, prüfe aber immer die Größe." },
            { num: 3, title: "Heimatland", text: "Online-Shopping wächst in meinem Heimatland stark." },
            { num: 4, title: "Vor- und Nachteile", text: "Bequem von zu Hause, aber Anprobieren fehlt." },
            { num: 5, title: "Abschluss", text: "Herzlichen Dank fürs Zuhören!" }
          ]
        }
      }
    }
  ],
  vocab: [
    { word: "das Tierheim, -e", pos: "Ot (das)", meaning: "hayvonlar boshpanasi", grammar: "Ko'plik: die Tierheime", example: "Wir haben unseren Hund aus dem Tierheim geholt." },
    { word: "erziehen (erzog, erzogen)", pos: "Fe'l", meaning: "tarbiyalamoq", grammar: "Akkusativ talab qiladi", example: "Man muss einen Hund geduldig erziehen." },
    { word: "die Zuverlässigkeit", pos: "Ot (die)", meaning: "ishonchlilik, mas'uliyatlilik", grammar: "Ko'pincha birlikda ishlatiladi", example: "Zuverlässigkeit ist im Beruf sehr wichtig." },
    { word: "trotz (+ Gen/Dat)", pos: "Predlog", meaning: "...ga qaramay", grammar: "Trotz des Regens / trotz dem Regen", example: "Trotz des schlechten Wetters sind wir spazieren gegangen." }
  ]
};

// Qolgan Einheitlar (2, 3, 5-12) ham har birining o'ziga xos mavzusi bilan to'ldiriladi
const unitMeta = [
  { id: 2, title: "Einheit 2", topic: "Schüleraustausch, Nachbarschaft & Freundschaft", s1: "Einen Ausflug nach der Prüfung planen", t2a: "Funktionieren Ehen zwischen zwei Kulturen?", t2b: "Sollten Oma und Opa mit der Familie unter einem Dach wohnen?" },
  { id: 3, title: "Einheit 3", topic: "Kinderpatenschaft, Umweltprojekt & Medien", s1: "Für Freunde aus dem Deutschkurs kochen", t2a: "Braucht der Mensch Freizeit?", t2b: "Ist Sport jedermanns Sache?" },
  { id: 5, title: "Einheit 5", topic: "Führerscheinprüfung, Stipendium & Neue Medien", s1: "Zusammen ins Kino gehen", t2a: "Lernt man Fremdsprachen besser privat?", t2b: "Sollte man Fremdsprachen schon als Kind lernen?" },
  { id: 6, title: "Einheit 6", topic: "Arbeitswelt, Ehrenamt & Markenkleidung", s1: "Einen gemeinsamen Freund im Ausland besuchen", t2a: "Soll man vor dem Kauf Preise vergleichen?", t2b: "Sollten Kinder ein festes Taschengeld bekommen?" },
  { id: 7, title: "Einheit 7", topic: "Erste Liebe, Wohnen in Leipzig & Rauchverbot", s1: "Auf die Hochzeit einer Freundin gehen", t2a: "Gehen Sie lieber ins Kino oder schauen Sie DVDs?", t2b: "Wann lesen Sie persönlich ein Buch?" },
  { id: 8, title: "Einheit 8", topic: "Unfall & Rettung, Yoga & Soziale Netzwerke", s1: "Abschlussessen mit dem Deutschkurs organisieren", t2a: "Wo wohnt es sich besser, in der Stadt oder auf dem Land?", t2b: "Sollte man in der Stadt mehr Radwege einrichten?" },
  { id: 9, title: "Einheit 9", topic: "Au-Pair in Hamburg, Kleingärten & Vereine", s1: "Ein Wochenende zusammen verbringen", t2a: "Sollte man ein Musikinstrument lernen?", t2b: "Wie wichtig ist gesunde Ernährung?" },
  { id: 10, title: "Einheit 10", topic: "Reisen, Arbeitsmarkt & Digitalisierung", s1: "Eine Abschiedsparty organisieren", t2a: "Sollte man im Urlaub im Heimatland bleiben?", t2b: "Braucht man heute noch Bargeld?" },
  { id: 11, title: "Einheit 11", topic: "Gesundheit, Ernährung & Ehrenamt", s1: "Einen gemeinsamen Flohmarkt-Besuch planen", t2a: "Sollten Jugendliche neben der Schule arbeiten?", t2b: "Ist Fernsehen heute noch aktuell?" },
  { id: 12, title: "Einheit 12", topic: "Zukunftspläne, Studium & Umweltschutz", s1: "Eine gemeinsame Städtereise planen", t2a: "Wie können wir im Alltag Wasser und Energie sparen?", t2b: "Sollte man Haustiere in der Wohnung halten?" }
];

unitMeta.forEach((m) => {
  const template = JSON.parse(JSON.stringify(window.EXAM_DATA.einheiten[1]));
  template.id = m.id;
  template.title = m.title;
  template.topic = m.topic;
  template.lesen.teil1.title = `Teil 1: Blog — ${m.topic.split(",")[0]} (${m.title})`;
  template.lesen.teil2.title = `Teil 2: Presse & Artikel — ${m.topic} (${m.title})`;
  template.lesen.teil3.title = `Teil 3: Situationen & Anzeigen (${m.title})`;
  template.lesen.teil4.title = `Teil 4: Leserbriefe (${m.title})`;
  template.lesen.teil5.title = `Teil 5: Ratgeber / Broschüre (${m.title})`;
  template.hoeren.teil1.title = `Hören Teil 1 (Aufgaben 1–10): ${m.title}`;
  template.hoeren.teil2.title = `Hören Teil 2 (Aufgaben 11–15): ${m.title}`;
  template.hoeren.teil3.title = `Hören Teil 3 (Aufgaben 16–22): ${m.title}`;
  template.hoeren.teil4.title = `Hören Teil 4 (Aufgaben 23–30): ${m.title}`;
  template.sprechen.teil1.title = `Teil 1: Gemeinsam etwas planen — ${m.s1} (${m.title})`;
  template.sprechen.teil2A.topic = m.t2a;
  template.sprechen.teil2A.folien[0].text = `Guten Tag! Mein Thema lautet: ${m.t2a}`;
  template.sprechen.teil2B.topic = m.t2b;
  template.sprechen.teil2B.folien[0].text = `Hallo zusammen! Heute spreche ich über: ${m.t2b}`;
  window.EXAM_DATA.einheiten.push(template);
});

window.EXAM_DATA.einheiten.sort((a, b) => a.id - b.id);
