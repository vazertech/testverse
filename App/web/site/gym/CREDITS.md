# Exercise drawings

The SVG files in this folder are the Everkinetic exercise illustrations, created by Greg Priday.

- Source: https://github.com/everkinetic/data (folder `dist/svg`)
- Licence: Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0),
  https://creativecommons.org/licenses/by-sa/4.0/
- Changes: none. The files are as published; the app shows them on a white or a black ground.

Each exercise has two files, its start and its end position: `<id>-relaxation.svg` and `<id>-tension.svg`.
`gym.py` (`PICS`) says which id goes with which exercise of the plan.

# Exercise library

`gym_library.json` (the how-to steps and tips, the muscles and the equipment of each exercise) is made from the
Everkinetic data file by `tools/make_gymlib.py`.

- Source: https://github.com/everkinetic/data (file `dist/exercises.json`)
- Licence: CC BY-SA 4.0, as above.
- Changes: only the exercises with a drawing here are kept; the muscle and equipment words are brought to one
  spelling. The steps and tips are as published.

# Muscle map

The files in `muscles/` (the front and back of a body, and one overlay per muscle) come from the wger project.

- Source: https://github.com/wger-project/wger (folder `wger/core/static/images/muscles`), based on the
  "Muscular system" drawings on Wikimedia Commons
- Licence: Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0),
  https://creativecommons.org/licenses/by-sa/3.0/
- Changes: rewritten as plain SVG (svg, g and path only, with a viewBox so they scale); the editor's metadata left
  out; the overlays filled in one red.
