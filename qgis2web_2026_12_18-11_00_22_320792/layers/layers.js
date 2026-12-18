var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupanlahan_1 = new ol.format.GeoJSON();
var features_tutupanlahan_1 = format_tutupanlahan_1.readFeatures(json_tutupanlahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_1.addFeatures(features_tutupanlahan_1);
var lyr_tutupanlahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_1, 
                style: style_tutupanlahan_1,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_1_0.png" /> Empang<br />\
    <img src="styles/legend/tutupanlahan_1_1.png" /> Hutan<br />\
    <img src="styles/legend/tutupanlahan_1_2.png" /> Kebun<br />\
    <img src="styles/legend/tutupanlahan_1_3.png" /> Ladang<br />\
    <img src="styles/legend/tutupanlahan_1_4.png" /> Permukiman<br />\
    <img src="styles/legend/tutupanlahan_1_5.png" /> Sawah<br />\
    <img src="styles/legend/tutupanlahan_1_6.png" /> Semak belukar<br />\
    <img src="styles/legend/tutupanlahan_1_7.png" /> Sungai<br />\
    <img src="styles/legend/tutupanlahan_1_8.png" /> Tanah kosong<br />\
    <img src="styles/legend/tutupanlahan_1_9.png" /> <br />' });

lyr_ESRITopo_0.setVisible(true);lyr_tutupanlahan_1.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_tutupanlahan_1];
lyr_tutupanlahan_1.set('fieldAliases', {'id': 'id', 'tutp lahan': 'tutp lahan', 'Nilai CP': 'Nilai CP', 'tutupan_fi': 'tutupan_fi', });
lyr_tutupanlahan_1.set('fieldImages', {'id': 'TextEdit', 'tutp lahan': 'TextEdit', 'Nilai CP': 'TextEdit', 'tutupan_fi': 'TextEdit', });
lyr_tutupanlahan_1.set('fieldLabels', {'id': 'no label', 'tutp lahan': 'inline label - always visible', 'Nilai CP': 'no label', 'tutupan_fi': 'no label', });
lyr_tutupanlahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});