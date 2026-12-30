**English** · [Русский](THEMES.ru.md)

# Your own theme for MindNotes

A theme is a single `.json` text file with colors. You can make it without MindNotes, in any text editor. This guide is for MindNotes 5.0 on Mac.

## 1. Make the theme file

1. Open TextEdit, create a new document and choose Format → Make Plain Text.
2. Copy the whole sample into it:

```json
{
  "name": "Ocean",
  "light": { "paper": "#FFFFFF", "side": "#F1F6FA", "ink": "#1C2B36", "muted": "#5F7383", "line": "#DDE6EE",
             "accent": "#1F6FB2", "soft": "#E6EFF7", "card": "#FFFFFF", "primary": "#1F6FB2", "logo": "#1F6FB2", "danger": "#C0392B" },
  "dark":  { "paper": "#13202B", "side": "#0F1A23", "ink": "#E3EDF5", "muted": "#9AB0C0", "line": "#26394A",
             "accent": "#6FB3EA", "soft": "#1D3142", "card": "#182836", "primary": "#2B6EA3", "logo": "#2B6EA3", "danger": "#E8988F" }
}
```

3. Put your theme’s name in `name`.
4. Change the colors. `light` is the light variant, `dark` is the dark one.
5. Save the file with the `.json` extension, for example `My theme.json`.

A color looks like `#1F6FB2`: a hash sign and six characters, digits or letters from A to F. Any online color picker shows this code. Quotation marks must be straight: `"`, not curly.

### What the fields mean

| Field | What it colors |
|---|---|
| `paper` | page background |
| `side` | sidebar |
| `card` | cards |
| `ink` | main text |
| `muted` | secondary text |
| `line` | lines |
| `soft` | highlight |
| `accent` | links and icons |
| `primary` | main buttons |
| `logo` | logo |
| `danger` | errors and deletion |

All 11 fields are required in both `light` and `dark`.

## 2. Add the theme to MindNotes

1. Open Settings → Appearance and Language → All Themes.
2. Click “From File…” and choose your file. A preview of the theme opens.
3. Click “Save and Use”. The theme is added and already on.

## 3. Choose the theme

Open Settings → Appearance and Language → All Themes → Yours and click your theme. You can switch to any other theme in the same place.

To edit or delete your theme, click “…” on its card.

## If something goes wrong

- **“This isn’t a MindNotes theme”.** The message names the field with the error, for example `light.paper`. Fix it and open the file again. If it says that `theme.json` cannot be read, check the quotation marks, commas and brackets. The details of this message are in Russian for now.
- **The file cannot be selected.** Make sure its name ends in `.json`, not `.json.txt` or `.rtf`.
- **Links and buttons have a different color.** In Settings → Appearance and Language, set Accent color to “From Theme”.
- **The theme is missing on another device.** Themes do not sync. Copy the file there and add it the same way.

A theme changes colors only. The font is chosen separately in Appearance and Language; pictures and animation cannot be added to a theme.
