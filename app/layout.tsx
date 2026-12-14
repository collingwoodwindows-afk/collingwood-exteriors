import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Newsreader } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { MobileCta } from '@/components/site/mobile-cta'
import {site} from '@/lib/site'
import {isReview} from '@/lib/seo'
import './globals.css'
const geist=Geist({subsets:['latin'],variable:'--font-geist'})
const geistMono=Geist_Mono({subsets:['latin'],variable:'--font-geist-mono'})
const newsreader=Newsreader({subsets:['latin'],style:['normal','italic'],axes:['opsz'],variable:'--font-newsreader'})
export const metadata:Metadata={metadataBase:new URL(site.url),robots:isReview?{index:false,follow:false}:{index:true,follow:true},alternates:{canonical:'/'},title:{default:'Stone, Railings & Landscape Lighting | Collingwood Exteriors',template:'%s | Collingwood Exteriors'},description:site.description,openGraph:{siteName:site.name,title:site.name,description:site.description,locale:'en_CA',type:'website',images:[{url:'/work/hero-dusk.jpg',alt:'A Georgian Bay terrace at dusk'}]}}
export const viewport:Viewport={themeColor:'#161A17'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-CA" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable} bg-background`}><body className="font-sans"><a href="#main-content" className="skip-link">Skip to content</a><SiteHeader/>{children}<SiteFooter/><MobileCta/></body></html>}
