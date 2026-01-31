export default function SummaryMovie({ total, watched, unwatched }) {
  return (
    <div className="summaryContainer">
      <p>Total Movies: <strong>{total}</strong></p>
      <p>Watched: <strong>{watched}</strong></p>
      <p>Unwatched: <strong>{unwatched}</strong></p>
    </div>
  );
}
