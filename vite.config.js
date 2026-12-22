import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const HOME_VISIT_DOCTOR_PATHS = new Set(['/services/home-visit-doctor', '/services/home-visit-doctor/']);
const HOME_ALIAS_PATHS = new Set(['/Home', '/Home/']);
const SERVICES_TRAILING_SLASH = '/services/';

const redirectHomeVisitDoctor = (req, res, next) => {
  const path = req.url?.split('?')[0];
  if (HOME_VISIT_DOCTOR_PATHS.has(path)) {
    res.statusCode = 301;
    res.setHeader('Location', '/services/doctor-at-home');
    res.end();
    return;
  }
  if (HOME_ALIAS_PATHS.has(path)) {
    res.statusCode = 301;
    res.setHeader('Location', '/');
    res.end();
    return;
  }
  if (path === SERVICES_TRAILING_SLASH) {
    res.statusCode = 301;
    res.setHeader('Location', '/services');
    res.end();
    return;
  }
  next();
};

const homeVisitDoctorRedirect = () => ({
  name: 'home-visit-doctor-redirect',
  configureServer(server) {
    server.middlewares.use(redirectHomeVisitDoctor);
  },
  configurePreviewServer(server) {
    server.middlewares.use(redirectHomeVisitDoctor);
  },
});

export default defineConfig({
  plugins: [homeVisitDoctorRedirect(), react(), tailwindcss()],
  build: {
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('serviceOverrides') || id.includes('serviceManualOverrides')) {
            return 'service-data';
          }
          if (id.includes('blogPostContent')) {
            return 'blog-data';
          }
          if (id.includes('servicesCatalog')) {
            return 'services-catalog';
          }
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'motion';
            if (id.includes('swiper')) return 'swiper';
            if (id.includes('react-icons')) return 'icons';
            if (id.includes('@emailjs')) return 'emailjs';
          }
        },
      },
    },
  },
  server: {
    warmup: {
      clientFiles: ['./src/main.jsx', './src/App.jsx', './src/Pages/Home.jsx', './src/Component/Header.jsx'],
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
    exclude: ['react-icons/si', 'react-icons/fa6'],
  },
});
