import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Plus } from "lucide-react"
import { MemberGrid } from "@/widgets/member-grid"

export function HomeDashboard() {
  return (
    <div className="flex flex-1 flex-col gap-12 p-4">
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline gap-1">
          <h1 className="text-3xl font-bold">환아</h1>
          <span className="text-xl text-muted-foreground ml-2">5명</span>
        </div>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="환아 검색"
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">환아 리스트</h2>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            환아 등록
          </Button>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-b pb-2">
          <span className="flex-1">관리</span>
          <span className="w-20 text-center">ASD 아동</span>
        </div>

        <MemberGrid />
      </div>
    </div>
  )
}