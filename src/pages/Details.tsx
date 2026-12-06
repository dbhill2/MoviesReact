import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import { API_URL, averageRating, formatDate, formatRunTime, stars } from "../movies";
import type { Movie } from "../movies";

type Result = { id: string; movie?: Movie; error?: string };

export default function MovieDetail() {
  // The :id part of /movies/:id
  const { id = "" } = useParams();
  const [result, setResult] = useState<Result | null>(null);

  // API call: GET /api/movies/{id}
  useEffect(() => {
    let cancelled = false;

    fetch(`${API_URL}/api/movies/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("Movie not found");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((movie: Movie) => {
        if (!cancelled) setResult({ id, movie });
      })
      .catch((err: Error) => {
        if (!cancelled) setResult({ id, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Ignore a result left over from a previous movie
  const current = result?.id === id ? result : null;
  const movie = current?.movie;

  if (!current) {
    return (
      <Container className="py-5 text-center">
        <div className="ss-label mb-3">Movie ID: {id}</div>
        <Spinner animation="border" className="ss-spinner" />
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container className="py-5 text-center">
        <div className="ss-label mb-2">Movie ID: {id}</div>
        <p className="ss-muted mb-4">Couldn't load this movie: {current.error}</p>
        <Link to="/" className="ss-pill">
          Back to Home
        </Link>
      </Container>
    );
  }

  // The API also returns unpublished reviews, so only show published ones
  const reviews = movie.criticReview.filter((r) => r.isPublished);
  const avg = averageRating(reviews);

  return (
    <>
      {/* Hero: poster on a blurred copy of itself */}
      <section className="ss-detail-hero">
        <img src={movie.imageUrl} alt="" className="ss-detail-backdrop" aria-hidden="true" />
        <Container className="position-relative py-5">
          <Link to="/" className="ss-back-link">
            ← All Movies
          </Link>

          <Row className="g-5 align-items-center">
            <Col md={4} lg={3}>
              <img src={movie.imageUrl} alt={`${movie.title} poster`} className="ss-detail-poster" />
            </Col>

            <Col md={8} lg={9}>
              <div className="d-flex flex-wrap align-items-center gap-2">
                <span className="ss-label">{movie.genre?.title}</span>
                {movie.nowPlaying && <span className="ss-flag ss-flag-inline ms-0">Now Playing</span>}
                <span className="ss-id-tag">Movie ID: {id}</span>
              </div>

              <h1 className="ss-detail-title">{movie.title}</h1>

              <div className="ss-detail-facts">
                <div>
                  <span className="ss-label d-block">Released</span>
                  {formatDate(movie.releaseDate)}
                </div>
                <div>
                  <span className="ss-label d-block">Runtime</span>
                  {formatRunTime(movie.runTime)}
                </div>
                <div>
                  <span className="ss-label d-block">Rated</span>
                  {movie.audienceRating?.title}
                </div>
                <div>
                  <span className="ss-label d-block">Critics</span>
                  {avg !== null ? (
                    <>
                      <span className="ss-star">★</span> {avg.toFixed(1)} / 5
                    </>
                  ) : (
                    "Not rated"
                  )}
                </div>
              </div>

              <p className="ss-detail-synopsis">{movie.synopsis?.trim()}</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Critic reviews */}
      <Container className="py-5">
        <h2 className="ss-section-title">Critic Reviews</h2>

        {reviews.length === 0 ? (
          <p className="ss-muted">No critic reviews yet.</p>
        ) : (
          <Row md={2} className="g-4">
            {reviews.map((r) => (
              <Col key={r.id}>
                <article className="ss-review-card">
                  <div className="d-flex justify-content-between align-items-baseline mb-2">
                    <strong>{r.user?.name || "SilverScreen Critic"}</strong>
                    <span className="ss-star" title={`${r.rating} / 5`}>
                      {stars(r.rating)}
                    </span>
                  </div>
                  <p>{r.description}</p>
                  <small className="ss-muted">{new Date(r.createdDate).toLocaleDateString()}</small>
                </article>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </>
  );
}