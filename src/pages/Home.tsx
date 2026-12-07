import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import { Featured, ListItem, MovieTile } from "../components/MovieCards";
import { API_URL, averageRating } from "../movies";
import type { Movie } from "../movies";

const rating = (m: Movie) => averageRating(m.criticReview) ?? 0;
const isRated = (m: Movie) => averageRating(m.criticReview) !== null;

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  

  // Filters live in the URL: /?show=now-playing&genre=Drama&q=star
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const show = params.get("show") ?? ""; // "", "now-playing" or "top-rated"
  const genre = params.get("genre") ?? "";

  // API call: GET /api/movies
  useEffect(() => {
    fetch(`${API_URL}/api/movies`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: Movie[]) => setMovies(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const genres = useMemo(
    () => [...new Set(movies.map((m) => m.genre?.title).filter((g): g is string => !!g))].sort(),
    [movies]
  );

  // Movies for the grid, after search / show / genre filters
  let list = movies.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
  if (genre) list = list.filter((m) => m.genre?.title === genre);
  if (show === "now-playing") list = list.filter((m) => m.nowPlaying);
  if (show === "top-rated") {
    list = list.filter(isRated).sort((a, b) => rating(b) - rating(a));
  } else {
    list = [...list].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  }

  // Front page sections only show when nothing is filtered
  const isFrontPage = !search && !show && !genre;
  const nowPlaying = movies.filter((m) => m.nowPlaying);
  const featured = nowPlaying[0] ?? movies[0]; // Create Function to rotate feautured every n seconds
  const nowPlayingList = nowPlaying.filter((m) => m.id !== featured?.id).slice(0, 5);
  const topRated = movies.filter(isRated).sort((a, b) => rating(b) - rating(a)).slice(0, 5);

  const baseTitle = search
    ? `Results for "${search}"`
    : show === "now-playing"
      ? "Now Playing"
      : show === "top-rated"
        ? "Top Rated"
        : "All Movies";
  const gridTitle = genre ? (baseTitle === "All Movies" ? genre : `${baseTitle} · ${genre}`) : baseTitle;

  function chooseGenre(g: string) {
    const next = new URLSearchParams(params);
    if (g) next.set("genre", g);
    else next.delete("genre");
    setParams(next);
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" className="ss-spinner" />
      </div>
    );
  }

  if (error) {
    return <p className="ss-muted text-center py-5">Couldn't load movies: {error}</p>;
  }

  return (
    <Container className="py-5">
      {isFrontPage && featured && (
        <>
          {/* Three columns: Now Playing | Featured | Top Rated */}
          <Row className="g-5 ss-lead">
            <Col lg={3} className="order-2 order-lg-1">
              <h2 className="ss-section-title">Now Playing</h2>
              {nowPlayingList.length === 0 && <p className="ss-muted">Nothing else is playing right now.</p>}
              {nowPlayingList.map((m) => (
                <ListItem key={m.id} movie={m} label={m.genre?.title} />
              ))}
              {nowPlaying.length > nowPlayingList.length + 1 && (
                <Link to="/?show=now-playing" className="ss-more-link">
                  See all now playing →
                </Link>
              )}
            </Col>

            <Col lg={6} className="order-1 order-lg-2">
              <h2 className="ss-section-title">Featured</h2>
              <Featured movie={featured} />
            </Col>

            <Col lg={3} className="order-3">
              <h2 className="ss-section-title">Top Rated</h2>
              {topRated.length === 0 && <p className="ss-muted">No reviews yet.</p>}
              {topRated.map((m) => (
                <ListItem key={m.id} movie={m} label={`★ ${rating(m).toFixed(1)} · ${m.genre?.title}`} />
              ))}
              {topRated.length > 0 && (
                <Link to="/?show=top-rated" className="ss-more-link">
                  See all top rated →
                </Link>
              )}
            </Col>
          </Row>
        </>
      )}

      {/* Poster grid: loop through the movies */}
      <section>
        <h2 className="ss-section-title">{gridTitle}</h2>

        <div className="ss-chips" role="group" aria-label="Filter by genre">
          <button className={`ss-chip ${genre === "" ? "active" : ""}`} onClick={() => chooseGenre("")}>
            All Genres
          </button>
          {genres.map((g) => (
            <button key={g} className={`ss-chip ${genre === g ? "active" : ""}`} onClick={() => chooseGenre(g)}>
              {g}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <p className="ss-muted">No movies found.</p>
        ) : (
          <Row xs={2} md={3} lg={4} className="g-4 gy-5">
            {list.map((m) => (
              <Col key={m.id}>
                <MovieTile movie={m} />
              </Col>
            ))}
          </Row>
        )}
      </section>
    </Container>
  );
}