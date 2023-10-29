import { NextResponse, NextRequest } from "next/server";

export const GET = async() => {
    return NextResponse.json("login")
}