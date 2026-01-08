function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('Géométrie Vivante')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
