ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([-35549.639781, 8124571.658396, 987697.784025, 8657699.694442]);
var wms_layers = [];

var format_departamento_0 = new ol.format.GeoJSON();
var features_departamento_0 = format_departamento_0.readFeatures(json_departamento_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_departamento_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_departamento_0.addFeatures(features_departamento_0);
var lyr_departamento_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_departamento_0, 
                style: style_departamento_0,
                popuplayertitle: 'departamento',
                interactive: true,
                title: '<img src="styles/legend/departamento_0.png" /> departamento'
            });
var format_provincia_ica_1 = new ol.format.GeoJSON();
var features_provincia_ica_1 = format_provincia_ica_1.readFeatures(json_provincia_ica_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_provincia_ica_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_ica_1.addFeatures(features_provincia_ica_1);
var lyr_provincia_ica_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_ica_1, 
                style: style_provincia_ica_1,
                popuplayertitle: 'provincia_ica',
                interactive: true,
                title: '<img src="styles/legend/provincia_ica_1.png" /> provincia_ica'
            });

lyr_departamento_0.setVisible(true);lyr_provincia_ica_1.setVisible(true);
var layersList = [lyr_departamento_0,lyr_provincia_ica_1];
lyr_departamento_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_provincia_ica_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBRE DE PROVINCIA', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'recursos oficiales': 'recursos oficiales', 'imagen': 'IMAGEN ', 'imagen 02': 'hiper_imagen 02', });
lyr_departamento_0.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_provincia_ica_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'recursos oficiales': 'TextEdit', 'imagen': 'TextEdit', 'imagen 02': 'TextEdit', });
lyr_departamento_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_provincia_ica_1.set('fieldLabels', {'fid': 'inline label - always visible', 'COUNT': 'inline label - always visible', 'FIRST_IDPR': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'LAST_DCTO': 'inline label - always visible', 'LAST_LEY': 'inline label - always visible', 'FIRST_FECH': 'inline label - always visible', 'LAST_FECHA': 'inline label - always visible', 'MIN_SHAPE_': 'inline label - always visible', 'ha': 'inline label - always visible', 'recursos oficiales': 'inline label - always visible', 'imagen': 'inline label - always visible', 'imagen 02': 'inline label - always visible', });
lyr_provincia_ica_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});