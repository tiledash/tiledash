---
tone: formal
# `noodge i18n:check` flags these (rule `style`): the informal du, and commands in its form.
avoid:
  - anywhere: true
    words:
      [
        du,
        dein,
        deine,
        deiner,
        deinem,
        deinen,
        deines,
        dich,
        dir,
        euch,
        euer,
        eure,
        eurem,
        euren,
        eurer,
      ]
    say: 'German is formal here: Sie, Ihr, Ihnen'
    # Examples of what to say to an assistant.
    except: [docs/guide/ai-building.mdx]
  - anywhere: true
    words:
      [
        wähle,
        öffne,
        tippe,
        klicke,
        drücke,
        ziehe,
        füge,
        entferne,
        lösche,
        prüfe,
        nutze,
        verwende,
        benutze,
        verschiebe,
        bewege,
        drehe,
        platziere,
        bearbeite,
        erstelle,
        speichere,
        kopiere,
        gehe,
        sieh,
        nimm,
        lies,
        gib,
        schreib,
        schreibe,
        stell,
        setz,
        klapp,
        klappe,
        blende,
        lade,
        erkunde,
        wechsle,
        gruppiere,
        richte,
        halte,
        lass,
        zoome,
        verbinde,
        trage,
        kehre,
        gestalte,
        zeichne,
        probiere,
        erklär,
        erkläre,
        scanne,
        starte,
        beende,
        aktiviere,
        erlaube,
        ändere,
        vergrößere,
        verkleinere,
        entscheide,
        achte,
        warte,
        melde,
      ]
    say: 'a command in the du form; write it with Sie ("Wählen Sie …") or as an infinitive'
    # What a person says to an assistant (German says du to it, as people do).
    except:
      [
        code.ai.promptBigger,
        code.ai.promptCalmer,
        code.ai.promptOpen,
        site.aiStudioScenes.housePrompt,
        site.aiStudioScenes.planPrompt,
        site.aiStudioScenes.widgetPrompt,
        docs/guide/ai-building.mdx,
      ]
---

# Deutsch

Address: formal, **Sie/Ihr** (as in the Homey app; confirmed 2026-10-16).

- Write like Homey's own app in German: clear, friendly, factual. No stiff officialese.
- Sentence case as German spells it: nouns have a capital, headings and buttons otherwise only the first word ("Sprache und Region").
- Quotes: „…“ for running text (low opening, high closing). Use ’ for an apostrophe and … for an ellipsis.
- Punctuation as in German: no space before `: ; ! ?`. Buttons and headings have no full stop.
- Numbers, units, dates and times are formatted by the app (Formats); never write a separator or unit spacing into the text yourself.
- Product names stay as they are (Homey, Flow, Advanced Flow, Insights, Tiledash, Pro, Free); other words follow the glossary.
- Buttons and badges: short imperative or noun ("Speichern", "Hinzufügen"). German words run long: watch every maxLength and prefer the shorter word.
