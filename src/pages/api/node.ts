// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
import type { NextApiRequest, NextApiResponse } from "next";

export const config = {
  runtime: "nodejs",
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  res.json({ uuid: crypto.randomUUID() });
}
