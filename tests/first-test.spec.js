const{test,expect}=require('@playwright/test')
//this is used to import modules from playwright test name module 
const { helloworld } = require('./demo/hello.spec');
//it will import hello or heelo world function tha is created in another file name demo


console.log(helloworld())