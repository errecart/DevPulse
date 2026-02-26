import { GitHubUser, GitHubRepo } from "@/types/github";

export function calculateDevPulseScore(user: GitHubUser): number {
  const rawScore =
    user.public_repos * 2 +
    user.followers * 3 +
    user.following * 1;

  return Math.min(Math.floor(rawScore / 10), 100);
}

export function analyzeRepos(repos: GitHubRepo[]) {
  const originalRepos = repos.filter(repo => !repo.fork);

  const totalStars = originalRepos.reduce(
    (acc, repo) => acc + repo.stargazers_count,
    0
  );

  const languageCount: Record<string, number> = {};

  originalRepos.forEach(repo => {
    if (repo.language) {
      languageCount[repo.language] =
        (languageCount[repo.language] || 0) + 1;
    }
  });

const totalReposCount = originalRepos.length;

const sortedLanguages = Object.entries(languageCount)
  .sort((a, b) => b[1] - a[1])
  .map(([name, count]) => ({
    name,
    count,
    percentage: Number(((count / totalReposCount) * 100).toFixed(1)),
  }));

  const topLanguage = sortedLanguages[0]?.name ?? "Unknown";

  const activeRepos = originalRepos.filter(repo => {
    const lastUpdate = new Date(repo.updated_at);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    return lastUpdate > sixMonthsAgo;
  });

  const forkedRepos = repos.filter(repo => repo.fork).length;

  const inactiveRepos = originalRepos.length - activeRepos.length;

  const diversityScore =
    Object.keys(languageCount).length;

  return {
  totalStars,
  topLanguage,
  activeReposCount: activeRepos.length,
  inactiveReposCount: inactiveRepos,
  forkedReposCount: forkedRepos,
  diversityScore,
  totalRepos: originalRepos.length,
  languages: sortedLanguages,
  };
}


type DeveloperLevel = "high" | "medium" | "low";

interface DeveloperClassification {
  title: string;
  description: string;
  level: DeveloperLevel;
}

export function classifyDeveloper({
  activeReposCount,
  totalStars,
  diversityScore,
  totalRepos,
}: {
  activeReposCount: number;
  totalStars: number;
  diversityScore: number;
  totalRepos: number;
}): DeveloperClassification {
  if (activeReposCount >= 5 && totalStars >= 20) {
    return {
      title: "Highly Active Developer",
      description:
        "Consistently maintains repositories and attracts community interest.",
      level: "high",
    };
  }

  if (diversityScore >= 5) {
    return {
      title: "Language Explorer",
      description:
        "Works across multiple technologies demonstrating versatility.",
      level: "medium",
    };
  }

  if (totalRepos >= 5 && totalStars < 10) {
    return {
      title: "Rising Contributor",
      description:
        "Building projects and growing presence in the ecosystem.",
      level: "medium",
    };
  }

  return {
    title: "Casual Maintainer",
    description:
      "Maintains projects at a steady but limited activity level.",
    level: "low",
  };
}