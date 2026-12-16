// ----------------------callback hell---------------------

// function sd(s, dd) {
//     setTimeout(() => {
//         console.log(s);
//         if (dd) {
//             dd();
//         }
//     }, 2000);
// }
// sd(56, () => {
//     sd(57, () => {
//         sd(58, () => {
//             // sd(99);
//         })
//     })
//     sd(99);
// });

// --------------------promise----------------------------

function fetchData(D) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (D === 3) {
        reject("Data not Found");
      } else {
        console.log(D);
        resolve("Data Found");
      }
    }, 2000);
  });
}

fetchData(1)
  .then(() => fetchData(2))
  .then(() => fetchData(3))
  .then(() => fetchData(4))
  .then(() => fetchData(5))
  .then(() => fetchData(6))
  .catch(() => {
    console.log("Not Found");
  });

/*
  function fetchdata(d) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (d === 3) {
        // console.log(d);
        reject("data not fetch");
      } else {
        console.log(d);
        resolve("data fetch");
      }
    }, 2000);
  });
}
fetchdata(1)
  .then(() => fetchdata(2))
  .then(() => fetchdata(3))
  .then(() => fetchdata(4))
  .catch("not found") */
