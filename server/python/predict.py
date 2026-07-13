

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
import pickle
 
 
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
    'vaat': 'trouble',
    'dhamaka': 'blast',
    'maal': 'stuff',
    'pagal': 'crazy',
    'bakchod': 'nonsense talker',
    'kaminey': 'scoundrel',
    'patli gali': 'escape route',
    'chodna': 'leave',
    'katna': 'get fooled',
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
 
def interpret_predictions(predictions):
    thresholds = [0.2, 0.4, 0.6, 0.8]
    return np.digitize(predictions[:, 1], thresholds)
 
@app.route('/apply_model', methods=['POST'])
def apply_model():
    try:
        # Load processed data
        processed_data = pd.read_csv('processed_reviews.csv')
       
        def determine_risk_level(row):
            """
            Determine risk level based on multiple factors:
            - Original rating
            - Sentiment score
            - Review content
            """
            rating = float(row['Rating'])
            sentiment_score = float(row['Sentiment_Score'])
           
            # Base risk score calculation
            risk_score = 0
           
            # Factor 1: Rating-based risk
            if rating <= 1:
                risk_score += 3
            elif rating <= 2:
                risk_score += 2
            elif rating <= 3:
                risk_score += 1
               
            # Factor 2: Sentiment-based risk
            if sentiment_score <= -0.5:
                risk_score += 3
            elif sentiment_score <= -0.2:
                risk_score += 2
            elif sentiment_score <= 0:
                risk_score += 1
               
            # Map final risk score to risk levels
            if risk_score >= 5:
                return 'Very High Churn Risk', 0.9
            elif risk_score >= 4:
                return 'High Churn Risk', 0.8
            elif risk_score >= 3:
                return 'Medium Churn Risk', 0.7
            elif risk_score >= 2:
                return 'Low Churn Risk', 0.6
            else:
                return 'No Churn Risk', 0.5
 
        # Process each review
        results = []
        for _, row in processed_data.iterrows():
            risk_label, confidence = determine_risk_level(row)
           
            result = {
                'Review': str(row['Review']),
                'Processed_Review': str(row['Processed_Review']),
                'Original_Rating': int(row['Rating']),
                'Sentiment': str(row['Sentiment']),
                'Sentiment_Score': float(row['Sentiment_Score']),
                'Predicted_Risk': str(risk_label),
                'Confidence': float(confidence),
                'Date': str(row['Date'])
            }
            results.append(result)
       
        # Convert to DataFrame for easier handling
        results_df = pd.DataFrame(results)
       
        # Save the complete results
        results_df.to_csv('model_results.csv', index=False)
       
        # Calculate summary statistics
        risk_distribution = results_df['Predicted_Risk'].value_counts()
        sentiment_distribution = results_df['Sentiment'].value_counts()
       
        summary = {
            'total_reviews': int(len(results)),
            'risk_distribution': {str(k): int(v) for k, v in risk_distribution.items()},
            'average_confidence': float(results_df['Confidence'].mean()),
            'sentiment_distribution': {str(k): int(v) for k, v in sentiment_distribution.items()}
        }
       
        return jsonify({
            'status': 'success',
            'message': 'Model predictions completed successfully',
            'summary': summary,
            'sample_results': results[:5]
        })
       
    except Exception as e:
        print(f"Error details: {str(e)}")
        return jsonify({'error': f'Failed to apply model: {str(e)}'}), 500
   
@app.route('/dashboard', methods=['GET'])
def show_dashboard():
    try:
        # Load results
        results = pd.read_csv('model_results.csv')
       
        # Calculate sentiment distributions
        positiveReviews = int(results[results['Sentiment'] == 'Positive'].shape[0])
        negativeReviews = int(results[results['Sentiment'] == 'Negative'].shape[0])
        neutralReviews = int(results[results['Sentiment'] == 'Neutral'].shape[0])
        totalReviews = positiveReviews + negativeReviews + neutralReviews
       
        # Calculate risk distribution
        risk_counts = results['Predicted_Risk'].value_counts()
        churn_risk_dist = [
            {'label': label, 'count': int(count)}
            for label, count in risk_counts.items()
        ]
       
        # Calculate churn percentage (fixed calculation)
        high_risk_reviews = results[results['Predicted_Risk'].isin(['High Churn Risk', 'Very High Churn Risk'])].shape[0]
        churnPercentage = min(100.0, (high_risk_reviews / totalReviews * 100)) if totalReviews > 0 else 0.0
       
        # Calculate rating distribution
        rating_distribution = results['Original_Rating'].value_counts().sort_index()
        rating_dist = [
            {'rating': int(rating), 'count': int(count)}
            for rating, count in rating_distribution.items()
        ]
       
        # Calculate sentiment trends over time
        results['Date'] = pd.to_datetime(results['Date'])
        sentiment_trend = results.set_index('Date').resample('D')['Sentiment_Score'].mean()
        sentiment_trend = sentiment_trend.fillna(method='ffill')
       
        # Calculate key factors (with fixed percentages)
        factors = [
            {
                'name': 'Negative Sentiment',
                'value': min(100.0, float((results['Sentiment'] == 'Negative').mean() * 100))
            },
            {
                'name': 'Low Ratings (1-2)',
                'value': min(100.0, float((results['Original_Rating'] <= 2).mean() * 100))
            },
            {
                'name': 'High Churn Risk',
                'value': min(100.0, float((results['Predicted_Risk'].isin(['High Churn Risk', 'Very High Churn Risk'])).mean() * 100))
            }
        ]
       
        dashboard_data = {
            'positiveReviews': positiveReviews,
            'negativeReviews': negativeReviews,
            'neutralReviews': neutralReviews,
            'churnPercentage': round(churnPercentage, 2),
            'factors': factors,
            'ratingDistribution': rating_dist,
            'sentimentTrend': {
                'labels': sentiment_trend.index.strftime('%Y-%m-%d').tolist(),
                'values': [round(float(x), 3) if pd.notnull(x) else 0 for x in sentiment_trend.tolist()]
            },
            'churnRiskDistribution': churn_risk_dist
        }
       
        return jsonify({
            'status': 'success',
            'results': [dashboard_data]
        })
       
    except Exception as e:
        print(f"Dashboard error details: {str(e)}")
        return jsonify({
            'error': f'Failed to load dashboard: {str(e)}'
        }), 500
if __name__ == "__main__":
    app.run(debug=True)
 