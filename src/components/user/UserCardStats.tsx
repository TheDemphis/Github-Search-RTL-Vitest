import UserStatistics from './UserStatistics'

type UserCardStatistics = {
  repositories: number
  followers: number
  following: number
  gists: number
}

function UserCardStats({
  repositories,
  followers,
  following,
  gists,
}: UserCardStatistics) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4  gap-4 mb-2">
      <UserStatistics title="Projektai" count={repositories} />
      <UserStatistics title="Sekami žmonės" count={following} />
      <UserStatistics title="Sekėjai" count={followers} />
      <UserStatistics title="Gists" count={gists} />
    </div>
  )
}
export default UserCardStats
