from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from tensorflow.keras.models import load_model
from google_play_scraper import reviews_all
import pandas as pd
import re
from datetime import datetime
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import nltk
import numpy as np

# Download required NLTK data
nltk.download('stopwords')
nltk.download('wordnet')
nltk.download('punkt')
nltk.download('punkt_tab')

app = Flask(__name__)
CORS(app)  # Enable CORS

# Preloaded data and utilities
stop_words = set(stopwords.words('english'))
lemmatizer = WordNetLemmatizer()
analyzer = SentimentIntensityAnalyzer()

# Step 1: Remove duplicates
def remove_duplicates(df, column):
    return df.drop_duplicates(subset=[column])

# Step 2: Remove null values
def remove_nulls(df):
    return df.dropna()

# Step 3: Replace Hindi slang
hindi_slang_dict = {
    'mast': 'awesome',
    'bakwas': 'nonsense',
    'ganda': 'bad',
    'jhakas': 'cool',
    'faltu': 'useless',
    'achha': 'good',
    'paka': 'annoying',
    'kadak': 'strong',
    'chalu': 'clever',
    'timepass': 'waste of time',
    'jhadoo': 'boring',
    'fadu': 'amazing',
    'yaar': 'friend',
    'bindaas': 'carefree',
    'bevakoof': 'foolish',
    'chindi': 'cheap',
    'jugaadu': 'resourceful',
    'lafda': 'problem',
    'ghatiya': 'low-quality',
    'chakachak': 'neat',
    'dhansu': 'stylish',
    'chill': 'relax',
    'dabba': 'box',
    'tharki': 'perverted',
    'jhantu': 'idiot',
    'bhaari': 'awesome',
    'matlab': 'meaning',
    'bhai': 'brother',
    'kya': 'what',
    'kaam': 'work',
    'scene': 'situation',
    'setting': 'arrangement',
    'jaldi': 'quickly',
    'vaat': 'trouble',
    'dhamaka': 'blast',
    'maal': 'stuff',
    'pagal': 'crazy',
    'bakchod': 'nonsense talker',
    'kaminey': 'scoundrel',
    'patli gali': 'escape route',
    'chodna': 'leave',
    'katna': 'get fooled',
    'bhasad': 'chaos',
    'ulta': 'reverse',
    'vella': 'idle',
    'gali': 'abuse',
    'lodu': 'idiot',
    'chutiya': 'fool',
    'bakaiti': 'boasting',
    'bhak': 'nonsense',
    'paisa vasool': 'worth the money',
    'jhool': 'error',
    'theek hai': 'alright',
    'jaldi karo': 'hurry up',
    'toh': 'so',
    'gaandu': 'stupid',
    'jhota': 'fake',
    'kat gaya': 'cheated',
    'lalloo': 'fool',
    'nakli': 'fake',
    'sahi': 'right',
    'khatam': 'finished',
    'samajh': 'understanding',
    'bhaiya': 'brother',
    'behen': 'sister',
    'dikhawa': 'show-off',
    'shandar': 'amazing',
    'kuchh bhi': 'anything',
    'dheela': 'lazy',
    'khatarnak': 'dangerous',
    'mast hai': 'it’s awesome',
    'khilao': 'feed',
    'majak': 'joke',
    'khoon': 'blood',
    'band karo': 'stop it',
    'saala': 'brother-in-law (used as slang)',
    'badtameez': 'rude',
    'bevda': 'drunkard',
    'phaltu': 'useless',
    'jhol': 'scam',
    'kharab': 'bad',
    'sasta': 'cheap',
    'tight': 'drunk',
    'bakwas karna': 'talk nonsense',
    'halka': 'lightweight',
    'feku': 'boaster',
    'matlabi': 'selfish',
    'aalsi': 'lazy',
    'jhalla': 'crazy person',
    'vaat lag gayi': 'in trouble',
    'chakachak': 'spotless',
    'bina matlab': 'without reason',
    'bhadiya': 'nice',
    'set hai': 'all good',
    'bawli': 'crazy girl'
}

