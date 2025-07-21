'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type Member } from '../model/member-data';

interface MemberCardProps {
  member: Member;
}

interface MemberGridProps {
  members: Member[];
}

function MemberCard({ member }: MemberCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push('/patient/manage');
  };

  return (
    <div 
      className="group flex items-center gap-3 p-4 rounded-lg border hover:bg-accent  transition-all duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <Avatar className="h-12 w-12 transition-all duration-300">
        <AvatarImage src="" alt={member.name} />
        <AvatarFallback className="bg-muted group-hover:bg-gray-200 transition-colors duration-300">
          {member.name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium truncate transition-colors duration-300">
            {member.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Badge
            variant="outline"
            className={`text-xs transition-all duration-300 ${
              member.type === 'patient'
                ? 'bg-blue-50 text-blue-700 border-none'
                : 'bg-purple-50 text-purple-700 border-none'
            }`}
          >
            {member.type === 'patient' ? '아동' : '부모'}
          </Badge>
          {member.status && (
            <Badge
              variant="secondary"
              className={`text-xs transition-all duration-300 ${
                member.status === '활성'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {member.status}
            </Badge>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground transition-colors duration-300">
            <User className="h-3 w-3 transition-colors duration-300" />
            <span>{member.age}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foregrounds transition-colors duration-300">
            <Clock className="h-3 w-3 transition-colors duration-30 text-muted-foreground" />
            <span className="text-muted-foreground">{member.lastSeen}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MemberGrid({ members }: MemberGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}
