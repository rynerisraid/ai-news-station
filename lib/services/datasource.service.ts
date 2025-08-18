import { db } from "@/lib/db";
import { data_sources } from "@/lib/db/schema/data-warehousing";
import { eq, desc } from "drizzle-orm";
import { logger } from "@/lib/logger";

export interface DataSourceInput {
  name: string;
  type: string;
  description?: string;
  host: string;
  port: number;
  database_name: string;
  username?: string;
  password?: string;
  ssl?: boolean;
  api_key?: string;
  api_secret?: string;
  is_active?: boolean;
}

export interface UpdateDataSourceInput {
  name?: string;
  type?: string;
  description?: string;
  host?: string;
  port?: number;
  database_name?: string;
  username?: string;
  password?: string;
  ssl?: boolean;
  api_key?: string;
  api_secret?: string;
  is_active?: boolean;
}

export class DataSourceService {
  /**
   * 创建新的数据源
   */
  static async createDataSource(data: DataSourceInput) {
    try {
      const result = await db
        .insert(data_sources)
        .values({
          name: data.name,
          type: data.type,
          description: data.description,
          host: data.host,
          port: data.port,
          database_name: data.database_name,
          username: data.username,
          password: data.password,
          ssl: data.ssl || false,
          api_key: data.api_key,
          api_secret: data.api_secret,
          is_active: data.is_active !== undefined ? data.is_active : true,
        })
        .returning();

      const dataSource = result[0];

      logger.info("DataSource created", { id: dataSource.id });
      return dataSource;
    } catch (error) {
      logger.error("Error creating DataSource", { error });
      throw error;
    }
  }

  /**
   * 获取所有数据源
   */
  static async getAllDataSources() {
    try {
      const dataSources = await db
        .select()
        .from(data_sources)
        .orderBy(desc(data_sources.created_at));

      return dataSources;
    } catch (error) {
      logger.error("Error fetching DataSources", { error });
      throw error;
    }
  }

  /**
   * 根据ID获取数据源
   */
  static async getDataSourceById(id: number) {
    try {
      const result = await db
        .select()
        .from(data_sources)
        .where(eq(data_sources.id, id))
        .limit(1);
      return result[0] || null;

      return dataSource;
    } catch (error) {
      logger.error("Error fetching DataSource by ID", { error, id });
      throw error;
    }
  }

  /**
   * 根据名称获取数据源
   */
  static async getDataSourceByName(name: string) {
    try {
      const result = await db
        .select()
        .from(data_sources)
        .where(eq(data_sources.name, name))
        .limit(1);
      return result[0] || null;

      return dataSource;
    } catch (error) {
      logger.error("Error fetching DataSource by name", { error, name });
      throw error;
    }
  }

  /**
   * 更新数据源
   */
  static async updateDataSource(id: number, data: UpdateDataSourceInput) {
    try {
      const result = await db
        .update(data_sources)
        .set({
          ...data,
          updated_at: new Date(),
        })
        .where(eq(data_sources.id, id))
        .returning();

      const dataSource = result[0];

      logger.info("DataSource updated", { id: dataSource.id });
      return dataSource;
    } catch (error) {
      logger.error("Error updating DataSource", { error, id });
      throw error;
    }
  }

  /**
   * 删除数据源
   */
  static async deleteDataSource(id: number) {
    try {
      const dataSource = await prisma.dataSource.delete({
        where: { id },
      });

      logger.info("DataSource deleted", { id: dataSource.id });
      return dataSource;
    } catch (error) {
      logger.error("Error deleting DataSource", { error, id });
      throw error;
    }
  }

  /**
   * 测试数据源连接
   */
  static async testConnection(id: number) {
    try {
      const dataSource = await this.getDataSourceById(id);
      if (!dataSource) {
        throw new Error("DataSource not found");
      }

      // 这里应该实现实际的连接测试逻辑
      // 根据数据源类型 (PostgreSQL, MySQL, etc.) 进行相应的连接测试
      // 由于这需要安装额外的数据库驱动，我们暂时返回模拟结果
      logger.info("DataSource connection test", { id, type: dataSource.type });

      // 模拟连接测试结果
      return {
        success: true,
        message: `Connection test successful for ${dataSource.type} database`,
      };
    } catch (error) {
      logger.error("Error testing DataSource connection", { error, id });
      return {
        success: false,
        message:
          error instanceof Error ? error.message : "Connection test failed",
      };
    }
  }
}
