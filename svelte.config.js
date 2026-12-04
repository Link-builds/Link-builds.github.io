import adapter from '@sveltejs/adapter-auto';

const dev = process.env.NODE_ENV === 'development';

export default {
  kit: {
    adapter: adapter({
      pages: 'build',
      assets: 'build',
      fallback: undefined,
      strict: true
    }),
    paths: {
      // Needed if your site lives at username.github.io/repo-name
      // Leave empty if using a custom domain or username.github.io
      base: dev ? '' : process.env.BASE_PATH
    }
  }
};

