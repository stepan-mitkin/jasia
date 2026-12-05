(function() {
    var html = HtmlUtils();
    var runtime = TriggerRuntime05();
    var colorsClasses = colors(runtime, html);
    var context = html.get('main');
    var app = colorsClasses.ColorsApp();
    app.render(context);
    app.init()
})();