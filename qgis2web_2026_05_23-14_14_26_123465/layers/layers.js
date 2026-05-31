ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([679244.273712, 9185805.337297, 699597.336345, 9196506.644242]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_Positronretina_1 = new ol.layer.Tile({
            'title': 'Positron (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png'
            })
        });
var format_aksesibilitas_univunion_2 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_2 = format_aksesibilitas_univunion_2.readFeatures(json_aksesibilitas_univunion_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_aksesibilitas_univunion_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_2.addFeatures(features_aksesibilitas_univunion_2);
var lyr_aksesibilitas_univunion_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_2, 
                style: style_aksesibilitas_univunion_2,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_2_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_2_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNSURABAYA_3 = new ol.format.GeoJSON();
var features_PTNSURABAYA_3 = format_PTNSURABAYA_3.readFeatures(json_PTNSURABAYA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_PTNSURABAYA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNSURABAYA_3.addFeatures(features_PTNSURABAYA_3);
var lyr_PTNSURABAYA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNSURABAYA_3, 
                style: style_PTNSURABAYA_3,
                popuplayertitle: 'PTN SURABAYA',
                interactive: true,
    title: 'PTN SURABAYA<br />\
    <img src="styles/legend/PTNSURABAYA_3_0.png" /> <br />\
    <img src="styles/legend/PTNSURABAYA_3_1.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNSURABAYA_3_2.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNSURABAYA_3_3.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNSURABAYA_3_4.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNSURABAYA_3_5.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNSURABAYA_3_6.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNSURABAYA_3_7.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNSURABAYA_3_8.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNSURABAYA_3_9.png" /> UPNV Jatim<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_Positronretina_1.setVisible(true);lyr_aksesibilitas_univunion_2.setVisible(true);lyr_PTNSURABAYA_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Positronretina_1,lyr_aksesibilitas_univunion_2,lyr_PTNSURABAYA_3];
lyr_aksesibilitas_univunion_2.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNSURABAYA_3.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Rangking QS WUR': 'Rangking QS WUR', 'Tahun Didirikan': 'Tahun Didirikan', 'Fakultas ': 'Fakultas ', 'Foto': 'Foto', });
lyr_aksesibilitas_univunion_2.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNSURABAYA_3.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Rangking QS WUR': 'TextEdit', 'Tahun Didirikan': 'Range', 'Fakultas ': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_aksesibilitas_univunion_2.set('fieldLabels', {'fid': 'header label - visible with data', 'Access': 'inline label - always visible', });
lyr_PTNSURABAYA_3.set('fieldLabels', {'fid': 'no label', 'Nama': 'no label', 'Kampus': 'no label', 'Rangking QS WUR': 'no label', 'Tahun Didirikan': 'no label', 'Fakultas ': 'no label', 'Foto': 'no label', });
lyr_PTNSURABAYA_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});