
from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

TRANSLATION_API = "https://api.mymemory.translated.net/get"

SUPPORTED_LANGUAGES = {
    "en", "ml", "hi", "ar", "fr", "de", "es"
}

MAX_BYTES = 500


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():

    try:
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "success": False,
                "message": "Invalid request data."
            }), 400

        text = data.get("text")
        source = data.get("source")
        target = data.get("target")

        if not all(isinstance(value, str)
                   for value in [text, source, target]):
            return jsonify({
                "success": False,
                "message": "Invalid input values."
            }), 400

        text = text.strip()
        source = source.strip()
        target = target.strip()

        if not text:
            return jsonify({
                "success": False,
                "message": "Please enter text to translate."
            }), 400

        if source not in SUPPORTED_LANGUAGES or target not in SUPPORTED_LANGUAGES:
            return jsonify({
                "success": False,
                "message": "Unsupported language selected."
            }), 400

        if source == target:
            return jsonify({
                "success": False,
                "message": "Please select different languages."
            }), 400

        if len(text.encode("utf-8")) > MAX_BYTES:
            return jsonify({
                "success": False,
                "message": "Text exceeds the 500-byte API limit."
            }), 400

        response = requests.get(
            TRANSLATION_API,
            params={
                "q": text,
                "langpair": f"{source}|{target}"
            },
            timeout=20
        )

        response.raise_for_status()

        result = response.json()

        if result.get("responseStatus") != 200:
            return jsonify({
                "success": False,
                "message": result.get(
                    "responseDetails",
                    "Translation failed."
                )
            }), 502

        translated_text = result.get(
            "responseData", {}
        ).get("translatedText", "")

        if not translated_text:
            return jsonify({
                "success": False,
                "message": "No translation received."
            }), 502

        return jsonify({
            "success": True,
            "translatedText": translated_text
        })

    except requests.Timeout:
        return jsonify({
            "success": False,
            "message": "Translation request timed out. Please try again."
        }), 504

    except requests.RequestException:
        return jsonify({
            "success": False,
            "message": "Translation service unavailable. Please try again."
        }), 502

    except (ValueError, TypeError, AttributeError):
        return jsonify({
            "success": False,
            "message": "Invalid translation response."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
