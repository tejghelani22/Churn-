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
from tensorflow.keras.preprocessing.text import Tokenizer
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import nltk
import numpy as np
from tensorflow.keras.preprocessing.sequence import pad_sequences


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

def preprocess_text(text):
    if not isinstance(text, str):
        return str(text)
    tokens = word_tokenize(text.lower())
    filtered_tokens = [lemmatizer.lemmatize(token) for token in tokens if token.isalnum() and token not in stop_words]
    return " ".join(filtered_tokens)

def analyze_sentiment(text):
    if isinstance(text, str):
        scores = analyzer.polarity_scores(text)
        compound_score = scores['compound']
        
        if compound_score >= 0.05:
            return 'Positive', compound_score
        elif compound_score <= -0.05:
            return 'Negative', compound_score
        else:
            return 'Neutral', compound_score
    return 'Neutral', 0.0


def compute_review_weight(text_length, sentiment_score):
    # Normalize text length (assuming max length of 1000 characters)
    length_weight = min(text_length / 1000, 1.0)
    # Combine with sentiment score
    return (length_weight + abs(sentiment_score)) / 2


def assign_churn_label(sentiment, review_weight, sentiment_score):
    if sentiment == 'Negative':
        if review_weight >= 0.6:
            return 1  # Very High churn
        elif review_weight >= 0.4:
            return 0.8  # High churn
        else:
            return 0.6  # Medium churn
    elif sentiment == 'Neutral':
        if sentiment_score < 0:
            return 0.3  # Low churn
        else:
            return 0  # No churn
    else:  # Positive sentiment
        return 0  # No churn

# Preprocessing Pipeline
def preprocess_pipeline(data):
    # Step 1: Remove null values
    data = remove_nulls(data)
    # Step 2: Remove duplicates
    data = remove_duplicates(data, 'Review')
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
    # data['Churn_Binary'] = data['Churn'].apply(lambda x: 1 if x >= 0.5 else 0)
    return data


@app.route('/process', methods=['POST'])
def process_reviews():
    try:
        file = request.files.get('file')
        if not file:
            return jsonify({'error': 'No file provided.'}), 400

        # Read and process CSV
        df = pd.read_csv(file)
        required_columns = {'Review', 'Rating'}
        if not required_columns.issubset(set(df.columns)):
            return jsonify({'error': 'CSV must contain columns: Review, Rating'}), 400

        # Preprocess reviews
        df['Processed_Review'] = df['Review'].apply(preprocess_text)
        
        # Calculate sentiment and scores
        df['Sentiment'], df['Sentiment_Score'] = zip(*df['Processed_Review'].apply(analyze_sentiment))
        
        # Calculate review weights
        df['Review_Weight'] = df.apply(lambda row: compute_review_weight(
            len(row['Processed_Review']), 
            row['Sentiment_Score']
        ), axis=1)
        
        # Assign churn labels
        df['Churn'] = df.apply(lambda row: assign_churn_label(
            row['Sentiment'],
            row['Review_Weight'],
            row['Sentiment_Score']
        ), axis=1)

        # Save processed data
        df.to_csv('processed_reviews.csv', index=False)
        
        return jsonify({'status': 'success', 'data': df.head().to_dict(orient='records')})
    except Exception as e:
        return jsonify({'error': f'Failed to process file: {str(e)}'}), 500

# Path to your .h5 model file
model_path = "my_model_lstm_dense.h5"

# Load the model from the .h5 file
model = load_model(model_path)

@app.route('/apply_model', methods=['POST'])
def apply_model():
    try:
        # Load processed data
        processed_data = pd.read_csv('processed_reviews.csv')
        
        # Model parameters (matching Colab)
        vocab_size = 10000
        max_length = 50
        num_classes = 5  # Matching your Colab model
        
        # Initialize tokenizer
        tokenizer = Tokenizer(num_words=vocab_size)
        tokenizer.fit_on_texts(processed_data['Processed_Review'].astype(str))
        
        # Convert text to sequences
        sequences = tokenizer.texts_to_sequences(processed_data['Processed_Review'].astype(str))
        padded_sequences = pad_sequences(sequences, maxlen=max_length)
        
        # Load and apply model
        model = load_model('my_model_lstm_dense.h5')
        predictions = model.predict(padded_sequences)
        
        # Convert predictions to class labels
        predicted_classes = np.argmax(predictions, axis=1)
        
        # Map predictions to meaningful labels
        class_labels = {
            0: 'No Churn Risk',
            1: 'Low Churn Risk',
            2: 'Medium Churn Risk',
            3: 'High Churn Risk',
            4: 'Very High Churn Risk'
        }
        
        # Add predictions to dataframe
        processed_data['Model_Prediction'] = predicted_classes
        processed_data['Prediction_Label'] = processed_data['Model_Prediction'].map(class_labels)
        
        # Save results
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
        
        # Calculate churn percentage
        churnPercentage = float((negativeReviews / totalReviews)) if totalReviews > 0 else 0

        # Calculate rating distribution
        rating_distribution = results['Rating'].value_counts().sort_index()
        rating_dist = [
            {'rating': int(rating), 'count': int(count)}
            for rating, count in rating_distribution.items()
        ]

        # Calculate sentiment trends over time (last 30 days)
        results['Date'] = pd.to_datetime(results['Date'])
        sentiment_trend = results.set_index('Date').resample('D')['Sentiment_Score'].mean()
        sentiment_trend = sentiment_trend.fillna(method='ffill')
        
        dashboard_data = {
            'positiveReviews': positiveReviews,
            'negativeReviews': negativeReviews,
            'churnPercentage': churnPercentage,
            'factors': [
                {
                    'name': 'Content Quality Issues',
                    'value': float((results['Rating'] <= 2).mean() * 100)
                },
                {
                    'name': 'Platform Performance',
                    'value': float((results['Sentiment'] == 'Negative').mean() * 100)
                },
                {
                    'name': 'Price Value Perception',
                    'value': float((results['Rating'] <= 3).mean() * 100)
                }
            ],
            'ratingDistribution': rating_dist,
            'sentimentTrend': {
                'labels': sentiment_trend.index.strftime('%Y-%m-%d').tolist(),
                'values': sentiment_trend.tolist()
            }
        }
        
        return jsonify({
            'status': 'success',
            'results': [dashboard_data]
        })
    except Exception as e:
        return jsonify({'error': f'Failed to load dashboard: {str(e)}'}), 500


if __name__ == "__main__":
    app.run(debug=True)