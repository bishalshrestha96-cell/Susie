from flask import Flask, render_template

app = Flask(__name__)

# Personalise these values here. The rest of the website reads them automatically.
HER_NAME = "Susie"
YOUR_NAME = "Someone who thinks you're pretty wonderful"

@app.get("/")
def home():
    return render_template("index.html", her_name=HER_NAME, your_name=YOUR_NAME)

@app.get("/health")
def health():
    return {"status": "ok"}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
