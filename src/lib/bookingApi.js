const API_URL = "https://backend-eksamen-mp-vv.onrender.com";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(
      `API request failed (${response.status}).`
    );
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();

  return text ? JSON.parse(text) : null;
}

export function getEvents(signal) {
  return request("/events", { signal });
}

export function getEventReservations(eventId, signal) {
  return request(
    `/reservations?eventId=${encodeURIComponent(eventId)}`,
    { signal }
  );
}

export function createReservation(reservation) {
  return request("/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reservation),
  });
}

export function deleteReservation(reservationId) {
  return request(
    `/reservations/${encodeURIComponent(reservationId)}`,
    {
      method: "DELETE",
    }
  );
}