const fetchDataBtn=document.getElementById("fetch-data");
const outputDiv=document.getElementById('output');

function appendToOutput(content){
    const p = document.createElement('p');
    p.textContent=content;
    outputDiv.appendChild(p);
}

async function fetchUser(){
    const response =await fetch("https://jsonplaceholder.typicode.com/users/1");
    if(!response.ok) throw new Error("Failed to fetch user");
    return await response.json();
}

async function fetchPosts(userID) {
    const response=await fetch('https://jsonplaceholder.typicode.com/users/${userId}/posts');
 if(!response.ok) throw new Error("Failed to fetch user");
    return await response.json();
}

async function fetcUserData() {
    try {
        const user =await fetchUser();
        appendToOutput(`User: ${user.name}`);

        const posts=await fetchPosts(user.id);
        appendToOutput(`User's first post Title: ${posts[0].title}`);


    } catch (error) {}
}

fetchDataBtn.addEventListener('click',fetcUserData);