cordova.define("cordova-plugin-buried_track.buried_track", function(require, exports, module) {
var exec = require('cordova/exec');

exports.writeData = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'writeData', [arg0]);
};

exports.readData = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'readData', [arg0]);
};

exports.deleteData = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'deleteData', [arg0]);
};

exports.readTime = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'readTime', [arg0]);
};

exports.writeTime = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'writeTime', [arg0]);
};

exports.writeUserInfo = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'writeUserInfo', [arg0]);
};

exports.readUserInfo = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'readUserInfo', [arg0]);
};

exports.getInformation = function (arg0, success, error) {
    exec(success, error, 'buried_track', 'getInformation', [arg0]);
};
});
