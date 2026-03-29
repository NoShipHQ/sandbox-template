import type { NextApiRequest, NextApiResponse } from "next";

const MOCK_PROJECTS = [
  {
    id: "proj_1",
    name: "Marketing Site",
    description: "Company marketing and landing pages",
    repoUrl: "https://github.com/acme/marketing-site",
    lastDeployedAt: new Date(Date.now() - 3600000).toISOString(),
    status: "active",
  },
  {
    id: "proj_2",
    name: "Customer Dashboard",
    description: "Internal customer management portal",
    repoUrl: "https://github.com/acme/dashboard",
    lastDeployedAt: new Date(Date.now() - 86400000).toISOString(),
    status: "active",
  },
  {
    id: "proj_3",
    name: "Legacy API",
    description: "V1 REST API (deprecated)",
    repoUrl: "https://github.com/acme/api-v1",
    lastDeployedAt: new Date(Date.now() - 604800000).toISOString(),
    status: "archived",
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    return res.status(200).json(MOCK_PROJECTS);
  }
  if (req.method === "POST") {
    const { name, description, repoUrl } = req.body;
    return res.status(201).json({
      id: `proj_${Date.now()}`,
      name,
      description,
      repoUrl,
      lastDeployedAt: new Date().toISOString(),
      status: "active",
    });
  }
  res.status(405).json({ error: "Method not allowed" });
}
