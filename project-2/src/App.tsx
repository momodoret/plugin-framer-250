// Fermo portfolio — Projet 2
// Assembled exclusively from the Framer "Design to AI" component exports
// shipped in the ZIP. Each section component carries its own content and
// bundled Framer runtime. Per the component .md docs every export is wrapped
// in a LayoutIsland (isolated framer-motion LayoutGroup) and the multi-variant
// components (Navigation, Footer) are driven by ResponsiveWrapper.

import Navigation from './components/Navigation/Navigation.js'
import DynamicInfo from './components/DynamicInfo/DynamicInfo.js'
// DynamicInfo fetches live weather; its bundled runtime requires a
// FetchClientProvider in context (normally injected by Framer's page root).
import { FetchClientProvider } from './components/DynamicInfo/_framer-runtime.js'
import Hero from './components/Hero/Hero.js'
import Experience from './components/Experience/Experience.js'
import Works from './components/Works/Works.js'
import Footer from './components/Footer/Footer.js'
import PageDivider from './components/PageDivider/Page.js'

import LayoutIsland from './utils/LayoutIsland'
import ResponsiveWrapper from './utils/ResponsiveWrapper'

import './app.css'

export default function App() {
  return (
    <div className="fermo-page">
      {/* Fixed floating navigation (left) */}
      <div className="fermo-nav">
        <LayoutIsland>
          <ResponsiveWrapper
            Component={Navigation as any}
            variants={{ base: 'Navigation mobile', xl: 'Navigation' }}
          />
        </LayoutIsland>
      </div>

      {/* Fixed dynamic-island (top centre) */}
      <div className="fermo-island">
        <LayoutIsland>
          <FetchClientProvider>
            <DynamicInfo variant="Dynamic Content" />
          </FetchClientProvider>
        </LayoutIsland>
      </div>

      <main className="fermo-content">
        <section className="fermo-section fermo-section--hero">
          <LayoutIsland><Hero /></LayoutIsland>
        </section>

        <div className="fermo-section fermo-divider">
          <LayoutIsland><PageDivider /></LayoutIsland>
        </div>

        <section className="fermo-section">
          <LayoutIsland><Experience /></LayoutIsland>
        </section>

        <div className="fermo-section fermo-divider">
          <LayoutIsland><PageDivider /></LayoutIsland>
        </div>

        <section className="fermo-section fermo-section--works">
          <LayoutIsland><Works /></LayoutIsland>
        </section>

        <div className="fermo-section fermo-footer">
          <LayoutIsland>
            <ResponsiveWrapper
              Component={Footer as any}
              variants={{ base: 'Phone', md: 'Tablet', lg: 'Desktop', xl: 'Desktop L' }}
            />
          </LayoutIsland>
        </div>
      </main>
    </div>
  )
}