def replace_hindi_slang(text):
    if isinstance(text, str):
        for slang, english_word in hindi_slang_dict.items():
            text = text.replace(slang, english_word)
        return text
    return ""

# Step 4: Remove emojis
def remove_emoji(text):
    if isinstance(text, str):
        emoji_pattern = re.compile("[" 
                                   u"\U0001F600-\U0001F64F"  # emoticons
                                   u"\U0001F300-\U0001F5FF"  # symbols & pictographs
                                   u"\U0001F680-\U0001F6FF"  # transport & map symbols
                                   u"\U0001F1E0-\U0001F1FF"  # flags (iOS)
                                   u"\U00002702-\U000027B0"  # miscellaneous symbols
                                   u"\U000024C2-\U0001F251"  # currency symbols
                                   "]+", flags=re.UNICODE)
        return emoji_pattern.sub(r'', text)
    return ""

# Step 5: Preprocess text
def preprocess_text(text):
    if not isinstance(text, str):
        return str(text)  # Convert non-string values to string
    tokens = word_tokenize(text.lower())
    filtered_tokens = [lemmatizer.lemmatize(token) for token in tokens if token.isalnum() and token not in stop_words]
    return " ".join(filtered_tokens)

# Step 6: Sentiment analysis
def analyze_sentiment(review, rating):
    if isinstance(review, str):
        scores = analyzer.polarity_scores(review)
        compound_score = scores['compound']
        if rating >= 4:
            sentiment = 'Positive' if compound_score >= 0.05 else 'Neutral'
        elif rating <= 2:
            sentiment = 'Negative' if compound_score <= -0.05 else 'Neutral'
        else:
            if compound_score >= 0.05:
                sentiment = 'Positive'
            elif compound_score <= -0.05:
                sentiment = 'Negative'
            else:
                sentiment = 'Neutral'
        return compound_score, sentiment
    return 0.0, 'Neutral'

# Step 7: Calculate review weight
def compute_review_weight(row):
    length_weight = min(len(row['Processed_Review']), 500) / 500
    days_old = (datetime.now() - datetime.strptime(row['Date'], '%Y-%m-%d %H:%M:%S')).days
    recency_weight = max(0, 1 - days_old / 365)
    rating_weight = row['Rating'] / 5
    return length_weight * 0.4 + recency_weight * 0.4 + rating_weight * 0.2

# Step 8: Assign churn label
def assign_churn_label(row):
    if row['Sentiment'] == 'Negative':
        return 1 if row['Review_Weight'] >= 0.5 else 0.5
    elif row['Sentiment'] == 'Neutral':
        return 0.5 if row['Sentiment_Score'] < 0 else 0
    return 0

# Preprocessing Pipeline
def preprocess_pipeline(data):
    # Step 1: Remove duplicates
    data = remove_duplicates(data, 'Review')
    # Step 2: Remove null values
    data = remove_nulls(data)
    # Step 3: Replace Hindi slang
    data['Processed_Review'] = data['Review'].apply(replace_hindi_slang)
    # Step 4: Remove emojis
    data['Processed_Review'] = data['Processed_Review'].apply(remove_emoji)
    # Step 5: Preprocess text
    data['Processed_Review'] = data['Processed_Review'].apply(preprocess_text)
    # Step 6: Sentiment analysis
    data['Sentiment_Score'], data['Sentiment'] = zip(
        *data.apply(lambda row: analyze_sentiment(row['Processed_Review'], row['Rating']), axis=1)
    )
    # Step 7: Calculate review weight
    data['Review_Weight'] = data.apply(compute_review_weight, axis=1)
    # Step 8: Assign churn label
    data['Churn'] = data.apply(assign_churn_label, axis=1)
    data['Churn_Binary'] = data['Churn'].apply(lambda x: 1 if x >= 0.5 else 0)
    return data


