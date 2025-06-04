import { API_CONFIG } from "@/config/api";

const { BASE_URL, ENDPOINTS } = API_CONFIG.MEDIAFLOW;

const getApiKey = () => {
  const apikey = process.env.MEDIAFLOW_API_KEY;
  if (!apikey) {
    throw new Error("MEDIAFLOW_API_KEY is not set");
  }
  return apikey;
};

export async function get_mediaflow_proxy_ip() {
  const proxyURL = new URL(BASE_URL, ENDPOINTS.IP);
  const apikey = getApiKey();
  proxyURL.searchParams.set("api_password", apikey);

  const response = await fetch(proxyURL);
  const data = await response.json();

  return data.ip;
}

export async function encode_mediaflow_proxy_links(links: string[]) {
  const apikey = getApiKey();
  const baseURL = await get_mediaflow_proxy_ip();
  const proxyURL = new URL(baseURL, ENDPOINTS.PROXY);

  return links.map((destination) => {
    const u = new URL(proxyURL);
    u.searchParams.set("api_password", apikey);
    u.searchParams.set("d", destination);
    return u.toString();
  });
}
