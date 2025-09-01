import { graphql, HttpResponse } from 'msw'
import { mockRepos } from '@/__tests__/utils.test'

export const handlers = [
  graphql.query('GetUser', ({ query, variables }) => {
    const { login } = variables
    console.log(`Intercepted query: ${query}`)

    if (login === 'request-error') {
      return HttpResponse.json({
        errors: [{ message: 'Ivyko klaida' }],
      })
    }
    if (login === 'User not found') {
      return HttpResponse.json({
        data: { user: null },
        errors: [{ message: `Nėra tokio vartotojo: ${login}` }],
      })
    }
    return HttpResponse.json({
      data: {
        user: {
          name: login,
          avatarUrl: `https://www.github.com/images/${login}.jpg`,
          bio: 'Testing bio',
          url: `https://www.github.com/${login}`,
          repositories: {
            totalCount: 22,
            nodes: mockRepos,
          },
          followers: {
            totalCount: 20,
          },
          following: {
            totalCount: 30,
          },
          gists: {
            totalCount: 15,
          },
        },
      },
    })
  }),
]
