export function saveToken(token) {
  localStorage.setItem("medcore_token", token);
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("medcore_token");
}

export function removeToken() {
  localStorage.removeItem("medcore_token");
}

export function isLoggedIn() {
  return !!getToken();
}
