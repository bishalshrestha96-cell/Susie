# Susie's Cinematic Little Story 💗

A responsive Flask website with an animated day/night garden, a custom SVG cartoon character, a flower-presentation scene, and two distinct endings.

## Project structure

```text
susie_cinematic_flask/
├── app.py
├── requirements.txt
├── Procfile
├── render.yaml
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## Personalise it

Edit the values near the top of `app.py`:

- `HER_NAME`
- `YOUR_NAME`

The story copy and animation sequencing are in `templates/index.html` and `static/js/main.js`.

## Run locally

Python 3.10+ recommended.

```bash
python -m venv .venv
```

Windows:
```powershell
.venv\Scripts\activate
```

macOS/Linux:
```bash
source .venv/bin/activate
```

Install and run:
```bash
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000

## Deploy the update to your existing Render service

1. Back up your existing GitHub repository or download its ZIP.
2. Replace the existing `app.py`, `requirements.txt`, `Procfile`, and `render.yaml` with the versions in this project.
3. Replace `templates/index.html`, `static/css/style.css`, and `static/js/main.js` with the corresponding files here. Keep the folder paths exactly the same.
4. Commit the changes to the same GitHub repository connected to your existing Render service.
5. Render should automatically start a new deployment. If not, open the service in Render and choose Manual Deploy → Deploy latest commit.
6. Once the deployment status is Live, open your existing URL and refresh. The URL does not need to change.

## Notes

- GSAP is loaded from a CDN for scene-level animation. If it is unavailable, the website has CSS/JavaScript fallbacks for the core experience.
- Google Fonts are loaded from Google Fonts; system fallbacks are provided.
- The site does not collect answers or personal information.
- Free hosting may sleep after inactivity; first load after idle time may take longer.
