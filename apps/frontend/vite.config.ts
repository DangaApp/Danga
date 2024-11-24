import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	resolve: {
		alias: {
			'@shared': '/packages/shared/src'
		}
	},
	server: {
		proxy: {
			'/api': {
				target: 'http://localhost:3000', // Backend server
				changeOrigin: true,
				rewrite: (path: string) => path.replace(/^\/api/, '')
			}
		}
	}
});
