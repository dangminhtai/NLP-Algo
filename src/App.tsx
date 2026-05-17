/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MainLayout } from './components/Layout/MainLayout';
import { EditDistanceFeature } from './features/EditDistance/EditDistance';
import { NGramFeature } from './features/NGram/NGramFeature';
import { TheoryFeature } from './features/Theory/TheoryFeature';

export default function App() {
  const [activeTab, setActiveTab] = useState('theory'); // make theory active by default to showcase it

  return (
    <MainLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'levenshtein' && <EditDistanceFeature />}
      {activeTab === 'ngram' && <NGramFeature />}
      {activeTab === 'theory' && <TheoryFeature />}
    </MainLayout>
  );
}
