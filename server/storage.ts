import {
  users,
  articles,
  epapers,
  subscriptionPlans,
  userSubscriptions,
  type User,
  type UpsertUser,
  type Article,
  type InsertArticle,
  type Epaper,
  type InsertEpaper,
  type SubscriptionPlan,
  type InsertSubscriptionPlan,
  type UserSubscription,
  type InsertUserSubscription,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, like } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User>;
  updateUserSubscription(userId: string, status: string, plan?: string): Promise<User>;

  // Article operations
  getArticles(limit?: number, category?: string, isPremium?: boolean): Promise<Article[]>;
  getArticle(id: string): Promise<Article | undefined>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article>;
  deleteArticle(id: string): Promise<void>;
  getArticlesByAuthor(authorId: string): Promise<Article[]>;
  
  // E-paper operations
  getEpapers(limit?: number): Promise<Epaper[]>;
  getEpaper(id: string): Promise<Epaper | undefined>;
  createEpaper(epaper: InsertEpaper): Promise<Epaper>;
  updateEpaper(id: string, updates: Partial<InsertEpaper>): Promise<Epaper>;
  deleteEpaper(id: string): Promise<void>;
  getLatestEpaper(): Promise<Epaper | undefined>;

  // Subscription operations
  getSubscriptionPlans(): Promise<SubscriptionPlan[]>;
  getSubscriptionPlan(id: string): Promise<SubscriptionPlan | undefined>;
  createSubscriptionPlan(plan: InsertSubscriptionPlan): Promise<SubscriptionPlan>;
  updateSubscriptionPlan(id: string, updates: Partial<InsertSubscriptionPlan>): Promise<SubscriptionPlan>;
  
  // User subscription operations
  getUserSubscription(userId: string): Promise<UserSubscription | undefined>;
  createUserSubscription(subscription: InsertUserSubscription): Promise<UserSubscription>;
  updateUserSubscription(id: string, updates: Partial<InsertUserSubscription>): Promise<UserSubscription>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User> {
    const updates: any = { 
      stripeCustomerId,
      updatedAt: new Date()
    };
    
    if (stripeSubscriptionId) {
      updates.stripeSubscriptionId = stripeSubscriptionId;
    }

    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async updateUserSubscription(userId: string, status: string, plan?: string): Promise<User> {
    const updates: any = { 
      subscriptionStatus: status,
      updatedAt: new Date()
    };
    
    if (plan) {
      updates.subscriptionPlan = plan;
    }

    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Article operations
  async getArticles(limit: number = 50, category?: string, isPremium?: boolean): Promise<Article[]> {
    let query = db.select().from(articles).where(eq(articles.status, 'published'));
    
    if (category) {
      query = query.where(and(eq(articles.status, 'published'), eq(articles.category, category)));
    }
    
    if (isPremium !== undefined) {
      query = query.where(and(eq(articles.status, 'published'), eq(articles.isPremium, isPremium)));
    }
    
    return await query.orderBy(desc(articles.publishedAt)).limit(limit);
  }

  async getArticle(id: string): Promise<Article | undefined> {
    const [article] = await db.select().from(articles).where(eq(articles.id, id));
    return article;
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const [newArticle] = await db.insert(articles).values(article).returning();
    return newArticle;
  }

  async updateArticle(id: string, updates: Partial<InsertArticle>): Promise<Article> {
    const [article] = await db
      .update(articles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(articles.id, id))
      .returning();
    return article;
  }

  async deleteArticle(id: string): Promise<void> {
    await db.delete(articles).where(eq(articles.id, id));
  }

  async getArticlesByAuthor(authorId: string): Promise<Article[]> {
    return await db
      .select()
      .from(articles)
      .where(eq(articles.authorId, authorId))
      .orderBy(desc(articles.createdAt));
  }

  // E-paper operations
  async getEpapers(limit: number = 30): Promise<Epaper[]> {
    return await db
      .select()
      .from(epapers)
      .where(eq(epapers.isPublished, true))
      .orderBy(desc(epapers.date))
      .limit(limit);
  }

  async getEpaper(id: string): Promise<Epaper | undefined> {
    const [epaper] = await db.select().from(epapers).where(eq(epapers.id, id));
    return epaper;
  }

  async createEpaper(epaper: InsertEpaper): Promise<Epaper> {
    const [newEpaper] = await db.insert(epapers).values(epaper).returning();
    return newEpaper;
  }

  async updateEpaper(id: string, updates: Partial<InsertEpaper>): Promise<Epaper> {
    const [epaper] = await db
      .update(epapers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(epapers.id, id))
      .returning();
    return epaper;
  }

  async deleteEpaper(id: string): Promise<void> {
    await db.delete(epapers).where(eq(epapers.id, id));
  }

  async getLatestEpaper(): Promise<Epaper | undefined> {
    const [epaper] = await db
      .select()
      .from(epapers)
      .where(eq(epapers.isPublished, true))
      .orderBy(desc(epapers.date))
      .limit(1);
    return epaper;
  }

  // Subscription operations
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    return await db
      .select()
      .from(subscriptionPlans)
      .where(eq(subscriptionPlans.isActive, true))
      .orderBy(subscriptionPlans.price);
  }

  async getSubscriptionPlan(id: string): Promise<SubscriptionPlan | undefined> {
    const [plan] = await db.select().from(subscriptionPlans).where(eq(subscriptionPlans.id, id));
    return plan;
  }

  async createSubscriptionPlan(plan: InsertSubscriptionPlan): Promise<SubscriptionPlan> {
    const [newPlan] = await db.insert(subscriptionPlans).values(plan).returning();
    return newPlan;
  }

  async updateSubscriptionPlan(id: string, updates: Partial<InsertSubscriptionPlan>): Promise<SubscriptionPlan> {
    const [plan] = await db
      .update(subscriptionPlans)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(subscriptionPlans.id, id))
      .returning();
    return plan;
  }

  // User subscription operations
  async getUserSubscription(userId: string): Promise<UserSubscription | undefined> {
    const [subscription] = await db
      .select()
      .from(userSubscriptions)
      .where(eq(userSubscriptions.userId, userId))
      .orderBy(desc(userSubscriptions.createdAt))
      .limit(1);
    return subscription;
  }

  async createUserSubscription(subscription: InsertUserSubscription): Promise<UserSubscription> {
    const [newSubscription] = await db.insert(userSubscriptions).values(subscription).returning();
    return newSubscription;
  }

  async updateUserSubscription(id: string, updates: Partial<InsertUserSubscription>): Promise<UserSubscription> {
    const [subscription] = await db
      .update(userSubscriptions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(userSubscriptions.id, id))
      .returning();
    return subscription;
  }
}

export const storage = new DatabaseStorage();
