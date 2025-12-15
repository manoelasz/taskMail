import axios from "axios";

const ZOHO_ACCOUNTS_API = "https://accounts.zoho.com";
const ZOHO_MAIL_API = "https://mail.zoho.com/api";

async function getAccessToken() {
  const { data } = await axios.post(
    `${ZOHO_ACCOUNTS_API}/oauth/v2/token`,
    null,
    {
      params: {
        grant_type: "refresh_token",
        client_id: process.env.ZOHO_CLIENT_ID,
        client_secret: process.env.ZOHO_CLIENT_SECRET,
        refresh_token: process.env.ZOHO_REFRESH_TOKEN,
      },
    }
  );

  return data.access_token;
}

async function getAccountId(accessToken: string) {
  const { data } = await axios.get(
    `${ZOHO_MAIL_API}/accounts`,
    {
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
      },
    }
  );

  return data.data[0].accountId;
}

export class ZohoTasksService {
  static async createTask(task: any) {
    const token = await getAccessToken();
    const accountId = await getAccountId(token);

    const response = await axios.post(
      `${ZOHO_MAIL_API}/accounts/${accountId}/tasks`,
      task,
      {
        headers: {
          Authorization: `Zoho-oauthtoken ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data;
  }
}
