/**
 * @param {string} address
 * @return {string}
 */
var defangIPaddr = function (address) {
    return address.replace(/\./g, "[.]");
};

/* without replace method
let result =""
for(let i=0;i<address.length;i++){
 if(address[i]==="."){
     result += "[.]"
 }else{
         result += address[i] 
 }
} 
return result; 
};*/