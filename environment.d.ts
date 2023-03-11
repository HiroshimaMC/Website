declare global {
    namespace NodeJS {
        interface ProcessEnv {
            VOTE_TOKEN: string;
        }
    }
}

export { };