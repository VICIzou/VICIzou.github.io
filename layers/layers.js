var wms_layers = [];

var format_nynta2010_0 = new ol.format.GeoJSON();
var features_nynta2010_0 = format_nynta2010_0.readFeatures(json_nynta2010_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nynta2010_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nynta2010_0.addFeatures(features_nynta2010_0);
var lyr_nynta2010_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nynta2010_0, 
                style: style_nynta2010_0,
                popuplayertitle: 'nynta2010',
                interactive: true,
                title: '<img src="styles/legend/nynta2010_0.png" /> nynta2010'
            });
var format_Population_density_1 = new ol.format.GeoJSON();
var features_Population_density_1 = format_Population_density_1.readFeatures(json_Population_density_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Population_density_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Population_density_1.addFeatures(features_Population_density_1);
var lyr_Population_density_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Population_density_1, 
                style: style_Population_density_1,
                popuplayertitle: 'Population_density',
                interactive: true,
    title: 'Population_density<br />\
    <img src="styles/legend/Population_density_1_0.png" /> 0 - 1500<br />\
    <img src="styles/legend/Population_density_1_1.png" /> 1500 - 3000<br />\
    <img src="styles/legend/Population_density_1_2.png" /> 3000 - 4500<br />\
    <img src="styles/legend/Population_density_1_3.png" /> 4500 - 6000<br />\
    <img src="styles/legend/Population_density_1_4.png" /> 6000 - 7500<br />\
    <img src="styles/legend/Population_density_1_5.png" /> >7500<br />' });

lyr_nynta2010_0.setVisible(true);lyr_Population_density_1.setVisible(true);
var layersList = [lyr_nynta2010_0,lyr_Population_density_1];
lyr_nynta2010_0.set('fieldAliases', {'BoroCode': 'BoroCode', 'BoroName': 'BoroName', 'CountyFIPS': 'CountyFIPS', 'NTACode': 'NTACode', 'NTAName': 'NTAName', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Population_density_1.set('fieldAliases', {'fid': 'fid', 'BoroCode': 'BoroCode', 'BoroName': 'BoroName', 'CountyFIPS': 'CountyFIPS', 'NTACode': 'NTACode', 'NTAName': 'NTAName', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Population': 'Population', 'Density': 'Density', });
lyr_nynta2010_0.set('fieldImages', {'BoroCode': '', 'BoroName': '', 'CountyFIPS': '', 'NTACode': '', 'NTAName': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_Population_density_1.set('fieldImages', {'fid': 'TextEdit', 'BoroCode': 'Range', 'BoroName': 'TextEdit', 'CountyFIPS': 'TextEdit', 'NTACode': 'TextEdit', 'NTAName': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Population': 'Range', 'Density': 'TextEdit', });
lyr_nynta2010_0.set('fieldLabels', {'BoroCode': 'no label', 'BoroName': 'no label', 'CountyFIPS': 'no label', 'NTACode': 'no label', 'NTAName': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Population_density_1.set('fieldLabels', {'fid': 'no label', 'BoroCode': 'no label', 'BoroName': 'no label', 'CountyFIPS': 'no label', 'NTACode': 'no label', 'NTAName': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Population': 'no label', 'Density': 'no label', });
lyr_Population_density_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});