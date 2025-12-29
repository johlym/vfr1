import { Controller } from "@hotwired/stimulus";
import L from "leaflet";

export default class extends Controller {
  connect() {
    const IMAGE_WIDTH  = 17689;
    const IMAGE_HEIGHT = 12333;
    const MAX_ZOOM = 8;

    this.map = L.map(this.element, {
      minZoom: 4,
      maxZoom: MAX_ZOOM,
      zoomControl: true,
      attributionControl: false
    });

    const southWest = this.map.unproject([0, IMAGE_HEIGHT], MAX_ZOOM);
    const northEast = this.map.unproject([IMAGE_WIDTH, 0], MAX_ZOOM);
    const bounds = L.latLngBounds(southWest, northEast);

    L.tileLayer('./out_tiles/{z}/{y}/{x}.jpg', {
      tileSize: 128,
      minZoom: 4,
      maxZoom: MAX_ZOOM,
      maxNativeZoom: MAX_ZOOM,
      bounds: bounds,
      noWrap: true,
      errorTileUrl: './out_tiles/blank.png'
    }).addTo(this.map);

    this.map.fitBounds(bounds);
    this.map.setMaxBounds(bounds);
  }

  disconnect() {
    if (this.map) {
      this.map.remove();
    }
  }
}