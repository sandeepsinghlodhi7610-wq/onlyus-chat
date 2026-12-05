
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export default async (req) => {
  try {
    if (req.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const { code } = await req.json();

    if (code !== process.env.SEVRINA_SECRET) {
      return Response.json(
        { error: "Wrong secret code" },
        { status: 401 }
      );
    }

    const serviceAccount = JSON.parse(
      process.env.FIREBASE_SERVICE_ACCOUNT
    );

    if (!getApps().length) {
      initializeApp({
        credential: cert(serviceAccount)
      });
    }

    const token = await getAuth().createCustomToken(
      "ZfuGi4TLlQhKMAQROEZzgp5acyA2"
    );

    return Response.json({ token });

  } catch (error) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
};
