from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

BRAND = "PROPERTY PRO"
SUBTITLE = "PREMIUM REAL ESTATE"
CONTACT = "+91 98765 43210"
CREATOR = "Apurva Kimbhune"
LOGO = "PP"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json() or {}

    property_name = data.get("property_name", "").strip()
    location = data.get("location", "").strip()
    price = data.get("price", "").strip()
    highlights = data.get("highlights", "").strip()

    if not all([property_name, location, price, highlights]):
        return jsonify({
            "success": False,
            "error": "Please fill in all four fields."
        }), 400

    return jsonify({
        "success": True,
        "property_name": property_name,
        "location": location,
        "price": price,
        "highlights": highlights,
        "brand": BRAND,
        "subtitle": SUBTITLE,
        "contact": CONTACT,
        "creator": CREATOR,
        "logo": LOGO
    })


if __name__ == "__main__":
    app.run(debug=True)