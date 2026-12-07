// Shared settings, types and helpers for the SilverScreen site

export const API_URL = "https://localhost:7010";// Update when azure site is up and running
export const ADMIN_URL =
  "https://nscc-w0440420-movies-agehg4d6eqbkeneq.mexicocentral-01.azurewebsites.net";

// Links shared by the header, slide-out menu and footer
export const NAV_LINKS = [
  { label: "All Movies", show: "" },
  { label: "Now Playing", show: "now-playing" },
  { label: "Top Rated", show: "top-rated" },
];

export type User = {
  name: string;
};

export type CriticReview = {
  id: number;
  movieID: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user?: User | null; // only filled in by GET /api/movies/{id}
};

export type Movie = {
  id: number;
  title: string;
  synopsis: string;
  imageUrl: string;
  runTime: number;
  releaseDate: string; // "2024-05-17"
  nowPlaying: boolean;
  genre: { title: string };
  audienceRating: { title: string };
  criticReview: CriticReview[];
};

// Average critic rating, or null when there are no reviews
export function averageRating(reviews: CriticReview[] | undefined): number | null {
  if (!reviews || reviews.length === 0) return null;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}

// 4.5 -> "★★★★★" (rounded), 3 -> "★★★☆☆"
export function stars(rating: number): string {
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full));
}

export function releaseYear(movie: Movie): string {
  return movie.releaseDate?.substring(0, 4) ?? "";
}

// 135 -> "2h 15m"
export function formatRunTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

// DateOnly arrives as "2024-05-17"; parse it as a local date so it doesn't shift a day
export function formatDate(dateOnly: string): string {
  if (!dateOnly) return "";
  const [y, mo, d] = dateOnly.split("-").map(Number);
  return new Date(y, mo - 1, d).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}