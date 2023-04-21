import { BACKEND_URL_BASE } from "config";

export const getUserData = (userUuid) => {
  return fetch(`${BACKEND_URL_BASE}/public_persons/${userUuid}`, {
    headers: {
      Authorization: "Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IlFUQXlPRVV5TXprMU5FTTRRa00zUTBKRVJEVkVPRU0xTUVWRFFrRTRRVEUwUkRNM056WTJOQSJ9.eyJpc3MiOiJodHRwczovL2lvaW8uYXV0aDAuY29tLyIsInN1YiI6Imdvb2dsZS1vYXV0aDJ8MTAxNDI5NDU3NjY0OTgyMDkzMTIzIiwiYXVkIjpbImh0dHBzOi8vaW9pby5hdXRoMC5jb20vYXBpL3YyLyIsImh0dHBzOi8vaW9pby5hdXRoMC5jb20vdXNlcmluZm8iXSwiaWF0IjoxNjc5MzMxMjA4LCJleHAiOjE2ODE5MjMyMDgsImF6cCI6InJEN0FrUEpxSEw4VXJzWVo5a3NGUUZZNWNsMFZQazVmIiwic2NvcGUiOiJvcGVuaWQgcHJvZmlsZSBlbWFpbCJ9.RqZ_kNcGPSC5tFQIZuv3BaFdhmHdK0K3daWOo7OnZz9wIjNVz7ekyjk40UKEkuRE6axyuXzKnaguWhFegTBgAsxC6nmsgC3XmsCPDiMSMnnHJ8jeSJZpTjDcHT03zigUgXgSs9rp0bPbDQ9ST2czqdaMypk3TT8DLlLCHlHW3DcWsZaw-Bp6WwAyvJscuRO-dVLDOsEZdCmDqw7nTylOhW2LbNl2l5GMjSC9tTl8hlJFYWN8TMa_V-Vc5bubvX5WECsuShzXK96aV9SIBZbbp2AsvOze6FFPIoLe9JVl6ZCWzIvSYrhhY3yTT5qPm5wX9EeiyaDQDzxXL7d7VxGCFw"
    }
  }).then((response) =>
    response.json()
  );
};

export const getUserDocuments = (userUuid) => {
  return fetch(`${BACKEND_URL_BASE}/documents?owner__uuid=${userUuid}`).then((response) =>
    response.json()
  );
};

export const getUserReviews = (userId) => {
  return fetch(`${BACKEND_URL_BASE}/reviews?target=person_${userId}&page=1`).then((response) =>
    response.json()
  );
};

export const getUserReviewsAverage = (userId) => {
  return fetch(`${BACKEND_URL_BASE}/reviews/average?target=person_${userId}`).then((response) =>
    response.json()
  );
};

export const getUserReviewsCout = (userId) => {
  return fetch(`${BACKEND_URL_BASE}/reviews/count?target=person_${userId}`).then((response) =>
    response.json()
  );
};
