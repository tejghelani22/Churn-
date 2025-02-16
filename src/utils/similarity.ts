interface MovieFeatures {
  id: number;
  title: string;
  overview: string;
  genres: string[];
  director: string;
  cast: string[];
  crew: string[];
  keywords: string[];
}

function tokenize(text: string): string[] {
  return text.toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 2);
}

function calculateTF(terms: string[], document: string[]): Map<string, number> {
  const tf = new Map<string, number>();
  terms.forEach(term => {
    tf.set(term, document.filter(word => word === term).length / document.length);
  });
  return tf;
}

function calculateIDF(terms: string[], documents: string[][]): Map<string, number> {
  const idf = new Map<string, number>();
  const N = documents.length;

  terms.forEach(term => {
    const documentsWithTerm = documents.filter(doc => 
      doc.some(word => word === term)
    ).length;
    idf.set(term, Math.log(N / (1 + documentsWithTerm)));
  });

  return idf;
}

function calculateTFIDF(document: string[], terms: string[], idf: Map<string, number>): number[] {
  const tf = calculateTF(terms, document);
  return terms.map(term => (tf.get(term) || 0) * (idf.get(term) || 0));
}

function cosineSimilarity(vec1: number[], vec2: number[]): number {
  if (vec1.length !== vec2.length) return 0;
  
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;
  
  for (let i = 0; i < vec1.length; i++) {
    dotProduct += vec1[i] * vec2[i];
    norm1 += vec1[i] * vec1[i];
    norm2 += vec2[i] * vec2[i];
  }
  
  if (norm1 === 0 || norm2 === 0) return 0;
  return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
}

function calculateMovieSimilarity(movie1: MovieFeatures, movie2: MovieFeatures): number {
  // Combine all text features
  const doc1 = [
    ...tokenize(movie1.title),
    ...tokenize(movie1.overview),
    ...movie1.genres.flatMap(g => tokenize(g)),
    ...tokenize(movie1.director),
    ...movie1.cast.flatMap(c => tokenize(c)),
    ...movie1.crew.flatMap(c => tokenize(c)),
    ...movie1.keywords.flatMap(k => tokenize(k))
  ];

  const doc2 = [
    ...tokenize(movie2.title),
    ...tokenize(movie2.overview),
    ...movie2.genres.flatMap(g => tokenize(g)),
    ...tokenize(movie2.director),
    ...movie2.cast.flatMap(c => tokenize(c)),
    ...movie2.crew.flatMap(c => tokenize(c)),
    ...movie2.keywords.flatMap(k => tokenize(k))
  ];

  // Get unique terms from both documents
  const terms = Array.from(new Set([...doc1, ...doc2]));

  // Calculate IDF using both documents
  const idf = calculateIDF(terms, [doc1, doc2]);

  // Calculate TF-IDF vectors
  const vector1 = calculateTFIDF(doc1, terms, idf);
  const vector2 = calculateTFIDF(doc2, terms, idf);

  // Calculate cosine similarity
  return cosineSimilarity(vector1, vector2);
}

export function extractMovieFeatures(movie: any): MovieFeatures {
  return {
    id: movie.id,
    title: movie.title || '',
    overview: movie.overview || '',
    genres: (movie.genres || []).map((g: any) => g.name),
    director: movie.credits?.crew?.find((c: any) => c.job === 'Director')?.name || '',
    cast: (movie.credits?.cast || []).slice(0, 10).map((c: any) => c.name),
    crew: (movie.credits?.crew || []).slice(0, 10).map((c: any) => `${c.name} ${c.job}`),
    keywords: []
  };
}

export async function getRecommendationsWithSimilarity(
  selectedMovie: any,
  tmdbApiKey: string
): Promise<any[]> {
  try {
    // First get TMDB recommendations as a starting point
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${selectedMovie.id}/recommendations?api_key=${tmdbApiKey}&language=en-US&page=1`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch recommendations');
    }
    
    const data = await response.json();
    const recommendedMovies = data.results;
    
    // Fetch full details for each recommended movie
    const moviesWithDetails = await Promise.all(
      recommendedMovies.map(async (movie: any) => {
        const [detailsResponse, creditsResponse] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/${movie.id}?api_key=${tmdbApiKey}&language=en-US`),
          fetch(`https://api.themoviedb.org/3/movie/${movie.id}/credits?api_key=${tmdbApiKey}`)
        ]);
        
        const details = await detailsResponse.json();
        const credits = await creditsResponse.json();
        
        return {
          ...details,
          credits
        };
      })
    );
    
    // Extract features and calculate similarity scores
    const selectedMovieFeatures = extractMovieFeatures(selectedMovie);
    
    const moviesWithSimilarity = moviesWithDetails.map(movie => ({
      ...movie,
      similarityScore: calculateMovieSimilarity(
        selectedMovieFeatures,
        extractMovieFeatures(movie)
      )
    }));
    
    // Sort by similarity score
    return moviesWithSimilarity.sort((a, b) => b.similarityScore - a.similarityScore);
  } catch (error) {
    console.error('Error in getRecommendationsWithSimilarity:', error);
    throw error;
  }
}