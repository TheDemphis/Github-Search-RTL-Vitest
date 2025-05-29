import { Card, CardTitle, CardDescription } from '../ui/card'

type userStatistics = {
  title: string
  count: number
}

function UserStatistics({ title, count }: userStatistics) {
  return (
    <Card>
      <div className="flex flex-row p-4 justify-between items-center">
        <CardTitle>{title}</CardTitle>
        <CardDescription>{count}</CardDescription>
      </div>
    </Card>
  )
}
export default UserStatistics
