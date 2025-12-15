from flask import Flask, request, jsonify
from flask_cors import CORS
import openai

app = Flask(__name__)
CORS(app)  # This line allows frontend to connect

openai.api_key = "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"

@app.route('/generate', methods=['POST'])
def generate_code():
    data = request.get_json()
    prompt = data.get("prompt", "")
    if not prompt:
        return jsonify({"error": "Prompt is required"}), 400

    try:
        response = openai.Completion.create(
            engine="text-davinci-003",
            prompt=f"Create a responsive website using HTML, CSS, and JS for this idea: {prompt}",
            max_tokens=500,
            temperature=0.7,
        )
        generated_code = response.choices[0].text.strip()
        return jsonify({"code": generated_code})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
