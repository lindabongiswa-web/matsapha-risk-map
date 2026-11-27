ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32736").setExtent([324556.090238, 7061213.658478, 336482.832676, 7069214.953530]);
var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Matsaphatown_1 = new ol.format.GeoJSON();
var features_Matsaphatown_1 = format_Matsaphatown_1.readFeatures(json_Matsaphatown_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Matsaphatown_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Matsaphatown_1.addFeatures(features_Matsaphatown_1);
var lyr_Matsaphatown_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Matsaphatown_1, 
                style: style_Matsaphatown_1,
                popuplayertitle: 'Matsapha town',
                interactive: true,
                title: '<img src="styles/legend/Matsaphatown_1.png" /> Matsapha town'
            });
var lyr_Risklevel_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Risk level<br />\
    <img src="styles/legend/Risklevel_2_0.png" /> Low<br />\
    <img src="styles/legend/Risklevel_2_1.png" /> Moderate<br />\
    <img src="styles/legend/Risklevel_2_2.png" /> High<br />\
    <img src="styles/legend/Risklevel_2_3.png" /> Very High<br />\
    <img src="styles/legend/Risklevel_2_4.png" /> Extreme<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Risklevel_2.png",
            attributions: ' ',
            projection: 'EPSG:32736',
            alwaysInRange: true,
            imageExtent: [327079.313200, 7061404.165500, 333959.609700, 7069024.446500]
        })
    });
var lyr_Buildingconcentrationhotspot_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Building concentration (hotspot)<br />\
    <img src="styles/legend/Buildingconcentrationhotspot_3_0.png" /> 0<br />\
    <img src="styles/legend/Buildingconcentrationhotspot_3_1.png" /> 18.9<br />\
    <img src="styles/legend/Buildingconcentrationhotspot_3_2.png" /> 37.8<br />\
    <img src="styles/legend/Buildingconcentrationhotspot_3_3.png" /> 56.6<br />\
    <img src="styles/legend/Buildingconcentrationhotspot_3_4.png" /> 75.5<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Buildingconcentrationhotspot_3.png",
            attributions: ' ',
            projection: 'EPSG:32736',
            alwaysInRange: true,
            imageExtent: [327090.000000, 7061460.000000, 333990.000000, 7069110.000000]
        })
    });
var format_Buildings_4 = new ol.format.GeoJSON();
var features_Buildings_4 = format_Buildings_4.readFeatures(json_Buildings_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Buildings_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buildings_4.addFeatures(features_Buildings_4);
var lyr_Buildings_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buildings_4, 
                style: style_Buildings_4,
                popuplayertitle: 'Buildings',
                interactive: true,
                title: '<img src="styles/legend/Buildings_4.png" /> Buildings'
            });
var format_Rivers_5 = new ol.format.GeoJSON();
var features_Rivers_5 = format_Rivers_5.readFeatures(json_Rivers_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Rivers_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rivers_5.addFeatures(features_Rivers_5);
var lyr_Rivers_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rivers_5, 
                style: style_Rivers_5,
                popuplayertitle: 'Rivers',
                interactive: true,
                title: '<img src="styles/legend/Rivers_5.png" /> Rivers'
            });
var format_Road_6 = new ol.format.GeoJSON();
var features_Road_6 = format_Road_6.readFeatures(json_Road_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Road_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road_6.addFeatures(features_Road_6);
var lyr_Road_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road_6, 
                style: style_Road_6,
                popuplayertitle: 'Road',
                interactive: true,
                title: '<img src="styles/legend/Road_6.png" /> Road'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_Matsaphatown_1.setVisible(true);lyr_Risklevel_2.setVisible(true);lyr_Buildingconcentrationhotspot_3.setVisible(true);lyr_Buildings_4.setVisible(true);lyr_Rivers_5.setVisible(true);lyr_Road_6.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_Matsaphatown_1,lyr_Risklevel_2,lyr_Buildingconcentrationhotspot_3,lyr_Buildings_4,lyr_Rivers_5,lyr_Road_6];
