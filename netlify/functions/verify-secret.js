import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export default async (req) => {
  try {
    if (req.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const { code, profile } = await req.json();

    if (!process.env.SEVRINA_SECRET || code !== process.env.SEVRINA_SECRET) {
      return Response.json({ error: "Wrong Secret Code" }, { status: 401 });
    }

    const uidByProfile = {
      shiv: "qiMrrLR6YrZgZRcM4AFMqMSUrXB3",
      s: "ZfuGi4TLlQhKMAQROEZzgp5acyA2",
    };

    const uid = uidByProfile[profile];
    if (!uid) {
      return Response.json(
        { error: "Choose a valid profile" },
        { status: 400 }
      );
    }

    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

    if (!getApps().length) {
      initializeApp({ credential: cert(serviceAccount) });
    }

    const token = await getAuth().createCustomToken(uid);
    return Response.json({ token });
  } catch (error) {
    return Response.json({ error: "Server error" }, { status: 500 });
  }
};
