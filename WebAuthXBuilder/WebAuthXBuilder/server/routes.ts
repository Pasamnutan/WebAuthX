import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertWebsiteSchema, 
  insertPageSchema, 
  insertPostSchema,
  insertFormSubmissionSchema 
} from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserStats(userId);
      
      // Mock additional stats for demo
      const revenue = (Math.random() * 50000 + 20000).toFixed(2);
      const activeUsers = Math.floor(Math.random() * 3000 + 1500);
      const sales = Math.floor(Math.random() * 15000 + 10000);
      
      res.json({
        ...stats,
        revenue,
        activeUsers,
        sales,
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Website routes
  app.get('/api/websites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const websites = await storage.getWebsitesByUser(userId);
      res.json(websites);
    } catch (error) {
      console.error("Error fetching websites:", error);
      res.status(500).json({ message: "Failed to fetch websites" });
    }
  });

  app.get('/api/websites/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const website = await storage.getWebsite(id);
      
      if (!website) {
        return res.status(404).json({ message: "Website not found" });
      }
      
      // Check ownership
      if (website.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      res.json(website);
    } catch (error) {
      console.error("Error fetching website:", error);
      res.status(500).json({ message: "Failed to fetch website" });
    }
  });

  app.post('/api/websites', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const websiteData = insertWebsiteSchema.parse({
        ...req.body,
        userId,
      });
      
      const website = await storage.createWebsite(websiteData);
      res.status(201).json(website);
    } catch (error: any) {
      console.error("Error creating website:", error);
      res.status(400).json({ message: error.message || "Failed to create website" });
    }
  });

  app.patch('/api/websites/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const website = await storage.getWebsite(id);
      
      if (!website) {
        return res.status(404).json({ message: "Website not found" });
      }
      
      if (website.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const updated = await storage.updateWebsite(id, req.body);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating website:", error);
      res.status(400).json({ message: error.message || "Failed to update website" });
    }
  });

  app.delete('/api/websites/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const website = await storage.getWebsite(id);
      
      if (!website) {
        return res.status(404).json({ message: "Website not found" });
      }
      
      if (website.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      await storage.deleteWebsite(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting website:", error);
      res.status(500).json({ message: "Failed to delete website" });
    }
  });

  // Page routes
  app.get('/api/websites/:websiteId/pages', isAuthenticated, async (req: any, res) => {
    try {
      const websiteId = parseInt(req.params.websiteId);
      const website = await storage.getWebsite(websiteId);
      
      if (!website) {
        return res.status(404).json({ message: "Website not found" });
      }
      
      if (website.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const pages = await storage.getPagesByWebsite(websiteId);
      res.json(pages);
    } catch (error) {
      console.error("Error fetching pages:", error);
      res.status(500).json({ message: "Failed to fetch pages" });
    }
  });

  app.post('/api/websites/:websiteId/pages', isAuthenticated, async (req: any, res) => {
    try {
      const websiteId = parseInt(req.params.websiteId);
      const website = await storage.getWebsite(websiteId);
      
      if (!website) {
        return res.status(404).json({ message: "Website not found" });
      }
      
      if (website.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const pageData = insertPageSchema.parse({
        ...req.body,
        websiteId,
      });
      
      const page = await storage.createPage(pageData);
      res.status(201).json(page);
    } catch (error: any) {
      console.error("Error creating page:", error);
      res.status(400).json({ message: error.message || "Failed to create page" });
    }
  });

  app.patch('/api/pages/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const page = await storage.getPage(id);
      
      if (!page) {
        return res.status(404).json({ message: "Page not found" });
      }
      
      const website = await storage.getWebsite(page.websiteId);
      if (website?.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const updated = await storage.updatePage(id, req.body);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating page:", error);
      res.status(400).json({ message: error.message || "Failed to update page" });
    }
  });

  app.delete('/api/pages/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const page = await storage.getPage(id);
      
      if (!page) {
        return res.status(404).json({ message: "Page not found" });
      }
      
      const website = await storage.getWebsite(page.websiteId);
      if (website?.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      await storage.deletePage(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting page:", error);
      res.status(500).json({ message: "Failed to delete page" });
    }
  });

  // Post routes (CMS)
  app.get('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const posts = await storage.getPostsByUser(userId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const postData = insertPostSchema.parse({
        ...req.body,
        userId,
      });
      
      const post = await storage.createPost(postData);
      res.status(201).json(post);
    } catch (error: any) {
      console.error("Error creating post:", error);
      res.status(400).json({ message: error.message || "Failed to create post" });
    }
  });

  app.patch('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const post = await storage.getPost(id);
      
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      if (post.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      const updated = await storage.updatePost(id, req.body);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating post:", error);
      res.status(400).json({ message: error.message || "Failed to update post" });
    }
  });

  app.delete('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      const post = await storage.getPost(id);
      
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      
      if (post.userId !== req.user.claims.sub) {
        return res.status(403).json({ message: "Forbidden" });
      }
      
      await storage.deletePost(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // Form submission routes
  app.post('/api/form-submissions', async (req, res) => {
    try {
      const submissionData = insertFormSubmissionSchema.parse(req.body);
      const submission = await storage.createFormSubmission(submissionData);
      res.status(201).json(submission);
    } catch (error: any) {
      console.error("Error creating form submission:", error);
      res.status(400).json({ message: error.message || "Failed to create form submission" });
    }
  });

  return httpServer;
}
