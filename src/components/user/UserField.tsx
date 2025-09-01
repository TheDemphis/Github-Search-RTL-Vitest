import { useQuery } from '@apollo/client'
import { GET_USER } from '@/queries'
import { UserData } from '@/types'
import UserCard from './UserCard'
import UserCardStats from './UserCardStats'
import ForkedRepos from '../charts/ForkedRepos'
import StarredRepos from '../charts/StarredRepos'
import PopularLanguages from '../charts/PopularLanguages'
import Loading from './Loading'

function UserField({ userName }: { userName: string }) {
  const { data, error, loading } = useQuery<UserData>(GET_USER, {
    variables: { login: userName },
  })
  if (loading) return <Loading />
  if (error) return <h2>{error.message}</h2>
  if (!data) return <h2>Nėra tokio vartotojo </h2>
  const {
    avatarUrl,
    name,
    bio,
    url,
    repositories,
    followers,
    following,
    gists,
  } = data?.user
  return (
    <>
      <UserCard avatarUrl={avatarUrl} bio={bio} name={name} url={url} />
      <UserCardStats
        followers={followers.totalCount}
        following={following.totalCount}
        gists={gists.totalCount}
        repositories={repositories.totalCount}
      />
      {repositories.totalCount > 0 && (
        <div className="gap-5 grid md:grid-cols-2 mt-10">
          <ForkedRepos repositories={repositories.nodes} />
          <StarredRepos repositories={repositories.nodes} />
          <PopularLanguages repositories={repositories.nodes} />
        </div>
      )}
    </>
  )
}
export default UserField
