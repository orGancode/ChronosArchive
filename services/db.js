/**
 * db.js - 本地 SQLite 数据库服务
 * 包含：初始化、建表、增删改查通用封装
 */

const DB_NAME = 'zaibuzai_db'; // 数据库名称
const DB_PATH = '_doc/zaibuzai.db'; // 数据库路径

export const DB = {
  // 检查并打开数据库
  open() {
    return new Promise((resolve, reject) => {
      if (plus.sqlite.isOpenDatabase({ name: DB_NAME, path: DB_PATH })) {
        resolve();
      } else {
        plus.sqlite.openDatabase({
          name: DB_NAME,
          path: DB_PATH,
          success: () => resolve(),
          fail: (e) => reject(e)
        });
      }
    });
  },

  // 执行 SQL（用于建表、增、删、改）
  execute(sql, values = []) {
    return new Promise((resolve, reject) => {
      this.open().then(() => {
        plus.sqlite.executeSql({
          name: DB_NAME,
          sql: sql,
          args: values,
          success: (res) => resolve(res),
          fail: (e) => reject(e)
        });
      }).catch(reject);
    });
  },

  // 查询 SQL（返回数组）
  query(sql, values = []) {
    return new Promise((resolve, reject) => {
      this.open().then(() => {
        plus.sqlite.selectSql({
          name: DB_NAME,
          sql: sql,
          args: values,
          success: (res) => resolve(res),
          fail: (e) => reject(e)
        });
      }).catch(reject);
    });
  },

  // 初始化表结构 (V3.1 白皮书标准)
  async initTables() {
    // 场景表：存全景图背景
    const sqlScenes = `
      CREATE TABLE IF NOT EXISTS tb_scenes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        scene_name TEXT NOT NULL,
        image_path TEXT NOT NULL,
        create_time DATETIME DEFAULT CURRENT_TIMESTAMP
      );`;

    // 物件表：存锚点坐标及属性
    const sqlItems = `
      CREATE TABLE IF NOT EXISTS tb_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        server_id TEXT UNIQUE,
        user_id TEXT DEFAULT 'local_user',
        scene_id INTEGER,
        item_name TEXT NOT NULL,
        pos_x REAL,
        pos_y REAL,
        price REAL DEFAULT 0,
        use_count INTEGER DEFAULT 0,
        update_time TEXT,
        is_deleted INTEGER DEFAULT 0,
        FOREIGN KEY(scene_id) REFERENCES tb_scenes(id)
      );`;

    try {
      await this.execute(sqlScenes);
      await this.execute(sqlItems);
      console.log('数据库初始化成功');
    } catch (e) {
      console.error('数据库初始化失败', e);
    }
  }
};