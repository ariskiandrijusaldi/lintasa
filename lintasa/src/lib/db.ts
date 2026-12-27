import mysql from "mysql2/promise";

const globalForMysql = globalThis as typeof globalThis & {
  lintasaPool?: mysql.Pool;
};

function createPool(): mysql.Pool {
  const uri = process.env.DATABASE_URL;
  if (uri) return mysql.createPool(uri);

  return mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? "3306"),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME ?? "lintasa",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
  });
}

export const pool = globalForMysql.lintasaPool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForMysql.lintasaPool = pool;
