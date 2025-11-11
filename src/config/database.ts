let count = 1

export default () => ({
    type: 'postgres',
    port: ++count ,
    dataBaseConfig: {
        host: process.env.host || 'localhost',
        port: process.env.de_port|| 5432,
        ppap: ++count,
        username: 'postgres',
        password: process.env.DB_PASSWORD || 'pp',
        database: process.env.DB_DATABASE || 'postgres',
        synchronize: true,
    }
});