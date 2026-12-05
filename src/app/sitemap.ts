import type {MetadataRoute} from 'next';
import {getPublicCatalog} from '@/lib/public-catalog';
import {getProjects} from '@/lib/public-business';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,'');if(!base)return [];const [{services},projects]=await Promise.all([getPublicCatalog(),getProjects()]);return ['', '/services','/pricing','/portfolio','/about','/faq','/terms','/privacy',...services.map(s=>'/services/'+s.slug),...projects.map(p=>'/portfolio/'+p.slug)].map(path=>({url:base+path}));}
