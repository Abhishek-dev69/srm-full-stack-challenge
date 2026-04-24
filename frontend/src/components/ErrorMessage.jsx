function ErrorMessage({ message, statusCode }) {
  if (!message) {
    return null;
  }

  return (
    <div className="feedback-card feedback-card-error" role="alert">
      <div>
        <h3>Request failed</h3>
        <p>{message}</p>
      </div>
      {statusCode ? <span className="feedback-status">HTTP {statusCode}</span> : null}
    </div>
  );
}

export default ErrorMessage;

