import {
  users,
  websites,
  pages,
  posts,
  memberships,
  formSubmissions,
  type User,
  type UpsertUser,
  type Website,
  type InsertWebsite,
  type Page,
  type InsertPage,
  type Post,
  type InsertPost,
  type Membership,
  type InsertMembership,
  type FormSubmission,
  type InsertFormSubmission,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Website operations
  getWebsitesByUser(userId: string): Promise<Website[]>;
  getWebsite(id: number): Promise<Website | undefined>;
  createWebsite(website: InsertWebsite): Promise<Website>;
  updateWebsite(id: number, website: Partial<InsertWebsite>): Promise<Website>;
  deleteWebsite(id: number): Promise<void>;

  // Page operations
  getPagesByWebsite(websiteId: number): Promise<Page[]>;
  getPage(id: number): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: number, page: Partial<InsertPage>): Promise<Page>;
  deletePage(id: number): Promise<void>;

  // Post operations
  getPostsByUser(userId: string): Promise<Post[]>;
  getPost(id: number): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: number, post: Partial<InsertPost>): Promise<Post>;
  deletePost(id: number): Promise<void>;

  // Membership operations
  getMembershipByUser(userId: string): Promise<Membership | undefined>;
  createMembership(membership: InsertMembership): Promise<Membership>;
  updateMembership(id: number, membership: Partial<InsertMembership>): Promise<Membership>;

  // Form submission operations
  getFormSubmissionsByWebsite(websiteId: number): Promise<FormSubmission[]>;
  createFormSubmission(submission: InsertFormSubmission): Promise<FormSubmission>;

  // Analytics/Stats operations
  getUserStats(userId: string): Promise<{
    totalWebsites: number;
    totalPosts: number;
    totalPages: number;
  }>;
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

  // Website operations
  async getWebsitesByUser(userId: string): Promise<Website[]> {
    return await db
      .select()
      .from(websites)
      .where(eq(websites.userId, userId))
      .orderBy(desc(websites.createdAt));
  }

  async getWebsite(id: number): Promise<Website | undefined> {
    const [website] = await db.select().from(websites).where(eq(websites.id, id));
    return website;
  }

  async createWebsite(websiteData: InsertWebsite): Promise<Website> {
    const [website] = await db.insert(websites).values(websiteData).returning();
    return website;
  }

  async updateWebsite(id: number, websiteData: Partial<InsertWebsite>): Promise<Website> {
    const [website] = await db
      .update(websites)
      .set({ ...websiteData, updatedAt: new Date() })
      .where(eq(websites.id, id))
      .returning();
    return website;
  }

  async deleteWebsite(id: number): Promise<void> {
    await db.delete(websites).where(eq(websites.id, id));
  }

  // Page operations
  async getPagesByWebsite(websiteId: number): Promise<Page[]> {
    return await db
      .select()
      .from(pages)
      .where(eq(pages.websiteId, websiteId))
      .orderBy(desc(pages.createdAt));
  }

  async getPage(id: number): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.id, id));
    return page;
  }

  async createPage(pageData: InsertPage): Promise<Page> {
    const [page] = await db.insert(pages).values(pageData).returning();
    return page;
  }

  async updatePage(id: number, pageData: Partial<InsertPage>): Promise<Page> {
    const [page] = await db
      .update(pages)
      .set({ ...pageData, updatedAt: new Date() })
      .where(eq(pages.id, id))
      .returning();
    return page;
  }

  async deletePage(id: number): Promise<void> {
    await db.delete(pages).where(eq(pages.id, id));
  }

  // Post operations
  async getPostsByUser(userId: string): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.userId, userId))
      .orderBy(desc(posts.createdAt));
  }

  async getPost(id: number): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async createPost(postData: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(postData).returning();
    return post;
  }

  async updatePost(id: number, postData: Partial<InsertPost>): Promise<Post> {
    const [post] = await db
      .update(posts)
      .set({ ...postData, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return post;
  }

  async deletePost(id: number): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  // Membership operations
  async getMembershipByUser(userId: string): Promise<Membership | undefined> {
    const [membership] = await db
      .select()
      .from(memberships)
      .where(eq(memberships.userId, userId));
    return membership;
  }

  async createMembership(membershipData: InsertMembership): Promise<Membership> {
    const [membership] = await db.insert(memberships).values(membershipData).returning();
    return membership;
  }

  async updateMembership(id: number, membershipData: Partial<InsertMembership>): Promise<Membership> {
    const [membership] = await db
      .update(memberships)
      .set({ ...membershipData, updatedAt: new Date() })
      .where(eq(memberships.id, id))
      .returning();
    return membership;
  }

  // Form submission operations
  async getFormSubmissionsByWebsite(websiteId: number): Promise<FormSubmission[]> {
    return await db
      .select()
      .from(formSubmissions)
      .where(eq(formSubmissions.websiteId, websiteId))
      .orderBy(desc(formSubmissions.createdAt));
  }

  async createFormSubmission(submissionData: InsertFormSubmission): Promise<FormSubmission> {
    const [submission] = await db.insert(formSubmissions).values(submissionData).returning();
    return submission;
  }

  // Analytics/Stats operations
  async getUserStats(userId: string): Promise<{
    totalWebsites: number;
    totalPosts: number;
    totalPages: number;
  }> {
    const userWebsites = await this.getWebsitesByUser(userId);
    const userPosts = await this.getPostsByUser(userId);
    
    let totalPages = 0;
    for (const website of userWebsites) {
      const websitePages = await this.getPagesByWebsite(website.id);
      totalPages += websitePages.length;
    }

    return {
      totalWebsites: userWebsites.length,
      totalPosts: userPosts.length,
      totalPages,
    };
  }
}

export const storage = new DatabaseStorage();
