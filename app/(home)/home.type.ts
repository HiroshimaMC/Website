export type ServerVotes = {
    name: string;
    address: string;
    port: string;
    month: string;
    voters: Voters[];
};

export type Voters = {
    nickname: string;
    votes: string;
};