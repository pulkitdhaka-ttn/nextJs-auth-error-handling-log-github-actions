'use client'; // Error boundaries must be Client Components

export default function GlobalError({ error, reset }) {
  const handleTryAgain = () => {
    reset();
    // reset() alone often doesn't trigger a visible update in global-error.
    // Full reload guarantees the app restarts and the user sees a fresh page.
    window.location.reload();
  };

  return (
    // global-error must include html and body tags
    <html lang="en">
      <body>
        <h2>Something went wrong!</h2>
        {error?.message && <p>{error.message}</p>}
        <button type="button" onClick={handleTryAgain}>
          Try again
        </button>
      </body>
    </html>
  );
}