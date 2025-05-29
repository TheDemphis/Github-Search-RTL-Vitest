import { Skeleton } from '../ui/skeleton'

function Loading() {
  return (
    <div>
      <Skeleton className="h-[183px] w-full lg:w-1/2 rounded-xl mb-5"></Skeleton>
      <div className="grid md:grid-cols-2 lg:grid-cols-4  gap-4 mb-2">
        <Skeleton className="w-full h-[60px] gap-4" />
        <Skeleton className="w-full h-[60px] gap-4" />
        <Skeleton className="w-full h-[60px] gap-4" />
        <Skeleton className="w-full h-[60px] gap-4" />
      </div>
    </div>
  )
}
export default Loading
