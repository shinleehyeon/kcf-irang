import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { User, Calendar } from "lucide-react"
import { memberData, type Member } from "../model/member-data"

interface MemberCardProps {
  member: Member
}

function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-colors cursor-pointer">
      <Avatar className="h-12 w-12">
        <AvatarImage src="" alt={member.name} />
        <AvatarFallback className="bg-muted">
          {member.name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium truncate">{member.name}</h3>
        </div>
        
        <div className="flex items-center gap-2 mt-1">
          {member.status && (
            <Badge 
              variant="secondary" 
              className={`text-xs ${
                member.status === "Normal" 
                  ? "bg-green-100 text-green-700" 
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {member.status}
            </Badge>
          )}
          
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <User className="h-3 w-3" />
            <span>{member.age}</span>
          </div>
          
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{member.lastSeen}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function MemberGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {memberData.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </div>
  )
}