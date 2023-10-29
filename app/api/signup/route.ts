import { NextRequest, NextResponse } from "next/server";


export const POST = async (req: Request) => {
    const data = await req.json()
    console.log(req)
    console.log(data)
    return new NextResponse(JSON.stringify({name: "hihsssi"}), { status: 200})
};


export const GET = async(req: Response) => {
    return new NextResponse(JSON.stringify({name: "hihsssi"}), { status: 200})
}