export interface User {
  id: string
  email: string
  profile: {
    name: string
    cover?: string
    photoUrl?: string
  }
}

export interface Profile {
  id: string
  userId: string
  name: string
  bio?: string
  headline?: string
  photoUrl?: string
  backgroundUrl?: string
  interests?: string[]
  isLiked?: boolean
  likeCount?: number
  likedByUsers?: {
    email: string
  }[]
  user: User
}

export interface Comment {
  id: string
  content: string
  author: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string

  user: User
}

export interface Post {
  id: string
  title: string
  content: string
  author: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string
  isLiked: boolean
  likeCount: number
  comments: Comment[]
  commentCount?: number

  description: string
  imageUrl?: string
  imageDescription?: string
  user: User
}
