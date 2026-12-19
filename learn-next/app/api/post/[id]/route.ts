import { NextRequest, NextResponse } from "next/server";
interface paramstypes{
    params:{
        id:number
    }
}
export async function GET(request:NextRequest,{params}:paramstypes){
    const{id} = params;
    return NextResponse.json({postid:id})
}