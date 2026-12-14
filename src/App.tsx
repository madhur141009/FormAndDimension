import React, { Suspense } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { Navigation } from "@/components/Navigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorEnhancement } from "@/components/CursorEnhancement";
import { SceneTransition } from "@/components/SceneTransition";
import { HeroScene } from "@/components/HeroScene";
import { RegenerationScene } from "@/components/RegenerationScene";
import { TypographyScene } from "@/components/TypographyScene";
import { ObjectArchiveScene } from "@/components/ObjectArchiveScene";
import { KeepsakeScene } from "@/components/KeepsakeScene";
import { LayeredWorldScene } from "@/components/LayeredWorldScene";
import { MotionLabScene } from "@/components/MotionLabScene";
import { DepthGalleryScene } from "@/components/DepthGalleryScene";
import { TransformationScene } from "@/components/TransformationScene";
import { FinaleScene } from "@/components/FinaleScene";

// Dynamically import the persistent React Three Fiber 3D flythrough stage
const ParticleEnvironment = React.lazy(() =>
  import("@/components/ParticleEnvironment").then((m) => ({
    default: m.ParticleEnvironment,
  }))
);

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <a href="#main-journey" className="skip-link">
          Skip to spatial experience
        </a>

        {/* Layer 0: Persistent GPU ShaderGradient + fine organic grain */}
        <BackgroundEffects />

        {/* Layer 1: Unified React Three Fiber 3D Flythrough Sculpture (strictly behind content) */}
        <Suspense fallback={null}>
          <ParticleEnvironment />
        </Suspense>

        {/* Layer 40: Minimal desktop-only editorial cursor reticle */}
        <CursorEnhancement />

        {/* Layer 50: Minimal navigation & scroll progress rail */}
        <Navigation />
        <ScrollProgress />

        {/* Layer 10: Continuous 10-scene scroll-driven visual journey */}
        <main id="main-journey" className="relative z-10 w-full">
          {/* Scene 01 — Immersive 3D Opening */}
          <HeroScene />

          {/* Boundary 01 -> 02: Particle Dissolution + Ember Burst + Multi-Depth Parallax */}
          <SceneTransition
            variant="ember-dissolve"
            code="01 → 02"
            fromLabel="Form Studies"
            toLabel="Fragment No. 01"
          />

          {/* Scene 02 — Particle Regeneration Environment */}
          <RegenerationScene />

          {/* Boundary 02 -> 03: Layered Background Reconstruction + SVG Path Drawing */}
          <SceneTransition
            variant="strata-blueprint"
            code="02 → 03"
            fromLabel="Fragment No. 01"
            toLabel="The Art of Composition"
          />

          {/* Scene 03 — Typographic Playground + Liquid Cursor Reveal + Pretext */}
          <TypographyScene />

          {/* Boundary 03 -> 04: Horizontal Scroll-Driven Lateral Pan + Sliding Shutters */}
          <SceneTransition
            variant="lateral-shutters"
            code="03 → 04"
            fromLabel="The Art of Composition"
            toLabel="The Object Archive"
          />

          {/* Scene 04 — Abstract Object Archive (GSAP ScrollTrigger Pinned Stage + 3D Flip + Holo Foil) */}
          <ObjectArchiveScene />

          {/* Boundary 04 -> 05: Expanding Radial Iris Mask + Glow Ring */}
          <SceneTransition
            variant="radial-iris"
            code="04 → 05"
            fromLabel="The Object Archive"
            toLabel="Digital Keepsakes"
          />

          {/* Scene 05 — Digital Keepsake Experience (10-Step Museum Vitrine) */}
          <KeepsakeScene />

          {/* Boundary 05 -> 06: Glass-Panel Separation + Torn-Paper Organic Clip-Path */}
          <SceneTransition
            variant="glass-torn-paper"
            code="05 → 06"
            fromLabel="Digital Keepsakes"
            toLabel="Material Stories"
          />

          {/* Scene 06 — Layered Paper & Glass Architectural World */}
          <LayeredWorldScene />

          {/* Boundary 06 -> 07: Fluid Transformation + Full-Screen Image Masking */}
          <SceneTransition
            variant="fluid-image-mask"
            code="06 → 07"
            fromLabel="Material Stories"
            toLabel="Visual Experiments"
          />

          {/* Scene 07 — Experimental Motion Lab + Live DOM Shader Displacement */}
          <MotionLabScene />

          {/* Boundary 07 -> 08: 3D Perspective Tilt + Fragment Assembly */}
          <SceneTransition
            variant="perspective-shards"
            code="07 → 08"
            fromLabel="Visual Experiments"
            toLabel="Spatial Explorations"
          />

          {/* Scene 08 — Immersive Asymmetrical Depth Gallery + Plate Viewer */}
          <DepthGalleryScene />

          {/* Boundary 08 -> 09: Sweeping Luminous Energy Wave + Fire-Ember Burst */}
          <SceneTransition
            variant="energy-fire-wave"
            code="08 → 09"
            fromLabel="Spatial Explorations"
            toLabel="Beyond Dimensions"
          />

          {/* Scene 09 — Cinematic World Transformation + Spark/3D Dissolve */}
          <TransformationScene />

          {/* Boundary 09 -> 10: Calm Particle Reconstitution & Settling Horizon */}
          <SceneTransition
            variant="calm-reconstitution"
            code="09 → 10"
            fromLabel="Beyond Dimensions"
            toLabel="Final Impressions"
          />

          {/* Scene 10 — Final Cinematic Signature & Minimal Editorial Footer */}
          <FinaleScene />
        </main>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}

export default App;
