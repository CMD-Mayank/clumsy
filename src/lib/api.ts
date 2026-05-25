// Wrapper for proxying OMDB requests through our backend
export async function omdbFetch(params: Record<string, string> = {}) {
  const url = new URL("/api/omdb", window.location.origin);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.append(key, value);
  }

  const response = await fetch(url.toString());
  const data = await response.json();

  if (!response.ok || data.Response === "False") {
    throw new Error(data.Error || "API Request Failed");
  }

  return data;
}

export async function watchmodeAutocomplete(searchValue: string) {
  const url = new URL("/api/watchmode/autocomplete", window.location.origin);
  url.searchParams.append("search_value", searchValue);
  
  const response = await fetch(url.toString());
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || "Watchmode Request Failed");
  }
  
  return data;
}

export async function watchmodeDetails(titleId: string) {
  const url = new URL("/api/watchmode/details", window.location.origin);
  url.searchParams.append("titleId", titleId);
  
  const response = await fetch(url.toString());
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || "Watchmode Details Request Failed");
  }
  
  return data;
}

export function getImageUrl(path: string | null) {
  if (!path || path === "N/A")
    return "https://via.placeholder.com/500x750?text=No+Image";
  return path;
}
