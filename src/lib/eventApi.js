// === API BASE URL ===

export const baseUrl =
  "https://backend-eksamen-mp-vv.onrender.com";



export async function getEventById(id) {
  const response = await fetch(`${baseUrl}/events/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Kunne ikke hente eventet");
  }

  return response.json();
}