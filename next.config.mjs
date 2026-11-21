import { createMDX } from 'fumadocs-mdx/next';
import { withVercelToolbar } from '@vercel/toolbar/plugins/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
};

export default withMDX(config);
