cordova.define("cordova-plugin-qtnotify.QTNotify", function(require, exports, module) {
var exec = require('cordova/exec');

var qtNotifyFunc = function(){};

qtNotifyFunc.prototype.getNotifyInfo = function(arg,success,error){
    exec(success,error,"QTNotify","getNotifyInfo",[arg]);
}


qtNotifyFunc.prototype.openNotify = function(arg,success,error){
    exec(success,error,"QTNotify","openNotify",[arg]);
}

var  QTNotify = new qtNotifyFunc();

module.exports = QTNotify;

});
