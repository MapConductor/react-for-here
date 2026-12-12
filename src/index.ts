// The map logic (controller, renderers, designs, view state) is
// @mapconductor/js-for-here, shared with vue-for-here. This package adds the
// React map view and the React view-state hook, and re-exports the rest.
//
// HERE Maps API for JavaScript provider for the MapConductor React SDK.
//
// Class and module names mirror the sibling Android SDK
// (`android-for-here/.../com/mapconductor/here/*`).

export { HereMapDesign } from '@mapconductor/js-for-here';
export type { HereMapDesignType } from '@mapconductor/js-for-here';

export { HereViewHolder } from '@mapconductor/js-for-here';

export { HereViewState, useHereViewState } from './HereViewState';
export type { HereViewStateInterface, HereViewStateParams } from './HereViewState';

export { HereProvider } from '@mapconductor/js-for-here';
export type { HereConfig } from '@mapconductor/js-for-here';

export { HereMapView2D } from './HereMapView2D.web';
export type { HereMapView2DProps } from './HereMapView2D.web';

export { HereMapViewController, HereDesignId } from '@mapconductor/js-for-here';
export type { HereMapDesignTypeChangeHandler } from '@mapconductor/js-for-here';
export type { HereMapViewControllerInterface } from '@mapconductor/js-for-here';

export { HereMapViewControllerStore, setHerePlatform, getHerePlatform } from '@mapconductor/js-for-here';

export type {
  HereActualMarker,
  HereActualPolyline,
  HereActualPolygon,
  HereActualCircle,
  HereActualGroundImage,
} from '@mapconductor/js-for-here';

export { ZoomAltitudeConverter } from '@mapconductor/js-for-here';
export {
  toHereDisplayCamera,
  toHereLookAtData,
  mapCameraPositionFrom,
  lookAtToMapCameraPosition,
} from '@mapconductor/js-for-here';
export { toGeoCoordinates, toGeoPoint, geoPointFromLatLng } from '@mapconductor/js-for-here';
export { toGeoRect, toGeoRectBounds } from '@mapconductor/js-for-here';
export { toMapImage, toAnchor2D } from '@mapconductor/js-for-here';
export type { HereViewInitOptions } from '@mapconductor/js-for-here';
