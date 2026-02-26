const BASE_URL = "https://api.github.com";

export async function getUser(username: string) {
    const response = await fetch(`${BASE_URL}/users/${username}`, {
    headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
    },
    // cache la respuesta cada 60s
    next: { revalidate: 60 },
    })
    if (!response.ok) {
        if (response.status === 404) {
        throw new Error("User not found");
        }

        if (response.status === 403) {
        throw new Error("Rate limit exceeded");
        }

        throw new Error("Failed to fetch GitHub user");
    }
    return response.json();
}


export async function getUserRepos(username: string) {
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?per_page=100`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
      },
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch repositories");
  }

  return response.json();
}
