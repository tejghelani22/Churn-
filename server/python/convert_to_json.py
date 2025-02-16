import pickle
import json

# Convert similarity matrix
with open('similarity.pkl', 'rb') as f:
    similarity = pickle.load(f)
with open('similarity.json', 'w') as f:
    json.dump(similarity.tolist(), f)

# Convert movie dictionary
with open('movie_dict.pkl', 'rb') as f:
    movies = pickle.load(f)
with open('movie_dict.json', 'w') as f:
    json.dump(movies, f)
