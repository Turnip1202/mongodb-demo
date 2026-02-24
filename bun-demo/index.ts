import { MongoClient, ObjectId } from "mongodb";

// 配置
const MONGO_URI = "mongodb://admin:password123@localhost:27017/";
const DB_NAME = "demo_db";
const COLLECTION_NAME = "posts";

interface Post {
  _id?: ObjectId;
  title: string;
  content: string;
  author: string;
  tags: string[];
  createdAt: Date;
}

class PostRepo {
  private client: MongoClient;
  private db;
  private collection;

  constructor() {
    this.client = new MongoClient(MONGO_URI);
    this.db = this.client.db(DB_NAME);
    this.collection = this.db.collection<Post>(COLLECTION_NAME);
  }

  async connect() {
    await this.client.connect();
    console.log("Connected to MongoDB");
  }

  async disconnect() {
    await this.client.close();
    console.log("Disconnected from MongoDB");
  }

  async createPost(post: Omit<Post, "_id">): Promise<string> {
    const result = await this.collection.insertOne({
      ...post,
      createdAt: new Date(),
    } as Post);
    return result.insertedId.toString();
  }

  async getPostById(id: string): Promise<Post | null> {
    return await this.collection.findOne({ _id: new ObjectId(id) });
  }

  async listPosts(): Promise<Post[]> {
    return await this.collection.find({}).toArray();
  }

  async updatePost(id: string, updateData: Partial<Post>): Promise<boolean> {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    return result.modifiedCount > 0;
  }

  async deletePost(id: string): Promise<boolean> {
    const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  }

  async clearAll() {
    await this.collection.deleteMany({});
    console.log("--- 已清空帖子数据 ---");
  }
}

async function runDemo() {
  const repo = new PostRepo();
  try {
    await repo.connect();
    
    // 1. 清空数据
    await repo.clearAll();

    // 2. 创建帖子
    const postId = await repo.createPost({
      title: "Hello Bun & MongoDB",
      content: "这是一个 Bun 实战 demo",
      author: "Charlie",
      tags: ["bun", "mongodb", "typescript"],
      createdAt: new Date(),
    });
    console.log(`创建帖子成功: ${postId}`);

    // 3. 查询帖子
    const post = await repo.getPostById(postId);
    console.log(`查询到帖子: [${post?.title}] 作者: ${post?.author}`);

    // 4. 更新帖子
    await repo.updatePost(postId, { title: "Updated Bun & MongoDB Title" });
    console.log(`更新帖子标题`);

    // 5. 列表显示
    const posts = await repo.listPosts();
    console.log(`当前帖子列表: ${posts.map(p => p.title).join(", ")}`);

    // 6. 删除帖子
    await repo.deletePost(postId);
    console.log(`删除帖子: ${postId}`);

  } catch (err) {
    console.error("Demo 运行出错 (请确保 MongoDB 已通过 docker-compose 启动):", err);
  } finally {
    await repo.disconnect();
  }
}

runDemo();
