import {Pool} from "pg";
//BACKEND CODE
const connectionString = process.env.DATABASE_URL

const globalForDb = globalThis as typeof globalThis & 
{budgetEaseDb?: 
    {pool: Pool, initPromise?: Promise<void>};
};

//instantiating the database
const db = globalForDb.budgetEaseDb ??= {
    pool: new Pool({
        connectionString,
        connectionTimeoutMillis: 5_000,
    }),
};

export const pool = db.pool;

/**
 *  Create tables if they don't exist yet
 *  Cache the promise so the schema runs once per server instance, even if initDb is called multiple times.
 *  This is important for serverless environments where the function may be invoked multiple times in parallel.
 */

export function initDb(): Promise<void> {
    if (!db.initPromise) {
        db.initPromise = pool.query(`
            -- Serialize schema creation across processes within this transaction.
            SELECT pg_advisory_xact_lock(781192345);

            CREATE TABLE IF NOT EXISTS income_sources (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                amount NUMERIC(12, 2) NOT NULL,
                frequency TEXT NOT NULL CHECK (frequency IN ('daily', 'weekly', 'monthly', 'yearly','one-time')),
                date TIMESTAMPTZ NOT NULL
            );

            CREATE TABLE IF NOT EXISTS expenses (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                description TEXT NOT NULL,
                amount NUMERIC(12, 2) NOT NULL,
                frequency TEXT NOT NULL CHECK (frequency IN ('daily', 'weekly', 'monthly', 'yearly','one-time')),
                category TEXT NOT NULL CHECK (category IN ('food', 'transportation', 'entertainment', 'utilities','healthcare', 'education' ,'accommodation', 'miscellaneous')),
                date TIMESTAMPTZ NOT NULL
            );

            CREATE TABLE IF NOT EXISTS savings_goal (
                id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
                name TEXT NOT NULL,
                target_amount NUMERIC(12, 2) NOT NULL,
                current_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
                deadline TIMESTAMPTZ NOT NULL,
                description TEXT
            );
        `).then (() => undefined).catch((error) => {
            db.initPromise = undefined;
            throw error;
        });
    }
    return db.initPromise;
}