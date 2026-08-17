cordova.define("cordova-plugin-qtdevice.QTDevicePlugin", function(require, exports, module) {
var exec = require('cordova/exec');

var qtDeviceFunc = function(){};

qtDeviceFunc.prototype.getQTDeviceInfo = function(arg,success,error){
	    exec(success,error,"QTDevicePlugin","getQTDeviceInfo",[arg]);

}

var  QTDevicePlugin = new qtDeviceFunc();

module.exports = QTDevicePlugin;


});
