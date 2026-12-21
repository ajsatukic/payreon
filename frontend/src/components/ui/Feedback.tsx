export function Feedback({
  loading,
  error,
  notice,
}: {
  loading?: boolean;
  error?: string;
  notice?: string;
}) {
  return (
    <>
      {error && (
        <div role="alert" className="error">
          {error}
        </div> 
      )}
      {notice && (
        <div role="status" className="notice">
          {notice}
        </div>
      )}
      {loading && (
        <div role="status" aria-label="Učitavanje" className="progress" />
      )}
    </>
  );
}
