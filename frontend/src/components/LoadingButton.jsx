function LoadingButton({ isLoading, children, ...props }) {
  return (
    <button {...props} disabled={isLoading || props.disabled} className={`button ${props.className || ""}`.trim()}>
      {isLoading ? "Processing..." : children}
    </button>
  );
}

export default LoadingButton;

