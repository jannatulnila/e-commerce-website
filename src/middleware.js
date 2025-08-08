import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"

export const middleware = async (req) => {
    // console.log("FOEM MISSLWHBSC", req.nextUrl.pathname);
    // const token = await getToken({ req })
     const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if(token){
        return NextResponse.next()
    }else{
        return NextResponse.redirect(new URL('/login', req.url))
    }
    
}
export const config = {
    matcher: [
        '/favorites', 
        '/favorites/:path*',
        '/cart',
        '/cart/:path*'
    ],
}