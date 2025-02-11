// import { MediaItem } from '../data/movies';

// // Debounce function to limit how often a function is called
// function debounce<T extends (...args: any[]) => any>(
//   func: T,
//   wait: number
// ): (...args: Parameters<T>) => void {
//   let timeout: NodeJS.Timeout;
//   return (...args: Parameters<T>) => {
//     clearTimeout(timeout);
//     timeout = setTimeout(() => func(...args), wait);
//   };
// }

// // Optimized string similarity calculation
// function calculateStringSimilarity(str1: string, str2: string): number {
//   const words1 = new Set(str1.toLowerCase().split(/\s+/).filter(Boolean));
//   const words2 = new Set(str2.toLowerCase().split(/\s+/).filter(Boolean));
  
//   if (words1.size === 0 || words2.size === 0) return 0;
  
//   const intersection = new Set([...words1].filter(x => words2.has(x)));
//   return intersection.size / Math.max(words1.size, words2.size);
// }

// // Memoized item similarity calculation
// const memoizedSimilarity = new Map<string, number>();

// function calculateItemSimilarity(item1: MediaItem, item2: MediaItem): number {
//   const key = `${item1.title}|${item2.title}`;
//   if (memoizedSimilarity.has(key)) {
//     return memoizedSimilarity.get(key)!;
//   }

//   let score = 0;
//   const weights = {
//     director: 0.3,
//     cast: 0.25,
//     listed_in: 0.25,
//     type: 0.1
//   };

//   if (item1.director && item2.director) {
//     score += calculateStringSimilarity(item1.director, item2.director) * weights.director;
//   }
  
//   if (item1.cast && item2.cast) {
//     score += calculateStringSimilarity(item1.cast, item2.cast) * weights.cast;
//   }
  
//   if (item1.listed_in && item2.listed_in) {
//     score += calculateStringSimilarity(item1.listed_in, item2.listed_in) * weights.listed_in;
//   }
  
//   if (item1.type === item2.type) {
//     score += weights.type;
//   }

//   memoizedSimilarity.set(key, score);
//   return score;
// }

// // Optimized search function with indexing
// let searchIndex: Map<string, Set<MediaItem>> | null = null;

// function buildSearchIndex(data: MediaItem[]): void {
//   searchIndex = new Map();
  
//   data.forEach(item => {
//     const terms = new Set([
//       ...item.title.toLowerCase().split(/\s+/),
//       ...item.director.toLowerCase().split(/\s+/),
//       ...item.cast.toLowerCase().split(/\s+/),
//       ...item.description.toLowerCase().split(/\s+/)
//     ]);

//     terms.forEach(term => {
//       if (term.length < 2) return; // Skip very short terms
//       if (!searchIndex!.has(term)) {
//         searchIndex!.set(term, new Set());
//       }
//       searchIndex!.get(term)!.add(item);
//     });
//   });
// }

// export function searchMedia(query: string, data: MediaItem[]): MediaItem[] {
//   if (!query.trim()) return [];
  
//   // Build index if it doesn't exist
//   if (!searchIndex) {
//     buildSearchIndex(data);
//   }

//   const searchTerms = query.toLowerCase().split(/\s+/).filter(term => term.length >= 2);
//   if (searchTerms.length === 0) return [];

//   const results = new Map<MediaItem, number>();
  
//   searchTerms.forEach(term => {
//     searchIndex!.forEach((items, indexTerm) => {
//       if (indexTerm.includes(term)) {
//         items.forEach(item => {
//           results.set(item, (results.get(item) || 0) + 1);
//         });
//       }
//     });
//   });

//   return Array.from(results.entries())
//     .sort((a, b) => b[1] - a[1])
//     .map(([item]) => item)
//     .slice(0, 20); // Limit results to prevent overwhelming the UI
// }

