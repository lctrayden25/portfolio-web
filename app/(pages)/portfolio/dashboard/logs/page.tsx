import PageWrapper from "@/components/layout/PageWrapper";
import LinkButton from "@/components/LinkButton";
import dbConnect from "@/lib/backend/dbConnect";
import Logs from "@/models/logs";
import dayjs from "dayjs";
import React from "react";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

export const dynamic = "force-dynamic";

const LogsPage = async () => {
	await dbConnect();
	const refererList = await Logs.find().sort({ createdAt: -1 });

	return (
		<PageWrapper>
			<div className="flex flex-col gap-10 justify-start items-start w-full">
				{refererList &&
					refererList?.length > 0 &&
					refererList?.map((referer, index) => (
						<div
							className="flex flex-col gap-2 justify-start items-start w-full dark:text-white"
							key={index}
						>
							<div className="break-all">{referer?.referer}</div>
							<div>
								{dayjs(referer.createdAt)
									.tz("Asia/Hong_kong")
									.format("YYYY-MM-DD HH:mm:ss")}
							</div>
						</div>
					))}
			</div>
			<LinkButton href={"/portfolio/dashboard"} label="Back to Dashboard" />
		</PageWrapper>
	);
};

export default LogsPage;
