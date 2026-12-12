import { HereViewStateInterface } from '@mapconductor/js-for-here';
export { HereActualCircle, HereActualGroundImage, HereActualMarker, HereActualPolygon, HereActualPolyline, HereConfig, HereDesignId, HereMapDesign, HereMapDesignType, HereMapDesignTypeChangeHandler, HereMapViewController, HereMapViewControllerInterface, HereMapViewControllerStore, HereProvider, HereViewHolder, HereViewInitOptions, ZoomAltitudeConverter, geoPointFromLatLng, getHerePlatform, lookAtToMapCameraPosition, mapCameraPositionFrom, setHerePlatform, toAnchor2D, toGeoCoordinates, toGeoPoint, toGeoRect, toGeoRectBounds, toHereDisplayCamera, toHereLookAtData, toMapImage } from '@mapconductor/js-for-here';
export { useHereViewState } from './state.js';
import * as react from 'react';
import { CSSProperties, ReactNode } from 'react';
import { MapViewBaseProps, GeoRectBounds, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions } from '@mapconductor/js-sdk-core';
export { HereViewState, HereViewStateInterface, HereViewStateParams } from '@mapconductor/js-for-here/state';

interface HereMapView2DProps extends MapViewBaseProps<HereViewStateInterface> {
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning/zooming so the viewport cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    /** Optional pixel ratio override (default: devicePixelRatio). */
    pixelRatio?: number;
    /** Tiling options for large marker sets (renders them as a raster overlay). */
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    /**
     * The HERE `H.service.Platform` instance configured with your credentials.
     * If omitted, a default unauthenticated platform is constructed. Provide
     * this from your own code so that the host page keeps control of HERE
     * credentials (mirrors AndroidManifest's `HERE_ACCESS_KEY_ID/SECRET`).
     */
    platform?: H.service.Platform;
    className?: string;
    containerStyle?: CSSProperties;
    onError?: (error: Error) => void;
    children?: ReactNode;
}
declare function HereMapView2D({ state, mapStyle, onStyleDiagnostics, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, minZoom, maxZoom, restrictBounds, cameraRestriction, pixelRatio, platform, markerTilingOptions, polylineTilingOptions, circleTilingOptions, className, containerStyle, onError, children, }: HereMapView2DProps): react.JSX.Element;

export { HereMapView2D };
export type { HereMapView2DProps };
