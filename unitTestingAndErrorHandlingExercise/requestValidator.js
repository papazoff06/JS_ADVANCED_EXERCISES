function requestValidator(obj){
    let legalMethods = ['GET', 'POST', 'DELETE', 'CONNECT'];
    let legalVersions = ['HTTP/0.9', 'HTTP/1.0', 'HTTP/1.1', 'HTTP/2.0']
    let uriPattern = /^([a-zA-Z0-9.]+|\*)$/;
    let messagePattern = /^[^<>\\&'"]*$/;
    if(!obj.method || !legalMethods.includes(obj.method)){
        throw new Error("Invalid request header: Invalid Method")
    };

    if(!uriPattern.test(obj.uri) || obj.uri === undefined){
        throw new Error("Invalid request header: Invalid URI")
    };

    if(!obj.version || !legalVersions.includes(obj.version)){
        throw new Error("Invalid request header: Invalid Version")
    };

    if(!messagePattern.test(obj.message) || obj.message === undefined){
        throw new Error("Invalid request header: Invalid Message")
    }
    return obj;
}

// let obj = {
//   method: 'GET',
//   uri: 'svn.public.catalog',
//   version: 'HTTP/1.1',
//   message: '<ddd'
// }

// requestValidator(obj);