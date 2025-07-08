export interface Member {
    id: number
    name: string
    status?: string
    statusColor?: string
    age: string
    lastSeen: string
  }
  
  export const memberData: Member[] = [
    {
      id: 1,
      name: "김○○",
      status: "활성",
      statusColor: "bg-green-500",
      age: "7세",
      lastSeen: "활동중",
    },
    {
      id: 2,
      name: "홍○○",
      status: "경고",
      statusColor: "bg-yellow-500",
      age: "5세",
      lastSeen: "1시간 전",
    },
    {
      id: 3,
      name: "박○○",
      status: "활성",
      statusColor: "bg-green-500",
      age: "8세",
      lastSeen: "1시간 전",
    },
    {
      id: 4,
      name: "최○○",
      status: "활성",
      statusColor: "bg-green-500",
      age: "6세",
      lastSeen: "1시간 전",
    },
    {
      id: 5,
      name: "정○○",
      status: "경고",
      statusColor: "bg-yellow-500",
      age: "9세",
      lastSeen: "1시간 전",
    },
  ]