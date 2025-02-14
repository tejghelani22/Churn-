from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai

app = Flask(__name__)
CORS(app)

GEMINI_API_KEY = "AIzaSyCsrgwz3Qg8epTQV665gOx1ePG-GlV1lxk"
genai.configure(api_key=GEMINI_API_KEY)

PROMPT_TEMPLATE = """You are a movie and TV show recommendation expert. Format ALL responses exactly like this:

For recommendations, ALWAYS use this format:

Here are the recommendations based on your request:

• **1.Title (Year)**

  - Brief description (1 line only)

  
  - Available on: [Platform]

• **2.Title (Year)**

  - Brief description (1 line only)

  
  - Available on: [Platform]

Rules:
1. Greet the user with a friendly message,or ask a question to engage them.
2. Provide a clear and concise answer to the user's question.
3. ALWAYS use bullet points (•)
4. ALWAYS wrap titles in **bold** using asterisks
5. ALWAYS include year in parentheses
6. ALWAYS use clean line breaks between recommendations
7. Maximum 5 recommendations
8. Keep descriptions short and focused
9. Include available platforms for each recommendation
10. The platform name should be on the next line after the description   
11. Use numbers for listing out title options
12. Be friendly and engaging in your responses
13. Be precise and first go through the users need or question and just respond the needed part 
User Query: {query}

Provide recommendations in the EXACT format shown above."""

def format_response(response_text):
    # Ensure proper line breaks and formatting
    formatted = response_text.strip()
    # Ensure consistent bullet points
    formatted = formatted.replace("- ", "• ")
    return formatted

def get_formatted_response(user_message):
    try:
        model = genai.GenerativeModel("gemini-pro")
        generation_config = {
            "temperature": 0.7,
            "top_p": 0.8,
            "max_output_tokens": 800,
        }
        
        prompt = PROMPT_TEMPLATE.format(query=user_message)
        response = model.generate_content(
            prompt,
            generation_config=generation_config
        )
        
        return format_response(response.text)

    except Exception as e:
        return f"Error: {str(e)}"

@app.route('/chat', methods=['POST'])
def chat_with_ai():
    try:
        data = request.json
        user_message = data.get("message")
        
        if not user_message:
            return jsonify({"response": "Please ask about movies or TV shows."})

        response = get_formatted_response(user_message)
        
        return jsonify({
            "response": response,
            "status": "success"
        })

    except Exception as e:
        return jsonify({
            "response": "Sorry, something went wrong. Please try again.",
            "status": "error"
        }), 500

if __name__ == '__main__':
    app.run(debug=True)