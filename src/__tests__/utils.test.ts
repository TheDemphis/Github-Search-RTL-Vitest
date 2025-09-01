import { Repository } from '@/types'
import {
  calculateForkedRepos,
  calculatedStarredRepos,
  popularLanguages,
} from '@/utilts'

export const mockRepos: Repository[] = [
  {
    name: 'First repo',
    description: 'First mock repo',
    stargazerCount: 10,
    forkCount: 15,
    url: 'https://github.com/test1',
    languages: { edges: [{ node: { name: 'Python' }, size: 1400 }] },
  },
  {
    name: 'Second repo',
    description: 'Second mock repo',
    stargazerCount: 20,
    forkCount: 50,
    url: 'https://github.com/test2',
    languages: {
      edges: [
        { node: { name: 'CSS' }, size: 1500 },
        { node: { name: 'Javascript' }, size: 1000 },
      ],
    },
  },
  {
    name: 'Third repo',
    description: 'Third mock repo',
    stargazerCount: 250,
    forkCount: 200,
    url: 'https://github.com/test3',
    languages: { edges: [{ node: { name: 'CSS' }, size: 2000 }] },
  },
]

describe('Fork function behaves correctly with mock data', () => {
  test('Empty array is returned if no data is provided', () => {
    const emptyArray = calculateForkedRepos([])
    expect(emptyArray).toEqual([])
  })
  test('Repositories are listed in descending order after calculating forks', () => {
    const topRepositories = calculateForkedRepos(mockRepos)
    expect(topRepositories).toEqual([
      {
        repo: 'Third repo',
        count: 200,
      },
      {
        repo: 'Second repo',
        count: 50,
      },
      {
        repo: 'First repo',
        count: 15,
      },
    ])
    expect(topRepositories[0].count).toBeGreaterThan(topRepositories[1].count)
    expect(topRepositories[1].count).toBeGreaterThan(topRepositories[2].count)
  })
})
describe('Starred repos are calculated correctly with mock data', () => {
  test('Function return empty array when no data is provided', () => {
    const emptyArray = calculatedStarredRepos([])
    expect(emptyArray).toEqual([])
  })
  test('Repositories are listed in correct order after calculating most starred ones', () => {
    const result = calculatedStarredRepos(mockRepos)
    expect(result).toEqual([
      {
        repo: 'Third repo',
        stargazed: 250,
      },
      {
        repo: 'Second repo',
        stargazed: 20,
      },
      {
        repo: 'First repo',
        stargazed: 10,
      },
    ])
    expect(result[0].stargazed).toBeGreaterThanOrEqual(result[1].stargazed)
    expect(result[1].stargazed).toBeGreaterThanOrEqual(result[2].stargazed)
  })
})
describe('Most popular languages are calculated correctly with mock data', () => {
  test('Empty array is returned when no data is provided', () => {
    const funcResult = popularLanguages([])
    expect(funcResult).toEqual([])
  })
  test('Empty array is return after providing object which has zero languages', () => {
    const languageObj: Repository[] = [
      {
        name: 'Object without languages ',
        description: 'First mock repo',
        stargazerCount: 10,
        forkCount: 15,
        url: 'https://github.com/test1',
        languages: { edges: [] },
      },
    ]
    const result = popularLanguages(languageObj)
    expect(result).toEqual([])
  })
  test('Function calculates,sorts languages and their popularity correctly', () => {
    const result = popularLanguages(mockRepos)
    expect(result).toEqual([
      {
        language: 'CSS',
        popularity: 2,
      },
      {
        language: 'Python',
        popularity: 1,
      },
      {
        language: 'Javascript',
        popularity: 1,
      },
    ])
    const languageCount = result.find((item) => {
      return item.language === 'CSS'
    })
    expect(languageCount?.popularity).toEqual(2)
  })
})
