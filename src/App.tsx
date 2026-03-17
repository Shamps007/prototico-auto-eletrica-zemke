/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FloatingNavbar } from "./components/FloatingNavbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { BatteryFinder } from "./components/BatteryFinder";
import { Stats } from "./components/Stats";
import { Footer } from "./components/Footer";
import { FloatingDock } from "./components/FloatingDock";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-100 font-sans text-black selection:bg-zemke-yellow selection:text-black">
      <FloatingNavbar />
      <Hero />
      <Services />
      <BatteryFinder />
      <Stats />
      <Footer />
      <FloatingDock />
    </div>
  );
}
