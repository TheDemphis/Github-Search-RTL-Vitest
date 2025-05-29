import { Button } from '@/components/ui/button'
import {
  Card,
  CardTitle,
  CardDescription,
  CardHeader,
} from '@/components/ui/card'

type UserInfo = {
  name: string
  avatarUrl: string
  bio: string
  url: string
}

function UserCard({ name, avatarUrl, bio, url }: UserInfo) {
  return (
    <Card className="w=full lg:w-1/2 mb-5 ">
      <CardHeader className="flex flex-row gap-x-5">
        <img
          src={avatarUrl}
          alt={name}
          className="w-32 h-32 object-cover rounded"
        />
        <div className="flex flex-col gap-y-2">
          <CardTitle>{name || 'User does not have username'}</CardTitle>
          <CardDescription>{bio || 'User without description'}</CardDescription>
          <Button asChild size="sm" className="mt-6">
            <a href={url} rel="noreferrer" target="_blank">
              Pradėti sekti
            </a>
          </Button>
        </div>
      </CardHeader>
    </Card>
  )
}
export default UserCard
