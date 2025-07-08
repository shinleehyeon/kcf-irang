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
      name: "이름",
      status: "Normal",
      statusColor: "bg-green-500",
      age: "7세",
      lastSeen: "활동중",
    },
    {
      id: 2,
      name: "이름",
      status: "Warning",
      statusColor: "bg-yellow-500",
      age: "5세",
      lastSeen: "1시간 전",
    },
    {
      id: 3,
      name: "이름",
      status: "Normal",
      statusColor: "bg-green-500",
      age: "8세",
      lastSeen: "1시간 전",
    },
    {
      id: 4,
      name: "이름",
      status: "Normal",
      statusColor: "bg-green-500",
      age: "6세",
      lastSeen: "1시간 전",
    },
    {
      id: 5,
      name: "이름",
      status: "Warning",
      statusColor: "bg-yellow-500",
      age: "9세",
      lastSeen: "1시간 전",
    },
    {
      id: 6,
      name: "이름",
      status: "Normal",
      statusColor: "bg-green-500",
      age: "4세",
      lastSeen: "1시간 전",
    },
  ]