export default () => ({
  app: {
    port: parseInt(process.env.PORT ?? '3000', 10),
    nodeEnv: process.env.NODE_ENV ?? 'development',
  },
  mongo: {
    uri: process.env.MONGO_URI ?? 'mongodb://localhost:27017/sport_events',
  },
});
