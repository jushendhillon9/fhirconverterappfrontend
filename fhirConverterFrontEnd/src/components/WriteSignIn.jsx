import React from "react";

// Google ID token for write requests. Kept in memory only; the server verifies it.
export default function WriteSignIn({ token, onToken }) {
  const button = React.useRef(null);

  React.useEffect(() => {
    if (token) return;
    if (!document.getElementById("google-gis")) {
      const script = document.createElement("script");
      script.id = "google-gis";
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      document.body.appendChild(script);
    }
    const timer = setInterval(() => {
      const id = window.google?.accounts?.id;
      if (!id || !button.current) return;
      clearInterval(timer);
      id.initialize({
        client_id: import.meta.env.VITE_APP_CLIENT_ID,
        callback: (response) => onToken(response.credential),
      });
      id.renderButton(button.current, { theme: "outline", size: "large" });
    }, 100);
    return () => clearInterval(timer);
  }, [token, onToken]);

  if (token) {
    return <p className="text-sm text-muted-foreground">Signed in to make changes.</p>;
  }
  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">
        Viewing is open for the demo. Making changes needs an approved Google account.
      </p>
      <div ref={button} />
    </div>
  );
}

export function writeErrorMessage(status, fallback) {
  if (status === 401) return "Please sign in with Google again.";
  if (status === 403) return "Not allowed: this needs an approved account and the demo FHIR store.";
  if (status === 413) return "That file is too large.";
  if (status === 429) return "Request limit reached. Please try again later.";
  return fallback;
}
