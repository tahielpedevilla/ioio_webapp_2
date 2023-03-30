import { getAccessToken, withApiAuthRequired } from "@auth0/nextjs-auth0";
import { BACKEND_URL_BASE } from "config";

export default withApiAuthRequired(async (req, res) => {
  const { accessToken } = await getAccessToken(req, res);
  const response = await fetch(`${BACKEND_URL_BASE}/persons/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`
    }
  });
  const body = await response.json();
  const data = { userData: body, accessToken };

  res.status(200).send(data);
});
