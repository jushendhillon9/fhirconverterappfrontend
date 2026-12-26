// Backend origin. Set VITE_API_BASE_URL at build time to point elsewhere.
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://fhirconverterbackend-46baa901ea5d.herokuapp.com";
