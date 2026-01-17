import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.socials.list.path, async (req, res) => {
    const links = await storage.getSocialLinks();
    res.json(links);
  });

  // Seed data
  const existingLinks = await storage.getSocialLinks();
  if (existingLinks.length === 0) {
    await storage.createSocialLink({
      platform: "Twitter",
      url: "https://twitter.com/4jhm",
      icon: "FaTwitter",
      order: 1,
    });
    await storage.createSocialLink({
      platform: "GitHub",
      url: "https://github.com/4jhm",
      icon: "FaGithub",
      order: 2,
    });
    await storage.createSocialLink({
      platform: "Instagram",
      url: "https://instagram.com/4jhm",
      icon: "FaInstagram",
      order: 3,
    });
    await storage.createSocialLink({
      platform: "Discord",
      url: "#",
      icon: "FaDiscord",
      order: 4,
    });
  }

  return httpServer;
}
