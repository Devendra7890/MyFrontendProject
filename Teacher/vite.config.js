import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    tailwindcss(),

  ],
  
})


// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';
// import path from 'path';

// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss()
//   ],
//   resolve: {
//     alias: {
//       '@shared': path.resolve(__dirname, '../shared-components')  // ✅ Alias for shared component usage
//     }
//   },
//   server: {
//     fs: {
//       allow: ['..']  // ✅ Allow access to parent directory like shared-components
//     }
//   }
// });
