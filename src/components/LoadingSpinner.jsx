import { LoaderCircle } from "lucide-react";

function LoadingSpinner({ className = "h-5 w-5" }) {
  return <LoaderCircle className={`${className} animate-spin`} aria-hidden="true" />;
}

export default LoadingSpinner;
