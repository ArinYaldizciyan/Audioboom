import { API_CONFIG } from "@/config/api";
import { basename, extname } from "path";

const { getBaseUrl, ENDPOINTS } = API_CONFIG.MEDIAFLOW;

/* -------------------------------------------------------------------------- */
/*  Content-Type helper                                                       */
/* -------------------------------------------------------------------------- */

const CONTENT_TYPE_HEADERS_MAPPING: Record<string, string> = {
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".mkv": "video/x-matroska",
  ".flac": "audio/flac",
  ".wav": "audio/wav",
  ".mov": "video/quicktime",
  ".pdf": "application/pdf",
  // add more as needed …
};

const getApiKey = () => {
  const apikey = process.env.MEDIAFLOW_API_KEY;
  if (!apikey) {
    throw new Error("MEDIAFLOW_API_KEY is not set");
  }
  return apikey;
};

const GetBaseUrl = () => {
  const baseUrl = getBaseUrl();
  if (!baseUrl) {
    throw new Error("BASE_URL is not set");
  }
  return baseUrl;
};

export async function get_mediaflow_proxy_ip() {
  const proxyURL = new URL(GetBaseUrl(), ENDPOINTS.IP);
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

export async function applyMediaflowProxyToLinks(links: string[]) {
  const proxy_links = links.map((link) => {
    return applyMediaflowProxyIfNeeded(link);
  });
  return proxy_links;
}

export function applyMediaflowProxyIfNeeded(videoUrl: string): string {
  const apikey = getApiKey();
  // Build the “response” headers we want the proxy to inject
  const responseHeaders: Record<string, string> = {
    "Content-Disposition": `attachment; filename="${decodeURIComponent(
      basename(videoUrl)
    )}"`,
  };

  const ext = extname(videoUrl).toLowerCase();
  const contentType = CONTENT_TYPE_HEADERS_MAPPING[ext];
  if (contentType) {
    responseHeaders["Content-Type"] = contentType;
  }

  return encodeMediaflowProxyUrl({
    mediaflowProxyUrl: GetBaseUrl(),
    endpoint: "/proxy/stream",
    destinationUrl: videoUrl,
    queryParams: { api_password: apikey },
    responseHeaders,
  });
}

export function encodeMediaflowProxyUrl(opts: {
  mediaflowProxyUrl: string;
  endpoint: string;
  destinationUrl?: string;
  queryParams?: Record<string, string>;
  requestHeaders?: Record<string, string>;
  responseHeaders?: Record<string, string>;
}): string {
  const {
    mediaflowProxyUrl,
    endpoint,
    destinationUrl,
    queryParams = {},
    requestHeaders,
    responseHeaders,
  } = opts;

  // ------------------------------------------------------------------
  // 1. assemble the query object
  // ------------------------------------------------------------------
  if (destinationUrl) {
    queryParams["d"] = destinationUrl;
  }

  if (requestHeaders) {
    for (const [key, value] of Object.entries(requestHeaders)) {
      queryParams[`h_${key}`] = value;
    }
  }

  if (responseHeaders) {
    for (const [key, value] of Object.entries(responseHeaders)) {
      queryParams[`r_${key}`] = value;
    }
  }

  // ------------------------------------------------------------------
  // 2. stringify with URLSearchParams (does proper encoding)
  // ------------------------------------------------------------------
  const search = new URLSearchParams(queryParams).toString();

  // ------------------------------------------------------------------
  // 3. build the final URL
  // ------------------------------------------------------------------
  const base = new URL(endpoint, mediaflowProxyUrl); // handles trailing slashes
  base.search = search;

  return base.toString();
}
