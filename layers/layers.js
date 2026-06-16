var wms_layers = [];

var format_Study_Area_0 = new ol.format.GeoJSON();
var features_Study_Area_0 = format_Study_Area_0.readFeatures(json_Study_Area_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Study_Area_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Study_Area_0.addFeatures(features_Study_Area_0);
var lyr_Study_Area_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Study_Area_0, 
                style: style_Study_Area_0,
                popuplayertitle: 'Study_Area',
                interactive: true,
                title: '<img src="styles/legend/Study_Area_0.png" /> Study_Area'
            });

        var lyr_GoogleSatelliteImages_1 = new ol.layer.Tile({
            'title': 'Google Satellite Images',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var lyr_LULC_Yamuna_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'LULC_Yamuna<br />\
    <img src="styles/legend/LULC_Yamuna_2_0.png" /> built up<br />\
    <img src="styles/legend/LULC_Yamuna_2_1.png" /> vegetation<br />\
    <img src="styles/legend/LULC_Yamuna_2_2.png" /> water<br />\
    <img src="styles/legend/LULC_Yamuna_2_3.png" /> open land<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/LULC_Yamuna_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8560460.000000, 3299494.859835, 8616130.000000, 3350247.771456]
        })
    });

lyr_Study_Area_0.setVisible(true);lyr_GoogleSatelliteImages_1.setVisible(true);lyr_LULC_Yamuna_2.setVisible(true);
var layersList = [lyr_Study_Area_0,lyr_GoogleSatelliteImages_1,lyr_LULC_Yamuna_2];
lyr_Study_Area_0.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Study_Area_0.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_Study_Area_0.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Study_Area_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});