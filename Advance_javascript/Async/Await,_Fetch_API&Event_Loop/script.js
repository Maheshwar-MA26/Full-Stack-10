function fetchdata(d) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (d === 3) {
                // console.log(d);
                reject("data not fetch");
            }
            else {
                console.log(d);
                resolve("data fetch")
            }
        }, 2000);

    })
}
try
{
await fetchdata(11);
await fetchdata(112);
await fetchdata(3);
await fetchdata(114);
await fetchdata(115);
}
catch(error){
console.log("data not found");
}
finally{
    console.log("this is finally keyword means, bhai tum dono kuch bhi karo mai to execute hounga"); 
};