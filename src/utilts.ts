import { Repository } from './types'

export const calculateForkedRepos = (
  repositories: Repository[]
): { repo: string; count: number }[] => {
  if (repositories.length === 0) {
    return []
  }
  const forks = repositories
    .map((item) => {
      return { repo: item.name, count: item.forkCount }
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
  return forks
}

export const calculatedStarredRepos = (
  repositories: Repository[]
): { repo: string; stargazed: number }[] => {
  if (repositories.length === 0) {
    return []
  }
  const getStargazed = repositories
    .map((item) => {
      return { repo: item.name, stargazed: item.stargazerCount }
    })
    .sort((a, b) => b.stargazed - a.stargazed)
    .slice(0, 5)
  return getStargazed
}

export const popularLanguages = (
  repositories: Repository[]
): { language: string; popularity: number }[] => {
  if (repositories.length === 0) {
    return []
  }
  const languageObj: { [key: string]: number } = {}

  repositories.forEach((item) => {
    if (item.languages.edges.length === 0) return

    item.languages.edges.forEach((lang) => {
      const { name } = lang.node
      languageObj[name] = (languageObj[name] || 0) + 1
    })
  })
  if (Object.keys(languageObj).length === 0) {
    return []
  }
  return Object.entries(languageObj)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([language, popularity]) => ({
      language,
      popularity,
    }))
}
