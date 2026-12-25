export type Member = {
  id: string;
  alias: string;
  bio?: string;
  city?: string;
  interests?: string[];
  hasAvatar?: boolean;
  desires?: string;
  boundaries?: string;
  showDesires?: boolean;
  showBoundaries?: boolean;
};

export type Comment = {
  id: string;
  authorId: string;
  authorAlias: string;
  authorHasAvatar?: boolean;
  body: string;
  createdAt: string;
};

export type Post = {
  id: string;
  authorId: string;
  authorAlias: string;
  authorHasAvatar?: boolean;
  category: string;
  body: string;
  mediaId?: string | null;
  createdAt: string;
  comments: Comment[];
  reactionCount?: number;
  reactedByMe?: boolean;
};
