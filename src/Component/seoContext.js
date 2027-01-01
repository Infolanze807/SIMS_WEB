import { createContext } from 'react';

// During prerender, Seo writes its props here so the build script can put them in <head>.
export const SeoContext = createContext(null);
