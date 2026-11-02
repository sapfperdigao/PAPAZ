import { useCallback, useEffect, useMemo, useRef } from 'react';
import { Platform, View } from 'react-native';
import { WebView } from 'react-native-webview';

export type MapPoint = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  zone?: string | null;
  consensus?: number | null;
};

// Cross-platform restaurant map: one Leaflet/OSM HTML document rendered in a
// WebView on native and an <iframe srcDoc> on web. Avoids the react-native-maps
// native/web split — same map everywhere, free OSM tiles, no API key. Markers
// are clustered; tapping one calls onSelect(id) via postMessage.
function buildHtml(points: MapPoint[]): string {
  const data = JSON.stringify(
    points.map((p) => ({
      id: p.id,
      name: p.name,
      lat: p.latitude,
      lon: p.longitude,
      zone: p.zone ?? '',
      score: p.consensus ?? null,
    })),
  );
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css" />
<link rel="stylesheet" href="https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css" />
<style>
  html, body, #map { height: 100%; margin: 0; background: #F3F6FC; }
  .papaz-pin {
    background: #1446C8; width: 16px; height: 16px; border-radius: 9999px;
    border: 2px solid #fff; box-shadow: 0 1px 4px rgba(10,26,63,.4);
  }
  .leaflet-popup-content { font-family: system-ui, sans-serif; margin: 10px 12px; }
  .pp-name { font-weight: 700; color: #0A1A3F; }
  .pp-score { display:inline-block; margin-top:4px; background:#F4B740; color:#0A1A3F;
    font-weight:700; font-size:12px; border-radius:6px; padding:1px 6px; }
  .pp-open { display:block; margin-top:8px; color:#1446C8; font-weight:600; text-decoration:none; }
</style>
</head>
<body>
<div id="map"></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js"></script>
<script>
  var DATA = ${data};
  function send(id) {
    var msg = JSON.stringify({ id: id });
    try { if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(msg); } catch (e) {}
    try { if (window.parent && window.parent !== window) window.parent.postMessage(msg, '*'); } catch (e) {}
  }
  var map = L.map('map', { zoomControl: true }).setView([39.5, -8.2], 6);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, attribution: '© OpenStreetMap'
  }).addTo(map);
  var icon = L.divIcon({ className: '', html: '<div class="papaz-pin"></div>', iconSize: [16,16], iconAnchor: [8,8] });
  var cluster = L.markerClusterGroup({ maxClusterRadius: 45 });
  var bounds = [];
  DATA.forEach(function (d) {
    if (typeof d.lat !== 'number' || typeof d.lon !== 'number') return;
    var m = L.marker([d.lat, d.lon], { icon: icon });
    var score = d.score != null ? '<span class="pp-score">' + d.score.toFixed(1) + '</span>' : '';
    var zone = d.zone ? '<div style="color:#5B6B8C;font-size:12px">' + d.zone + '</div>' : '';
    m.bindPopup('<div class="pp-name">' + d.name + '</div>' + zone + score +
      '<a class="pp-open" href="#" onclick="send(\\'' + d.id + '\\');return false;">Open →</a>');
    bounds.push([d.lat, d.lon]);
    cluster.addLayer(m);
  });
  map.addLayer(cluster);
  if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] });
</script>
</body>
</html>`;
}

export function RestaurantMap({
  points,
  onSelect,
}: {
  points: MapPoint[];
  onSelect: (id: string) => void;
}) {
  const html = useMemo(() => buildHtml(points), [points]);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const handleId = useCallback(
    (raw: string) => {
      try {
        const { id } = JSON.parse(raw);
        if (id) onSelect(id);
      } catch (e) {
        /* ignore */
      }
    },
    [onSelect],
  );

  // Web: listen for the iframe's postMessage.
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const listener = (e: MessageEvent) => handleId(String(e.data));
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  }, [handleId]);

  if (Platform.OS === 'web') {
    return (
      <View style={{ flex: 1 }}>
        <iframe
          ref={iframeRef}
          srcDoc={html}
          style={{ border: 'none', width: '100%', height: '100%' }}
          title="Restaurant map"
        />
      </View>
    );
  }

  return (
    <WebView
      originWhitelist={['*']}
      source={{ html }}
      onMessage={(e) => handleId(e.nativeEvent.data)}
      style={{ flex: 1 }}
    />
  );
}
