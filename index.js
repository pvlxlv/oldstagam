

const main = document.getElementById('main');
const sectionContainer = document.createElement('div');
sectionContainer.classList.add('sectionContainer');

const postContent = [
    {
        tag: "vangogh",
        fullName: "Vincent van Gogh",
        location: "Zudert, Netherlands",
        likes: 21492,
        commentAuthor: "vincey1853",
        commentText: "just took a few mushrooms lol"
    }, 
    {
        tag: "courbet",
        fullName: "Gustave Courbet",
        location: "Ornans, France",
        likes: 12502,
        commentAuthor: "gus1819",
        commentText: "i'm feelin a bit stressed tbh"
    }, 
    {
        tag: "ducreux",
        fullName: "Joseph Ducreux",
        location: "Paris, France",
        likes: 15137,
        commentAuthor: "jd1735",
        commentText: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!"
    }, 
]



for (let i = 0; i< postContent.length; i++) {
    // 1. Create the <section> element
    const newSection = document.createElement('section');
    newSection.classList.add('post');

    // 2. Add content to the <section>
    newSection.innerHTML = `
        <div class="user-info">
            <img class="avatar-user" src="images/avatar-${postContent[i].tag}.jpg" alt="${postContent[i].fullName} portrait">
            <div class="user-details">
                <p class="user-name">${postContent[i].fullName}</p>
                <p class="location">${postContent[i].location}</p>
            </div>
        </div>
        <img class="post-artwork" src="images/post-${postContent[i].tag}.jpg" alt="${postContent[i].name} painting">
        <div class="post-description">
            <div class="post-actions">
                <button class="post-action"><img src="images/icon-heart.png" alt=""></button>
                <button class="post-action"><img src="images/icon-comment.png" alt=""></button>
                <button class="post-action"><img src="images/icon-dm.png" alt=""></button>
            </div>
            <div class="post-text">
                <p class="like-count">${postContent[i].likes.toLocaleString()} likes</p>
                <p class="comment"><span class="user-name">${postContent[i].commentAuthor}</span> ${postContent[i].commentText}</p>
            </div>                  
        </div>
    `;

    // Optional: Add a class or ID for styling
    newSection.id = `dynamic-section-${i+1}`;
    sectionContainer.appendChild(newSection)
}



// 3. Append the <section> to the <body>
main.appendChild(sectionContainer);