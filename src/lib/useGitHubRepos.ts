import { useEffect, useState } from 'react';
import {
  PROFILE,
  PublicRepo,
  VERIFIED_GITHUB_REPOS_FALLBACK,
} from '../data/portfolio';

export function useGitHubRepos() {
  const [repos, setRepos] = useState<PublicRepo[]>(VERIFIED_GITHUB_REPOS_FALLBACK);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.socials.githubUsername}/repos?per_page=20&sort=updated`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data: PublicRepo[] = await res.json();
        if (active && Array.isArray(data) && data.length > 0) {
          setRepos(
            data.map((r) => ({
              name: r.name,
              html_url: r.html_url,
              description: r.description,
              language: r.language,
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              updated_at: r.updated_at,
              homepage: r.homepage,
            }))
          );
          setIsLive(true);
        }
      } catch {
        // Keep verified fallback snapshot silently when offline or rate-limited
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { repos, isLive };
}
