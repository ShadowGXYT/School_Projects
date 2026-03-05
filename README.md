# Python Website Starter

A simple website built with:
- Python (`Flask`) for backend routes and API
- HTML for structure
- CSS for styling
- A small amount of JavaScript for interactivity

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Then open `http://127.0.0.1:5000`.

## Project structure

- `app.py`: Flask app and API endpoints
- `templates/index.html`: Main page template
- `static/css/styles.css`: Site styles
- `static/js/script.js`: Theme toggle + async contact form
