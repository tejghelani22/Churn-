from flask import Flask, request, jsonify
import google.generativeai as genai
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

# Add your Gemini API key here
GEMINI_API_KEY = "AIzaSyCsrgwz3Qg8epTQV665gOx1ePG-GlV1lxk"  # Replace this with your actual API key

# Initialize Gemini AI
genai.configure(api_key=GEMINI_API_KEY)

# Chat with Gemini AI
@app.route('/chat', methods=['POST'])
def chat_with_ai():
    data = request.json
    user_message = data.get("message")
    try:
        model = genai.GenerativeModel("gemini-pro")  # Gemini-Pro model
        response = model.generate_content(user_message)
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"response": f"Oops! Error: {str(e)}"})

if __name__ == '__main__':
    app.run(debug=True)