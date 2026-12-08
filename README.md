# A Little Something for Susie 💗

A responsive, playful and romantic Flask website with a compliment generator, mini quiz, animated envelope and personalised note.

## Run locally

1. Install Python 3.10 or newer.
2. Open a terminal in this project folder.
3. Create and activate a virtual environment (optional but recommended):

   ```bash
   python -m venv .venv
   # Windows:
   .venv\Scripts\activate
   # macOS/Linux:
   source .venv/bin/activate
   ```

4. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

5. Start the website:

   ```bash
   python app.py
   ```

6. Open http://127.0.0.1:5000

## Personalise it

Edit the settings near the top of `app.py`:

- `HER_NAME`
- `YOUR_NAME`
- `WELCOME_LINE`
- `FINAL_MESSAGE`

The compliment list and quiz responses are in `static/js/main.js`.

## Deploy publicly with Render

1. Create a GitHub account if you don't already have one.
2. Create a new GitHub repository and upload the contents of this project folder.
3. Sign in to https://render.com and choose **New + → Web Service**.
4. Connect your GitHub repository.
5. Render should detect `render.yaml`. If it asks for settings, use:
   - Runtime: Python
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn app:app`
6. Click **Deploy**.
7. When deployment finishes, Render gives you a public HTTPS URL. Send that URL to Susie.

Free hosting availability and sleep limits can change. If the service sleeps, the first visit may take a little longer to load.

## Notes

- No database, login, tracking, or form submission is used.
- The page is designed for mobile and desktop.
- Google Fonts are loaded from Google Fonts; if unavailable, fallback fonts are used.
