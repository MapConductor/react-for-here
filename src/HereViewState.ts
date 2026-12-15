import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  HereViewState,
  type HereViewStateInterface,
  type HereViewStateParams,
} from '@mapconductor/js-for-here/state';

// The view state itself lives in @mapconductor/js-for-here, shared with
// vue-for-here. Only the React hook stays here.
export { HereViewState };
export type { HereViewStateInterface, HereViewStateParams };

export function useHereViewState(params: HereViewStateParams = {}): HereViewStateInterface {
  const [state] = useState(() => new HereViewState(params));
  useObservedMapViewState(state);
  return state;
}
