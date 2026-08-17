cordova.define("cordova-plugin-live.septnetlive", function(require, exports, module) {
var exec = require('cordova/exec');

exports.run = function (arg0, success, error) {
    exec(success, error, 'septnetlive', 'run', [arg0]);
};

});
