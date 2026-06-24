import './framer/styles.css'
import './site.css'

import { PaintBrush, Brain, City, PlugsConnected } from '@phosphor-icons/react'

import Navigation from './framer/navigation'
import DynamicInfo from './framer/dynamic-info'
import Footer from './framer/footer'
import Button from './framer/button'
import CmsButton from './framer/cms-button'
import MacMockup from './framer/mac-mockup'
import PageDivider from './framer/page-divider'

export default function App() {
  return (
    <div className="fermo-page framer-BwdzV">
      {/* Fixed floating navigation (left) */}
      <div className="fermo-nav">
        <Navigation.Responsive variants={{ base: 'Navigation mobile', md: 'Navigation' }} />
      </div>

      {/* Fixed dynamic-island (top centre) */}
      <div className="fermo-island">
        <DynamicInfo
          variant="Dynamic Content"
          name="James Doe"
          info="Designer"
          availability="Available"
        />
      </div>

      <main className="fermo-content">
        {/* ============================ HERO ============================ */}
        <section className="fermo-hero" id="home">
          <h1 className="ftext ftext--title">Hello 👋, I'm James Doe.</h1>

          <div className="fermo-hero__text">
            <div className="fermo-hero__group">
              <div className="fermo-line">
                <p className="ftext ftext--body">A dedicated designer</p>
                <PaintBrush className="fermo-ic" weight="regular" />
                <p className="ftext ftext--body">crafting experiences that inspire.</p>
                <Brain className="fermo-ic" weight="regular" />
              </div>
              <div className="fermo-line">
                <p className="ftext ftext--body">I call Los Angeles my home</p>
                <City className="fermo-ic" weight="regular" />
                <p className="ftext ftext--body">where history meets creativity.</p>
              </div>
            </div>

            <p className="ftext ftext--body">
              In my free time I explore the world through travel and capture moments with my camera.
            </p>

            <div className="fermo-line">
              <p className="ftext ftext--body">Fluent in English and Italian, I love connecting</p>
              <PlugsConnected className="fermo-ic" weight="regular" />
              <p className="ftext ftext--body">with people from all walks of life.</p>
            </div>
          </div>

          <div className="fermo-cta">
            <Button className="fermo-btn fermo-btn--primary" variant="Primary" labelText="Schedule a call" iconLeft={false} link="#" />
            <Button className="fermo-btn fermo-btn--secondary" variant="Scondary" labelText="jamesdoe@mail.com" iconLeft={false} link="mailto:jamesdoe@mail.com" />
          </div>
        </section>

        <PageDivider.Responsive className="fermo-divider" uK_o4caD_="rgba(5, 5, 5, 0.1)" />

        {/* ========================= EXPERIENCE ======================== */}
        <section className="fermo-exp" id="experience">
          <h2 className="ftext ftext--title">Now</h2>
          <div className="fermo-exp__text">
            <p className="ftext ftext--body">
              <span className="ftext--ink">Currently working as a Senior Web Designer at </span>
              <a className="fchip" href="https://framer.com" target="_blank" rel="noopener noreferrer">PixelCraft Studio</a>
              <span>, leading projects focused on creating intuitive, accessible, and visually engaging digital experiences. Collaborating closely with developers and product teams to deliver innovative solutions that enhance user satisfaction.</span>
            </p>
          </div>
          <div className="fermo-cta">
            <Button className="fermo-btn fermo-btn--primary" variant="Primary" labelText="Download CV" iconLeft={false} link="#" />
            <Button className="fermo-btn fermo-btn--secondary" variant="Scondary" labelText="See full experience" iconLeft={false} link="#" />
          </div>
        </section>

        <PageDivider.Responsive className="fermo-divider" uK_o4caD_="rgba(5, 5, 5, 0.1)" />

        {/* =========================== WORKS =========================== */}
        <section className="fermo-works" id="works">
          <div className="fermo-works__head">
            <CmsButton variant="Variant 1" title="Work's" link="#" />
          </div>
          <div className="fermo-works__list">
            <div className="fermo-device">
              <MacMockup.Responsive />
            </div>
          </div>
        </section>

        {/* =========================== FOOTER ========================== */}
        <Footer.Responsive
          className="fermo-footer"
          variants={{ base: 'Phone', md: 'Tablet', xl: 'Desktop', '2xl': 'Desktop L' }}
        />
      </main>
    </div>
  )
}
