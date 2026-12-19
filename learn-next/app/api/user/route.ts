import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    return NextResponse.json({message:'User data is fetched'})
}
export async function POST(request:NextRequest){
    
}