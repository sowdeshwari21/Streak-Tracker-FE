// const BASE_URL = "http://localhost:8080/api" || ""; // change to your backend
const BASE_URL = "https://streak-tracker-be-production.up.railway.app/api" // change to your backend

async function apiRequest(url, method = "GET", body = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json"
    }
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(BASE_URL + url, options);
    if (!response.ok) {
      const text = await response.data.text();
      throw new Error(text || "Request failed");
    }
    return await response.json();
  } catch (err) {
    alert(err.message);
    throw err;
  }
}
