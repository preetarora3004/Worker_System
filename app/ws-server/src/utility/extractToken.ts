export function extractAuthToken(authorization: string) {
    const token = authorization.split(" ")[1];

    return token ? token : null
}
