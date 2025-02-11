import type { MediaItem } from './movies';

export const sampleMediaData: MediaItem[] = [
  {
    type: 'Movie',
    title: 'The Shawshank Redemption',
    director: 'Frank Darabont',
    cast: 'Tim Robbins, Morgan Freeman',
    country: 'United States',
    date_added: '2020-01-01',
    release_year: '1994',
    rating: '9.3',
    duration: '142 min',
    listed_in: 'Drama, Crime',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.'
  },
  {
    type: 'Movie',
    title: 'The Godfather',
    director: 'Francis Ford Coppola',
    cast: 'Marlon Brando, Al Pacino',
    country: 'United States',
    date_added: '2020-01-01',
    release_year: '1972',
    rating: '9.2',
    duration: '175 min',
    listed_in: 'Drama, Crime',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.'
  },
  {
    type: 'TV Show',
    title: 'Breaking Bad',
    director: 'Vince Gilligan',
    cast: 'Bryan Cranston, Aaron Paul',
    country: 'United States',
    date_added: '2020-01-01',
    release_year: '2008',
    rating: '9.5',
    duration: '5 Seasons',
    listed_in: 'Drama, Crime, Thriller',
    description: 'A high school chemistry teacher turned methamphetamine manufacturer partners with a former student to secure his family\'s financial future as he battles terminal lung cancer.'
  },
  {
    type: 'TV Show',
    title: 'Stranger Things',
    director: 'The Duffer Brothers',
    cast: 'Millie Bobby Brown, Finn Wolfhard',
    country: 'United States',
    date_added: '2020-01-01',
    release_year: '2016',
    rating: '8.7',
    duration: '4 Seasons',
    listed_in: 'Drama, Fantasy, Horror',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.'
  },
  {
    type: 'Movie',
    title: 'Inception',
    director: 'Christopher Nolan',
    cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt',
    country: 'United States',
    date_added: '2020-01-01',
    release_year: '2010',
    rating: '8.8',
    duration: '148 min',
    listed_in: 'Action, Sci-Fi, Thriller',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.'
  }
];