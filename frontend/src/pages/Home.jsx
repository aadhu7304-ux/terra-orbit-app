import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSectionWithPromptInputDemo from '../components/HeroSectionWithPromptInputDemo';
import FeatureHighlights from '../components/FeatureHighlights';
import HowItWorksSteps from '../components/HowItWorksSteps';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const ComponentPreviewGallery = lazy(() => import('../components/ComponentPreviewGallery'));

function GallerySkeleton() {
  return (
    <div className="py-20 px-6 md:px-8 bg-gradient-to-b from-slate-50 via-white to-blue-50/40">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col items-center gap-4 mb-12">
          <div className="h-6 w-32 bg-slate-200 rounded-full animate-pulse" />
          <div className="h-10 w-80 bg-slate-200 rounded-xl animate-pulse" />
          <div className="h-5 w-64 bg-slate-100 rounded-lg animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden animate-pulse"
            >
              <div className="h-52 bg-slate-900/80 rounded-t-2xl" />
              <div className="px-5 py-5 space-y-2">
                <div className="h-4 w-32 bg-slate-200 rounded-md" />
                <div className="h-3 w-full bg-slate-100 rounded-md" />
                <div className="h-3 w-3/4 bg-slate-100 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="min-h-screen w-full bg-white font-inter"
    >
      <Header />
      <main className="flex flex-col">
        <HeroSectionWithPromptInputDemo />
        <FeatureHighlights />
        <HowItWorksSteps />
        <Suspense fallback={<GallerySkeleton />}>
          <ComponentPreviewGallery />
        </Suspense>
        <CTASection />
      </main>
      <Footer />
    </motion.div>
  );
}

export default Home;