@app.route('/process', methods=['POST'])
def process_reviews():
    try:
        file = request.files.get('file')
        if not file:
            return jsonify({'error': 'No file provided.'}), 400

        # Save and read CSV file
        file.save('uploaded_reviews.csv')
        df = pd.read_csv('uploaded_reviews.csv')

        # Validate columns
        required_columns = {'Review', 'Rating', 'Date'}
        if not required_columns.issubset(set(df.columns)):
            return jsonify({'error': 'CSV must contain columns: Review, Rating, Date'}), 400

        # Process the data
        processed_data = preprocess_pipeline(df)

        # Save processed data (optional)
        processed_data.to_csv('processed_reviews.csv', index=False)

        # Return processed data as JSON
        return jsonify({'status': 'success', 'data': processed_data.head().to_dict(orient='records')})
    except Exception as e:
        return jsonify({'error': f'Failed to process file: {str(e)}'}), 500


# # Main function to process new data
# def process_new_data(file_path):
#     new_data = pd.read_csv(file_path)
#     processed_data = preprocess_pipeline(new_data)
#     processed_data.to_csv('processed_reviews_with_wss.csv', index=False)
#     return processed_data



# Path to your .h5 model file
model_path = "model_birnn_lstm.h5"

# Load the model from the .h5 file
model = load_model(model_path)

@app.route('/apply_model', methods=['POST'])
def apply_model():
    try:
        # Load processed CSV
        processed_data = pd.read_csv('processed_reviews.csv')
        
        # Convert text features to numerical using TF-IDF or word embeddings
        from sklearn.feature_extraction.text import TfidfVectorizer
        
        # Process text features
        vectorizer = TfidfVectorizer(max_features=1000)
        text_features = vectorizer.fit_transform(processed_data['Processed_Review'].astype(str))
        
        # Convert to dense array and combine with other numerical features
        X = np.hstack([
            text_features.toarray(),
            processed_data[['Rating', 'Sentiment_Score', 'Review_Weight']].astype(float).values
        ])
        
        # Apply the model
        predictions = model.predict(X)
        processed_data['Model_Prediction'] = predictions
        
        # Save the updated file
        processed_data.to_csv('model_results.csv', index=False)
        
        return jsonify({
            'status': 'success',
            'message': 'Model applied successfully.',
            'data': processed_data.head().to_dict(orient='records')
        })
    except Exception as e:
        return jsonify({'error': f'Failed to apply model: {str(e)}'}), 500




@app.route('/dashboard', methods=['GET'])
def show_dashboard():
    try:
        # Load results
        results = pd.read_csv('model_results.csv')
        
        # Calculate dashboard metrics
        positiveReviews = int(results[results['Sentiment'] == 'Positive'].shape[0])
        negativeReviews = int(results[results['Sentiment'] == 'Negative'].shape[0])
        totalReviews = positiveReviews + negativeReviews
        
        # Logging the values for debugging
        print(f"Positive Reviews: {positiveReviews}, Negative Reviews: {negativeReviews}, Total Reviews: {totalReviews}")
        
        churnPercentage = float((negativeReviews / totalReviews)) if totalReviews > 0 else 0

        dashboard_data = {
            'positiveReviews': positiveReviews,
            'negativeReviews': negativeReviews,
            'churnPercentage': churnPercentage,
            'factors': [
                {
                    'name': 'Low Rating',
                    'value': float((results['Rating'] <= 2).mean() * 100)
                },
                {
                    'name': 'Negative Sentiment',
                    'value': float((results['Sentiment'] == 'Negative').mean() * 100)
                },
                {
                    'name': 'High Review Weight',
                    'value': float((results['Review_Weight'] > 0.7).mean() * 100)
                }
            ]
        }
        
        return jsonify({
            'status': 'success',
            'results': [dashboard_data]
        })
    except Exception as e:
        return jsonify({'error': f'Failed to load dashboard: {str(e)}'}), 500



if __name__ == "__main__":  
    app.run(debug=True)
