const handler = {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
};

export default handler;
