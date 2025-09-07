import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertArticleSchema, insertEpaperSchema } from "@shared/schema";
import { z } from "zod";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

// Helper function to check if user is admin
const isAdmin = (req: any, res: any, next: any) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  // We'll check user role from the database
  storage.getUser(req.user.claims.sub).then(user => {
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  }).catch(() => {
    res.status(500).json({ message: "Error checking user permissions" });
  });
};

export async function registerRoutes(app: Express): Promise<Server> {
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

  // Public Articles API
  app.get('/api/articles', async (req, res) => {
    try {
      const category = req.query.category as string;
      const limit = parseInt(req.query.limit as string) || 50;
      
      // For non-authenticated users, only show non-premium articles
      const isPremium = false;
      const articles = await storage.getArticles(limit, category, isPremium);
      
      res.json(articles);
    } catch (error) {
      console.error("Error fetching articles:", error);
      res.status(500).json({ message: "Failed to fetch articles" });
    }
  });

  // Premium Articles API (for subscribers)
  app.get('/api/articles/premium', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user || user.subscriptionStatus !== 'active') {
        return res.status(403).json({ message: "Active subscription required" });
      }

      const category = req.query.category as string;
      const limit = parseInt(req.query.limit as string) || 50;
      
      const articles = await storage.getArticles(limit, category, true);
      res.json(articles);
    } catch (error) {
      console.error("Error fetching premium articles:", error);
      res.status(500).json({ message: "Failed to fetch premium articles" });
    }
  });

  // Single Article API
  app.get('/api/articles/:id', async (req, res) => {
    try {
      const article = await storage.getArticle(req.params.id);
      
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }

      // Check if article is premium and user has access
      if (article.isPremium) {
        if (!req.isAuthenticated()) {
          return res.status(403).json({ message: "Login required for premium content" });
        }
        
        const userId = (req as any).user.claims.sub;
        const user = await storage.getUser(userId);
        
        if (!user || user.subscriptionStatus !== 'active') {
          return res.status(403).json({ message: "Active subscription required" });
        }
      }

      res.json(article);
    } catch (error) {
      console.error("Error fetching article:", error);
      res.status(500).json({ message: "Failed to fetch article" });
    }
  });

  // Admin Article Management
  app.post('/api/admin/articles', isAdmin, async (req: any, res) => {
    try {
      const articleData = insertArticleSchema.parse(req.body);
      articleData.authorId = req.user.claims.sub;
      
      if (articleData.status === 'published') {
        articleData.publishedAt = new Date();
      }

      const article = await storage.createArticle(articleData);
      res.json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating article:", error);
      res.status(500).json({ message: "Failed to create article" });
    }
  });

  app.put('/api/admin/articles/:id', isAdmin, async (req, res) => {
    try {
      const updates = insertArticleSchema.partial().parse(req.body);
      
      if (updates.status === 'published') {
        updates.publishedAt = new Date();
      }

      const article = await storage.updateArticle(req.params.id, updates);
      res.json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error updating article:", error);
      res.status(500).json({ message: "Failed to update article" });
    }
  });

  app.delete('/api/admin/articles/:id', isAdmin, async (req, res) => {
    try {
      await storage.deleteArticle(req.params.id);
      res.json({ message: "Article deleted successfully" });
    } catch (error) {
      console.error("Error deleting article:", error);
      res.status(500).json({ message: "Failed to delete article" });
    }
  });

  // E-paper APIs
  app.get('/api/epapers', async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 30;
      const epapers = await storage.getEpapers(limit);
      res.json(epapers);
    } catch (error) {
      console.error("Error fetching e-papers:", error);
      res.status(500).json({ message: "Failed to fetch e-papers" });
    }
  });

  app.get('/api/epapers/latest', async (req, res) => {
    try {
      const epaper = await storage.getLatestEpaper();
      if (!epaper) {
        return res.status(404).json({ message: "No e-paper found" });
      }
      res.json(epaper);
    } catch (error) {
      console.error("Error fetching latest e-paper:", error);
      res.status(500).json({ message: "Failed to fetch latest e-paper" });
    }
  });

  // Premium E-paper access
  app.get('/api/epapers/:id/pdf', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user || user.subscriptionStatus !== 'active') {
        return res.status(403).json({ message: "Active subscription required" });
      }

      const epaper = await storage.getEpaper(req.params.id);
      if (!epaper || !epaper.pdfUrl) {
        return res.status(404).json({ message: "E-paper not found" });
      }

      res.json({ pdfUrl: epaper.pdfUrl });
    } catch (error) {
      console.error("Error accessing e-paper:", error);
      res.status(500).json({ message: "Failed to access e-paper" });
    }
  });

  // Admin E-paper Management
  app.post('/api/admin/epapers', isAdmin, async (req, res) => {
    try {
      const epaperData = insertEpaperSchema.parse(req.body);
      const epaper = await storage.createEpaper(epaperData);
      res.json(epaper);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      console.error("Error creating e-paper:", error);
      res.status(500).json({ message: "Failed to create e-paper" });
    }
  });

  // Subscription Plans API
  app.get('/api/subscription-plans', async (req, res) => {
    try {
      const plans = await storage.getSubscriptionPlans();
      res.json(plans);
    } catch (error) {
      console.error("Error fetching subscription plans:", error);
      res.status(500).json({ message: "Failed to fetch subscription plans" });
    }
  });

  // Stripe subscription endpoint
  app.post('/api/create-subscription', isAuthenticated, async (req: any, res) => {
    const userId = req.user.claims.sub;
    const { planId } = req.body;

    try {
      let user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const plan = await storage.getSubscriptionPlan(planId);
      if (!plan || !plan.stripePriceId) {
        return res.status(404).json({ message: "Subscription plan not found" });
      }

      // Check if user already has an active subscription
      if (user.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
        if (subscription.status === 'active') {
          return res.json({
            subscriptionId: subscription.id,
            clientSecret: subscription.latest_invoice?.payment_intent?.client_secret,
          });
        }
      }

      if (!user.email) {
        return res.status(400).json({ message: 'User email is required' });
      }

      // Create Stripe customer if not exists
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
        });
        customerId = customer.id;
        user = await storage.updateUserStripeInfo(userId, customerId);
      }

      // Create subscription
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{
          price: plan.stripePriceId,
        }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
      });

      // Update user with subscription info
      await storage.updateUserStripeInfo(userId, customerId, subscription.id);
      await storage.updateUserSubscription(userId, 'active', plan.name);

      // Create user subscription record
      await storage.createUserSubscription({
        userId,
        planId,
        stripeSubscriptionId: subscription.id,
        status: 'active',
        startDate: new Date(),
      });

      res.json({
        subscriptionId: subscription.id,
        clientSecret: subscription.latest_invoice?.payment_intent?.client_secret,
      });
    } catch (error: any) {
      console.error("Subscription creation error:", error);
      res.status(500).json({ message: error.message });
    }
  });

  // User subscription status
  app.get('/api/user/subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      const subscription = await storage.getUserSubscription(userId);
      
      res.json({
        status: user?.subscriptionStatus || 'inactive',
        plan: user?.subscriptionPlan,
        subscription,
      });
    } catch (error) {
      console.error("Error fetching user subscription:", error);
      res.status(500).json({ message: "Failed to fetch subscription" });
    }
  });

  // Admin dashboard stats
  app.get('/api/admin/stats', isAdmin, async (req, res) => {
    try {
      // This would normally involve more complex queries
      // For now, returning mock stats that would be calculated from database
      const stats = {
        totalArticles: 1234,
        totalSubscribers: 5678,
        todayViews: 12345,
        monthlyRevenue: 89123,
      };
      res.json(stats);
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
