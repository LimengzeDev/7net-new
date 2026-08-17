cordova.define("cordova-plugin-qtvideo.QTVideo", function(require, exports, module) {
var exec = require('cordova/exec');

var videoFunc = function(){};

videoFunc.prototype.showVideo = function(arg,success,error){
    exec(success,error,"QTVideo","showVideo",[arg]);
}
videoFunc.prototype.onAdClick = function(success){
    exec(success,null,"QTVideo","onAdClick",[]);
}
videoFunc.prototype.showpayPage = function(arg,success,error){
    exec(success,error,"QTVideo","showpayPage",[arg]);
}
videoFunc.prototype.onStatus = function(success){
    exec(success,null,"QTVideo","onStatus",[]);
}

var  QTVideo = new videoFunc();

module.exports = QTVideo;



});
