import { getUser, getUserRepos } from "@/libs/github";
import { calculateDevPulseScore, analyzeRepos } from "@/libs/metrics";

import Activity from "@/components/Activity";
import LanguageChart from "@/components/LanguageChart";
import ActivityInsights from "@/components/ActivityInsight";
import { classifyDeveloper } from "@/libs/metrics";
import UserCards from "@/components/Cards";
import ClassificationCard from "@/components/ClassificationCard";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    username: string;
  }>;
}

export default async function UserPage({ params }: PageProps) {
  const { username } = await params;
  const user = await getUser(username);

  const score = calculateDevPulseScore(user);
  const repos = await getUserRepos(username);
  const analysis = analyzeRepos(repos);

  const classification = classifyDeveloper({
    activeReposCount: analysis.activeReposCount,
    totalStars: analysis.totalStars,
    diversityScore: analysis.diversityScore,
    totalRepos: analysis.totalRepos,
  });

  return (
    <div className="min-h-screen bg-black">
      <section className="flex items-center justify-center py-4">
        <Link href="../">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-left-dashed mx-4 rounded-md bg-purple-600 pointer"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none" />
              <path d="M5 12h6m3 0h1.5m3 0h.5" />
              <path d="M5 12l4 4" />
              <path d="M5 12l4 -4" />
            </svg>
        </Link>

        <h2 className="text-white text-2xl">
          Github User - <span className=" text-purple-600 hover:text-purple-500 cursor">{user.name ?? user.login}</span>
        </h2>
      </section>
      <div className="flex flex-col items-center justify-center p-4 space-y-6 md:flex-row md:space-y-0 md:space-x-8">
        <div className="flex flex-col items-center w-full max-w-xl space-y-6 md:space-y-0 md:space-x-6 md:flex-row">
          <div className="w-full md:w-1/2">
            <UserCards user={user} score={score} />
          </div>
          <div className="w-full md:w-1/2">
            <LanguageChart data={analysis.languages} />
          </div>
        </div>

        <div className="w-full max-w-xl">
          <section className="my-4">
            <Activity
              totalStars={analysis.totalStars}
              topLanguage={analysis.topLanguage}
              activeReposCount={analysis.activeReposCount}
              totalRepos={analysis.totalRepos}
            />
            <ClassificationCard
              title={classification.title}
              description={classification.description}
              level={classification.level}
            />
          </section>
          <ActivityInsights
            active={analysis.activeReposCount}
            inactive={analysis.inactiveReposCount}
            forks={analysis.forkedReposCount}
            diversity={analysis.diversityScore}
          />
        </div>
      </div>
    </div>
  );
}
