/** @type {import('next').NextConfig} */
const nextConfig = {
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

module.exports = nextConfig;
