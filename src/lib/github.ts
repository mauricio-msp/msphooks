import { REPOSITORY } from '@/lib/site'

export async function getStars() {
  try {
    const response = await fetch(`https://api.github.com/repos/${REPOSITORY}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })

    const { stargazers_count: stars }: { stargazers_count?: number } = await response.json()

    return stars ?? null
  } catch {
    return null
  }
}
