declare global {
    namespace NodeJS {
        interface ProcessEnv {
            VOTE_TOKEN: string;
            JWT_ACCESS_SECRET: string;
            JWT_REFRESH_SECRET: string;
        }
    }
}

export { };