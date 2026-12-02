// let container = document.getElementById("container");
// console.log(container)
// async function fetchdata() {
//     try {
//         let res = await fetch("https://dummyjson.com/posts");
//         console.log(res)
//         let data = await res.json();
//         console.log(data.posts)
//         data.posts.map((item, index) => {
//             const card = document.createElement("div");
//             card.innerHTML = `
//             <h1>${item.title}</h1>
//             <h1>${item.body}</h1>
//             `
//             container.append(card)
//         })
//     } catch (error) {
//         console.log("error occured during fetch data")
//         console.log(error.message)
//     }
// }

// fetchdata()



// let container = document.getElementById("container");
// console.log(container)
// async function fetchdata() {
//     try {
//         let res = await fetch("https://dummyjson.com/comments");
//         console.log(res)
//         let data = await res.json();
//         console.log(data.comments)
//         data.comments.map((item) => {
//             const card = document.createElement("div");
//             card.innerHTML = `

//             <h1>${item.body}</h1>
//             `
//             container.append(card)
//         })
//     } catch (error) {
//         console.log("error occured duiring fetch data ")
//         console.log(error.message)
//     }
// }
// fetchdata()

// let container = document.getElementById("container");
// async function fetchingdata() {
//     try {
//         let result = await fetch("https://dummyjson.com/posts");
//         console.log(result)
//         let data = await result.json();
//         console.log(data.posts)
//         data.posts.map((item) => {
//             const card = document.createElement("div");
//             card.innerHTML = `
//             <h1>${item.body}</h1>
//             `
//             container.append(card)
//         })
//     } catch (error) {
//         console.log("error ouccred during fetch data")
//         console.log(error.message)
//     }
// }
// fetchingdata()

let container = document.getElementById("container");
async function fetchdata() {
    try {
        let result = await fetch("https://dummyjson.com/posts");
        console.log(result)
        let data = await result.json();
        console.log(data.posts)
        data.posts.map((item) => {
            const card = document.createElement("div");
            card.innerHTML = `
            <h1>${item.body}</h1>
            `
            container.append(card)
        })
    } catch (error) {
        console.log("error is occured during fetch data")
        console.log(error.message)
    }
}
fetchdata()
