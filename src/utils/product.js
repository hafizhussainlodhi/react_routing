// // .then ke taraike se code likha hai 
// export function products() {
//     return fetch('https://api.escuelajs.co/api/v1/products')
//     .then((result) =>{
//        return result.json()
//     })
//     .then((result) =>{
//         return result
//     })
//     .catch((error) =>{
//         console.log(error);
        
//     })
// }

// modern async await ka code ES6 ka tarika
 async function products() {
    let response = await fetch('https://api.escuelajs.co/api/v1/products')
    let data = await response.json()
    return data
}

export default products