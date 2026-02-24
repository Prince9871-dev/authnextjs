import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
  try {
    // Get token from cookies
    const token = request.cookies.get("token")?.value || "";

    // Verify token using secret
    const decodedToken:any = jwt.verify(
      token,
      process.env.TOKEN_SECRET!
    );

    return decodedToken.id; // Return user ID from token
  } catch (error: any) {
    throw new Error(error.message);
  }
};  