const { Client } = require('pg');

/**
 * Database helper to manage connections and queries.
 * Uses 'pg' client for PostgreSQL.
 */
class DatabaseHelper {
    constructor() {
        this.client = new Client({
            connectionString: process.env.DB_CONNECTION_STRING,
        });
    }

    async connect() {
        await this.client.connect();
    }

    async disconnect() {
        await this.client.end();
    }

    /**
     * Execute a query.
     * @param {string} text - SQL query text
     * @param {any[]} [params] - Query parameters
     */
    async query(text, params) {
        return await this.client.query(text, params);
    }
}

module.exports = { DatabaseHelper };
