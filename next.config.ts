import { withBotId } from 'botid/next/config';
import { NextConfig } from 'next';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
	experimental: {
		agentUpgrade: "security",
	},
	images: {
		minimumCacheTTL: 60 * 60 * 24,
		remotePatterns: [
			{
				protocol: "https",
				hostname: "firebasestorage.googleapis.com",
			},
		],
	},
	typescript: {
		ignoreBuildErrors: false,
	},
};

export default withBotId(nextConfig);
