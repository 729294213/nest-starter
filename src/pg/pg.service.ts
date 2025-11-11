import { Injectable } from '@nestjs/common';
import * as pg from 'pg';
const { Pool } = pg;
const pgConfig = {
  user: 'postgres',
  host: 'localhost',
  database: 'postgres',
  password: 'pp',
  port: 5432,
};

@Injectable()
export class pgService {
  private pool = new Pool(pgConfig);

  async query() {
    try {
      const res = await this.pool.query('SELECT * from detail');
      return res.rows;
    } catch (err) {
      console.error('数据库连接或查询失败', err);
      throw err;
    }
  }
}