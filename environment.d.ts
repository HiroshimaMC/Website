declare global {
    namespace NodeJS {
        interface ProcessEnv {
            VOTE_TOKEN: string;
            GITHUB_TOKEN: string;
        }
    }
}

export { };