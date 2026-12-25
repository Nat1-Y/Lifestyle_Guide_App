const PageProgress = ({ progress }) => {
  if (!progress?.page) return null;
  const percent = progress.pages ? Math.min(100, Math.round((progress.page / progress.pages) * 100)) : null;
  return (
    <div className="mt-3">
      <p className="text-sm text-muted">
        Page {progress.page}
        {percent !== null && ` of ${progress.pages} (${percent}%)`}
      </p>
      {percent !== null && (
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full rounded-full bg-chart" style={{ width: `${percent}%` }} />
        </div>
      )}
    </div>
  );
};

export default PageProgress;
