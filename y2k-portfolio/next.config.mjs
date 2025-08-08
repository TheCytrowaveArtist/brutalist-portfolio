import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx']
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    // Avoid injecting MDX provider to keep bundle simpler
    providerImportSource: undefined
  }
});

export default withMDX(nextConfig);