// export function getRecommendations(
//   item: MediaItem,
//   data: MediaItem[],
//   limit: number = 5
// ): MediaItem[] {
//   // Use a more efficient approach for small result sets
//   const topResults = data
//     .filter(other => other.title !== item.title)
//     .map(other => ({
//       item: other,
//       similarity: calculateItemSimilarity(item, other)
//     }))
//     .sort((a, b) => b.similarity - a.similarity)
//     .slice(0, limit)
//     .map(rec => rec.item);

//   return topResults;
// }

// // Clear memoization cache when it gets too large
// export function clearCache(): void {
//   memoizedSimilarity.clear();
//   searchIndex = null;
// }

import { MediaItem } from '../data/movies';

// Debounce function to limit how often a function is called
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Optimized string similarity calculation
function calculateStringSimilarity(str1: string, str2: string): number {
  const words1 = new Set(str1.toLowerCase().split(/\s+/).filter(Boolean));
  const words2 = new Set(str2.toLowerCase().split(/\s+/).filter(Boolean));
  
  if (words1.size === 0 || words2.size === 0) return 0;
  
  const intersection = new Set([...words1].filter(x => words2.has(x)));
  return intersection.size / Math.max(words1.size, words2.size);
}

// Memoized item similarity calculation
const memoizedSimilarity = new Map<string, number>();

function calculateItemSimilarity(item1: MediaItem, item2: MediaItem): number {
  const key = `${item1.title}|${item2.title}`;
  if (memoizedSimilarity.has(key)) {
    return memoizedSimilarity.get(key)!;
  }

  let score = 0;
  const weights = {
    director: 0.3,
    cast: 0.25,
    listed_in: 0.25,
    type: 0.1
  };

  if (item1.director && item2.director) {
    score += calculateStringSimilarity(item1.director, item2.director) * weights.director;
  }
  
  if (item1.cast && item2.cast) {
    score += calculateStringSimilarity(item1.cast, item2.cast) * weights.cast;
  }
  
  if (item1.listed_in && item2.listed_in) {
    score += calculateStringSimilarity(item1.listed_in, item2.listed_in) * weights.listed_in;
  }
  
  if (item1.type === item2.type) {
    score += weights.type;
  }

  memoizedSimilarity.set(key, score);
  return score;
}

// Function to check if a string contains an exact phrase
function containsExactPhrase(text: string, phrase: string): boolean {
  return text.toLowerCase().includes(phrase.toLowerCase());
}

export function searchMedia(query: string, data: MediaItem[]): MediaItem[] {
  if (!query.trim()) return [];

  const searchPhrase = query.toLowerCase().trim();
  const results = new Map<MediaItem, number>();

  // Search through each item for exact phrase matches
  data.forEach(item => {
    let score = 0;
    const fields = {
      cast: item.cast.toLowerCase(),
      director: item.director.toLowerCase(),
      title: item.title.toLowerCase(),
      description: item.description.toLowerCase(),
      listed_in: item.listed_in.toLowerCase()
    };

    // Check for exact phrase matches in each field
    if (containsExactPhrase(fields.cast, searchPhrase)) {
      score += 10; // Highest priority for cast matches
    }
    if (containsExactPhrase(fields.director, searchPhrase)) {
      score += 8; // High priority for director matches
    }
    if (containsExactPhrase(fields.title, searchPhrase)) {
      score += 6; // Medium priority for title matches
    }
    if (containsExactPhrase(fields.description, searchPhrase)) {
      score += 4; // Lower priority for description matches
    }
    if (containsExactPhrase(fields.listed_in, searchPhrase)) {
      score += 2; // Lowest priority for genre matches
    }

    if (score > 0) {
      results.set(item, score);
    }
  });

  // Return only items that match the exact phrase, sorted by relevance
  return Array.from(results.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([item]) => item);
}

export function getRecommendations(
  item: MediaItem,
  data: MediaItem[],
  limit: number = 5
): MediaItem[] {
  const topResults = data
    .filter(other => other.title !== item.title)
    .map(other => ({
      item: other,
      similarity: calculateItemSimilarity(item, other)
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit)
    .map(rec => rec.item);

  return topResults;
}

// Clear memoization cache when it gets too large
export function clearCache(): void {
  memoizedSimilarity.clear();
}