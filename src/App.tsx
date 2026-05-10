/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MainLayout } from './components/Layout/MainLayout';
import { EditDistanceFeature } from './features/EditDistance/EditDistance';

export default function App() {
  return (
    <MainLayout>
      <EditDistanceFeature />
    </MainLayout>
  );
}
