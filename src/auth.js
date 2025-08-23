const BASE_URL = "http://4.237.58.241:3000";

// Not very DRY, but readable
async function postData(endpoint, payload) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const msg = await res.text();
      throw new Error(msg || "Something went wrong");
    }

    return await res.json();
  } catch (e) {
    console.error("postData error:", e.message);
    throw e;
  }
}

export async function register(email, password) {
  if (!email || !password) {
    throw new Error("Missing fields");
  }
  return await postData("/user/register", { email, password });
}

export async function login(email, password) {
  if (!email || !password) {
    throw new Error("Missing fields");
  }
  return await postData("/user/login", { email, password });
}

export async function fetchWithAuth(endpoint, opts = {}) {
  let token = localStorage.getItem("bearer");
  const headers = {
    ...(opts.headers || {}),
    Authorization: `Bearer ${token}`
  };

  let resp = await fetch(`${BASE_URL}${endpoint}`, {
    ...opts,
    headers
  });

  if (resp.status === 401) {
    // try to refresh
    const refresh = localStorage.getItem("refresh");

    const r = await fetch(`${BASE_URL}/user/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ refreshToken: refresh })
    });

    if (!r.ok) {
      localStorage.clear();
      throw new Error("Session timed out");
    }

    const fresh = await r.json();
    localStorage.setItem("bearer", fresh.bearerToken.token);
    localStorage.setItem("refresh", fresh.refreshToken.token);

    headers.Authorization = `Bearer ${fresh.bearerToken.token}`;
    resp = await fetch(`${BASE_URL}${endpoint}`, {
      ...opts,
      headers
    });
  }

  if (!resp.ok) {
    const msg = await resp.text();
    throw new Error(msg || "Request error");
  }

  return resp.json();
}
