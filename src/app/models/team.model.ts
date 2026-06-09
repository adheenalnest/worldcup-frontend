export interface Team {
  id: number;
  name: string;
  flagImage: string;
}

export interface CreateTeamRequest {
  name: string;
  flagImage: string;
}

export interface UpdateTeamRequest {
  name: string;
  flagImage: string;
}
