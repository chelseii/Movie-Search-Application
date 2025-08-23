const API_BASE = 'http://4.237.58.241:3000';

export async function fetchMovies(title = '', year = '', page = 1) {
  const url = new URL(`${API_BASE}/movies/search`);
  if (title) url.searchParams.append('title', title);
  if (year) url.searchParams.append('year', year);
  url.searchParams.append('page', page);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch movies');
  }
  return response.json();
}