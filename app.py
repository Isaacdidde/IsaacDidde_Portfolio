from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/password-manager")
def password_manager():
    return render_template("password_manager.html")

@app.route("/home-lab")
def home_lab():
    return render_template("homelab.html")


if __name__ == "__main__":
    app.run(debug=True)
