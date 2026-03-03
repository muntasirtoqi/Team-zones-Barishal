// Initialize map
var map = L.map('map').setView([22.7, 90.35], 8);

// Base layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Load total Barishal zone first
fetch("assets/data/barishal_boundary.geojson")
.then(res => res.json())
.then(barishalTotal => {
    L.geoJSON(barishalTotal, {
        style: {
            color: "green",
            fillColor: "green",
            weight: 2,
            fillOpacity: 0.2
        }
    }).addTo(map);
});

// Load zone data
fetch("assets/data/barishalA.json")
.then(res => res.json())
.then(zoneData => {

    // Load Barishal boundary
    fetch("assets/data/barishal_boundary.geojson")
    .then(res => res.json())
    .then(boundaryData => {

        // Add boundary
        L.geoJSON(boundaryData, {
            style: {
                color: "black",
                weight: 2,
                fillOpacity: 0.05
            }
        }).addTo(map);

        // -------------------------------
        // POLYGON DEFINITIONS
        // -------------------------------
        var unitPolygons = [
            {
                unit_name: "Barishal General Hospital",
                coordinates: [
                    [22.7717, 90.0708],[22.7902, 90.1617],[22.7275, 90.3327],
                    [22.7270, 90.3787],[22.8612, 90.4284],[22.8873, 90.5378],
                    [22.8732, 90.6013],[22.8092, 90.6380],[22.7524, 90.5580],
                    [22.6809, 90.3667],[22.6835, 90.3373],[22.7307, 90.0995],
                    [22.7717, 90.0708]
                ]
            },
            {
                unit_name: "Bhola Sadar",
                coordinates: [
                    [22.6728, 90.5775],[22.6993, 90.6365],[22.7825, 90.6419],
                    [22.7747, 90.6519],[22.7036, 90.6465],[22.6695, 90.6787],
                    [22.6114, 90.7412],[22.6022, 90.7524],[22.5786, 90.7502],
                    [22.5031, 90.7214],[22.4947, 90.7923],[22.4907, 90.7263],
                    [22.4963, 90.7106],[22.5783, 90.6603],[22.6166, 90.5878],
                    [22.6728, 90.5775]
                ]
            },
            {
                unit_name: "Charfassion",
                coordinates: [
                    [22.2004, 90.6739],[22.1920, 90.7643],[22.2666, 90.9813],
                    [22.2138, 90.9571],[22.0290, 90.6861],[21.9906, 90.7040],
                    [21.9097, 90.7515],[21.9105, 90.7328],[21.9869, 90.6768],
                    [21.9941, 90.6285],[22.0278, 90.6693],[22.1762, 90.7540],
                    [22.1847, 90.6723],[22.2004, 90.6739]
                ]
            },
            {
                unit_name: "Lalmohon",
                coordinates: [
                    [22.3947, 90.6894],[22.4339, 90.7689],[22.4215, 90.8612],
                    [22.3429, 90.8333],[22.2640, 90.8178],[22.2635, 90.7090],
                    [22.3503, 90.6828],[22.3947, 90.6894]
                ]
            },
            {
                unit_name: "Golachipa",
                coordinates: [
                    [22.2443, 90.3921],[22.2658, 90.4378],[22.3053, 90.5236],
                    [22.2755, 90.5876],[22.2076, 90.5239],[22.1026, 90.5856],
                    [21.9699, 90.5063],[21.8986, 90.4155],[21.9550, 90.3614],
                    [22.0071, 90.3960],[22.0480, 90.4420],[22.0840, 90.4155],
                    [22.1624, 90.4051],[22.2443, 90.3921]
                ]
            },
            {
                unit_name: "Patuakhali Sadar",
                coordinates: [
                    [22.3506,90.2689],[22.3742,90.3195],[22.5121,90.4597],
		    [22.5378,90.5219],[22.4962,90.5481],[22.4301,90.5191],
                    [22.4256,90.5677],[22.3922,90.5976],[22.2886,90.4122],
                    [22.2199,90.2743],[21.9583,90.2558],[21.9008,90.2368],
                    [21.8280,90.1911],[21.8497,90.0970],[21.9229,90.1192],
                    [21.9558,90.1372],[21.9927,90.1973],[22.1343,90.2236],
                    [22.2303,90.2254],[22.3506,90.2689]
                ]
            }
        ];

        // Shades of green for units
        const unitColors = ["#4daf4a","#66c266","#99e699","#33a02c","#78c679","#b2fba0"];

        // Red icon for markers
        const redIcon = L.icon({
            iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
            shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34]
        });

        const zoneMarkerZoomLevel = 9;
        const territoryMarkerZoomLevel = 11;

        unitPolygons.forEach((unit, index) => {

            const polygon = L.polygon(unit.coordinates, {
                color: unitColors[index],
                fillColor: unitColors[index],
                weight: 1,
                fillOpacity: 0.6
            }).addTo(map);

            const center = polygon.getBounds().getCenter();
            const zoneMarker = L.marker(center, { icon: redIcon });

            const territoryMarkers = [];

            function updateVisibility() {
                if (map.getZoom() >= zoneMarkerZoomLevel) {
                    if (!map.hasLayer(zoneMarker)) zoneMarker.addTo(map);
                } else {
                    if (map.hasLayer(zoneMarker)) map.removeLayer(zoneMarker);
                }

                territoryMarkers.forEach(m => {
                    if (map.getZoom() >= territoryMarkerZoomLevel) {
                        if (!map.hasLayer(m)) m.addTo(map);
                    } else {
                        if (map.hasLayer(m)) map.removeLayer(m);
                    }
                });
            }

            updateVisibility();
            map.on('zoomend', updateVisibility);

            polygon.on('click', function () {
                const areaInfo = zoneData.find(a => a.unit_name === unit.unit_name);
                if (!areaInfo) return;

                zoneMarker.bindPopup(`
                    <div style="font-family:Arial; font-size:13px;">
                        <b>${areaInfo.unit_name}</b><br>
                        Unit Code: ${areaInfo.unit_code}<br>
                        Zone: ${areaInfo.zone_name} (${areaInfo.zone_id})<br>
                        Region Code: ${areaInfo.region_code}<br>
                        ZM: ${areaInfo.zm}<br>
                        ASM: ${areaInfo.asm}<br>
                        FM/AM: ${areaInfo["fm/am"]}<br>
                        Territories: ${areaInfo.territories.length}
                    </div>
                `);

                territoryMarkers.forEach(m => map.removeLayer(m));
                territoryMarkers.length = 0;

                areaInfo.territories.forEach(t => {
                    if (t.lat == null || t.lng == null) return;

                    const tMarker = L.marker([t.lat, t.lng], { icon: redIcon });

                    tMarker.bindPopup(`
                        <div style="font-family:Arial; font-size:13px;">
                            <b>${t.territory_name} (${t.territory_code})</b><br>
                            MPO: ${t.mpo}<br>
                            Base Type: ${t.Base_Type}<br>
                            Markets: ${t.Name_of_Markets}<br>
                            Doctors: ${t.coverage_doctors}<br>
                            Chemists: ${t.coverage_chemists}<br>
                            Status: ${t.status}
                        </div>
                    `);

                    territoryMarkers.push(tMarker);
                });

                updateVisibility();
            });
        });

    });
});