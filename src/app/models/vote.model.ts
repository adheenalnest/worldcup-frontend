export interface VoteRequest {
  teamId: number;
}

export interface MyVote {
  voteId: number;
  teamId: number;
  teamName: string;
  votedAt: string;
}

export interface VoteResult {
  teamId: number;
  teamName: string;
  voteCount: number;
}

export interface AdminVote {
  id: number;
  user: string;
  team: string;
  votedAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}
