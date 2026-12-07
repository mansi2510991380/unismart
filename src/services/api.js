import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000,
});

const FALLBACK_ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'End-Semester Practical Viva Schedule Released',
    body: 'Department of CSE has published the practical evaluation slots for Front End Engineering-II and Operating Systems.',
    category: 'Academic',
  },
  {
    id: 2,
    title: '75% Attendance Review Checkpoint',
    body: 'Students below 75% attendance in any core subject should meet their faculty advisor before Friday.',
    category: 'Attendance',
  },
  {
    id: 3,
    title: 'Smart Campus Hackathon Registrations Open',
    body: 'Submit your React & AI prototype team details at the Innovation Cell before next Wednesday.',
    category: 'Campus',
  },
];

/**
 * Fetches live campus announcements from REST API with graceful fallback data
 * so the portal remains 100% usable offline or in demo mode.
 */
export async function fetchCampusAnnouncements() {
  try {
    const response = await apiClient.get('/posts?_limit=3');
    const categories = ['Academic', 'Attendance', 'Campus'];
    return response.data.map((item, idx) => ({
      id: item.id,
      title: item.title.charAt(0).toUpperCase() + item.title.slice(1),
      body: item.body,
      category: categories[idx % categories.length],
    }));
  } catch {
    return FALLBACK_ANNOUNCEMENTS;
  }
}

export async function fetchStudyQuote() {
  try {
    const res = await fetch('https://dummyjson.com/quotes/random');
    if (!res.ok) throw new Error('Quote fetch failed');
    const data = await res.json();
    return { quote: data.quote, author: data.author };
  } catch {
    return {
      quote: 'Success is the sum of small efforts, repeated day in and day out.',
      author: 'Robert Collier',
    };
  }
}
