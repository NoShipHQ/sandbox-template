import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    status: "ok",
    version: "2.4.1",
    timestamp: new Date().toISOString(),
  });
}
