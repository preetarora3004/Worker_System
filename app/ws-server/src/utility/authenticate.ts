import jwt from "jsonwebtoken";

export function authenticateReq(token: string): string | null {
    const isVerified = jwt.verify(token, process.env.JWT_SECRET as string);

    if (!isVerified) return null;

    const payload = jwt.decode(token, { json: true });

    return payload && payload.sub && payload.exp! > Date.now()
        ? payload.sub
        : null;
}
