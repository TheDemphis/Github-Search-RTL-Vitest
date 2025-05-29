import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from '@apollo/client'
import { onError } from '@apollo/client/link/error'

const errorAction = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `GraphQL error, location:${locations}, message:${message}, path:${path}`
      )
    })
    if (networkError) {
      console.error(`Network error ${networkError}`)
    }
  }
})

const GRAPHQL_API = 'https://api.github.com/graphql'

const httpLink = new HttpLink({
  uri: GRAPHQL_API,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
  },
})

const link = ApolloLink.from([errorAction, httpLink])

const apolloClient = new ApolloClient({
  link,
  cache: new InMemoryCache(),
})
export default apolloClient
