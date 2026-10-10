import { SignJWT, jwtVerify, type JWTPayload } from "jose";

export const alg = "HS256";
export const type = "JWT";
export const expiry = 30 * 60;
export const jwtSecret = process.env.JWT_SECRET as string;

export const tokenSign = async (
	secret: string,
	jwtId: string
): Promise<string> => {
	const encodeSecret = new TextEncoder().encode(secret);
	const signToken = await new SignJWT()
		.setProtectedHeader({ alg, typ: type })
		.setIssuedAt()
		.setJti(jwtId)
		.setExpirationTime(`${expiry}s`)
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
