require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/FeatureLayer",
  "esri/layers/WebTileLayer",
  "esri/widgets/ScaleBar",
  "esri/widgets/Legend",
  "esri/widgets/Search",
  "esri/widgets/LayerList"
], function(
  Map, MapView, FeatureLayer, WebTileLayer,
  ScaleBar, Legend, Search, LayerList
) {
  // 用高德地图作为底图
  const gaodeLayer = new WebTileLayer({
    urlTemplate: "https://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}",
    title: "高德街道图"
  });

  const map = new Map({
    layers: [gaodeLayer]
  });

  const view = new MapView({
    container: "viewDiv",
    map: map,
    zoom: 3,
    center: [119.3, 26.1]
  });

  // 世界城市图层
  const citiesLayer = new FeatureLayer({
    url: "https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldCities/FeatureServer/0"
  });
  map.add(citiesLayer);

  // 微件
  view.ui.add(new ScaleBar({ view }), "bottom-left");
  view.ui.add(new Legend({ view }), "top-right");
  view.ui.add(new Search({ view }), "top-left");
  view.ui.add(new LayerList({ view }), "bottom-right");

  // 这里的底图切换可以暂时注释，或者你可以再添加其他第三方底图
});