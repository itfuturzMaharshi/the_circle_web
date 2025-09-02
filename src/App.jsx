import React from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import Meaning from './components/Meaning';
import MissionVision from './components/MissionVision';
import CoreValues from './components/CoreValues';
import Pillars from './components/Pillars';
import Cares from './components/Cares';
import SetsApart from './components/SetsApart';
import GrowthSeries from './components/GrowthSeries';
import Gatherings from './components/Gatherings';
import FamilyMoments from './components/FamilyMoments';
import Celebrations from './components/Celebrations';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <Meaning />
      <MissionVision />
      <CoreValues />
      <Pillars />
      <Cares />
      <SetsApart />
      <GrowthSeries />
      <Gatherings />
      <FamilyMoments />
      <Celebrations />
      {/* <CallToAction /> */}
      <Footer />
    </div>
  );
};

export default App;