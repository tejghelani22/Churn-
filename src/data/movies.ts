import Papa from 'papaparse';

export interface MediaItem {
  type: 'Movie' | 'TV Show';
  title: string;
  director: string;
  cast: string;
  country: string;
  date_added: string;
  release_year: string;
  rating: string;
  duration: string;
  listed_in: string;
  description: string;
}

export async function loadMediaData(csvContent: string): Promise<MediaItem[]> {
  return new Promise((resolve) => {
    Papa.parse(csvContent, {
      header: true,
      complete: (results) => {
        console.log('CSV parsing complete. Row count:', results.data.length);
        console.log('Sample row:', results.data[0]);
        console.log('Headers:', results.meta.fields);
        
        const data = results.data
          .filter((item: any) => 
            item.title && 
            (item.type === 'Movie' || item.type === 'TV Show')
          ) as MediaItem[];
        
        console.log('Filtered data count:', data.length);
        return resolve(data);
      },
      error: (error: any) => {
        console.error('CSV parsing error:', error);
        resolve([]);
      }
    });
  });
}