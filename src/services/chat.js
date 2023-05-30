import { BACKEND_URL_BASE } from "config";

export const getMessages = (id1, id2, accessToken, page = 1) => {
  const max = Math.max(id1, id2);
  const min = Math.min(id1, id2);

  return fetch(`${BACKEND_URL_BASE}/posts?thread=persons_${min}_${max}&&page=${page}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
};

export const sendMessage = (formData, accessToken) => {
  return fetch(`${BACKEND_URL_BASE}/posts`, {
    method: "POST",
    body: formData,
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
};
