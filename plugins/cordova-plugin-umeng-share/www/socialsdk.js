cordova.define("cordova-plugin-umeng-share.SocialSDK", function(require, exports, module) {
/*
 * Javascript interface of Cordova plugin for  Social SDK
 */

var SocialSDK = {
       /**
        * 打开分享面板
        * @param {*} opt {img,title,url,text,platforms:[0|1|2|3|4]}=[0,1,3,4]
        * @param {*} sucess 
        * @param {*} error 
        */
       openShare : function(opt,sucess,error) {
              cordova.exec(sucess, error, "SocialSDK","openShare", [opt]);
       },
       /**
        * 登录授权
        * @param {*} img:string
        * @param {*} sucess 
        * @param {*} error 
        */
       auth : function(platform,sucess,error) {
              cordova.exec(sucess, error, "SocialSDK","auth", [platform]);
       },
       /**
        * 保存图片到相册
        * @param {*} img:string
        * @param {*} sucess 
        * @param {*} error 
        */
       saveImage : function(img,sucess,error) {
              cordova.exec(sucess, error, "SocialSDK","saveImage", [img]);
       },

};

module.exports =SocialSDK;



});