lyr_Matsaphatown_1.set('fieldAliases', {'NAME': 'NAME', 'Perimeter': 'Perimeter', 'Area_sqm': 'Area_sqm', 'AREA_SQKM': 'AREA_SQKM', });
lyr_Buildings_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'subtype': 'subtype', 'class': 'class', 'height': 'height', 'num_floors': 'num_floors', 'name': 'name', 'source': 'source', 'min_height': 'min_height', 'num_floo_1': 'num_floo_1', 'is_undergr': 'is_undergr', 'has_parts': 'has_parts', 'roof_shape': 'roof_shape', 'roof_mater': 'roof_mater', 'facade_mat': 'facade_mat', 'level': 'level', });
lyr_Rivers_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ENTITY': 'ENTITY', 'LEVEL_': 'LEVEL_', 'COLOR': 'COLOR', 'NAME': 'NAME', 'Shape_Leng': 'Shape_Leng', });
lyr_Road_6.set('fieldAliases', {'osm_id': 'osm_id', 'smoothness': 'smoothness', 'surface': 'surface', 'lanes': 'lanes', 'layer': 'layer', 'oneway': 'oneway', 'source': 'source', 'name': 'name', 'highway': 'highway', 'bridge': 'bridge', 'width': 'width', });
lyr_Matsaphatown_1.set('fieldImages', {'NAME': 'TextEdit', 'Perimeter': 'TextEdit', 'Area_sqm': 'TextEdit', 'AREA_SQKM': 'TextEdit', });
lyr_Buildings_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'subtype': 'TextEdit', 'class': 'TextEdit', 'height': 'TextEdit', 'num_floors': 'TextEdit', 'name': 'TextEdit', 'source': 'TextEdit', 'min_height': 'TextEdit', 'num_floo_1': 'TextEdit', 'is_undergr': 'CheckBox', 'has_parts': 'CheckBox', 'roof_shape': 'TextEdit', 'roof_mater': 'TextEdit', 'facade_mat': 'TextEdit', 'level': 'TextEdit', });
lyr_Rivers_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'ENTITY': 'TextEdit', 'LEVEL_': 'TextEdit', 'COLOR': 'TextEdit', 'NAME': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Road_6.set('fieldImages', {'osm_id': 'TextEdit', 'smoothness': 'TextEdit', 'surface': 'TextEdit', 'lanes': 'TextEdit', 'layer': 'TextEdit', 'oneway': 'TextEdit', 'source': 'TextEdit', 'name': 'TextEdit', 'highway': 'TextEdit', 'bridge': 'TextEdit', 'width': 'TextEdit', });
lyr_Matsaphatown_1.set('fieldLabels', {'NAME': 'no label', 'Perimeter': 'no label', 'Area_sqm': 'no label', 'AREA_SQKM': 'no label', });
lyr_Buildings_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'subtype': 'no label', 'class': 'no label', 'height': 'no label', 'num_floors': 'no label', 'name': 'no label', 'source': 'no label', 'min_height': 'no label', 'num_floo_1': 'no label', 'is_undergr': 'no label', 'has_parts': 'no label', 'roof_shape': 'no label', 'roof_mater': 'no label', 'facade_mat': 'no label', 'level': 'no label', });
lyr_Rivers_5.set('fieldLabels', {'OBJECTID': 'no label', 'ENTITY': 'no label', 'LEVEL_': 'no label', 'COLOR': 'no label', 'NAME': 'inline label - always visible', 'Shape_Leng': 'no label', });
lyr_Road_6.set('fieldLabels', {'osm_id': 'no label', 'smoothness': 'no label', 'surface': 'no label', 'lanes': 'no label', 'layer': 'no label', 'oneway': 'no label', 'source': 'no label', 'name': 'no label', 'highway': 'no label', 'bridge': 'no label', 'width': 'no label', });
lyr_Road_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});