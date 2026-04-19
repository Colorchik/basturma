import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  html: { title: 'Basturmator',favicon: 'https://i.pinimg.com/474x/df/64/6a/df646a3b7d7052092a0cffa15ec1456c.jpg?nii=t' },
});