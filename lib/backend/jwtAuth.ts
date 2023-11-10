import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const alg = "HS256";
export const type = "JWT";
export const iat = Math.floor(Date.now() / 1000);
export const expiry = iat + 60 * 60;
export const jwtSecret = process.env.JWT_SECRET as string;

export const tokenSign = async (secret: string, jwtId: string): Promise<string> => {
	const encodeSecret = new TextEncoder().encode(secret);
	const signToken = await new SignJWT()
		.setProtectedHeader({ alg, typ: type })
		.setIssuedAt(iat)
		.setJti(jwtId)
		.setExpirationTime(expiry)
		.sign(encodeSecret);

	return signToken;
};

export const tokenVerify = async (
	token: string,
	secret: string
): Promise<JWTPayload> => {
	const encodeSecret = new TextEncoder().encode(secret);
	const { payload } = await jwtVerify(token, encodeSecret);
	return payload;
};
