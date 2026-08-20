/* =====================================================
   PULSE - MICRO BLOGGING APPLICATION
===================================================== */


/* =====================================================
   DOM ELEMENTS
===================================================== */

const loginScreen =
    document.getElementById("loginScreen");

const loginForm =
    document.getElementById("loginForm");

const loginUsername =
    document.getElementById("loginUsername");

const app =
    document.getElementById("app");

const greeting =
    document.getElementById("greeting");

const todayLabel =
    document.getElementById("todayLabel");

const postInput =
    document.getElementById("postInput");

const postButton =
    document.getElementById("postButton");

const characterCount =
    document.getElementById("characterCount");

const feed =
    document.getElementById("feed");

const followingFeed =
    document.getElementById("followingFeed");

const profileFeed =
    document.getElementById("profileFeed");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");

const sidebarAvatar =
    document.getElementById("sidebarAvatar");

const composerAvatar =
    document.getElementById("composerAvatar");

const profileAvatar =
    document.getElementById("profileAvatar");

const sidebarUsername =
    document.getElementById("sidebarUsername");

const sidebarHandle =
    document.getElementById("sidebarHandle");

const profileName =
    document.getElementById("profileName");

const profileHandle =
    document.getElementById("profileHandle");

const postCount =
    document.getElementById("postCount");

const followingCount =
    document.getElementById("followingCount");

const followersCount =
    document.getElementById("followersCount");

const peopleList =
    document.getElementById("peopleList");

const sidePeople =
    document.getElementById("sidePeople");

const trendingList =
    document.getElementById("trendingList");

const sideTrending =
    document.getElementById("sideTrending");

const exploreSearch =
    document.getElementById("exploreSearch");

const globalSearch =
    document.getElementById("globalSearch");


/* =====================================================
   DATA
===================================================== */

const defaultUsers = [

    {
        id: "maya",
        name: "Maya Chen",
        handle: "mayachen",
        bio: "Designer exploring ideas and digital experiences.",
        followers: 1840,
        verified: true
    },

    {
        id: "alex",
        name: "Alex Morgan",
        handle: "alexmorgan",
        bio: "Developer. Builder. Coffee enthusiast.",
        followers: 2310,
        verified: true
    },

    {
        id: "noah",
        name: "Noah Williams",
        handle: "noahw",
        bio: "Writing about technology and everyday life.",
        followers: 980,
        verified: false
    },

    {
        id: "sophia",
        name: "Sophia Lee",
        handle: "sophialee",
        bio: "Product thinker and lifelong learner.",
        followers: 1520,
        verified: true
    }

];


const defaultPosts = [

    {
        id: 1,
        userId: "maya",
        content:
            "Good design should feel simple, even when the problem behind it is complicated.",
        createdAt:
            Date.now() - 1000 * 60 * 12,
        likes: 42,
        comments: 8,
        reposts: 5
    },

    {
        id: 2,
        userId: "alex",
        content:
            "Just shipped a small feature I have been working on all week. Small progress is still progress.",
        createdAt:
            Date.now() - 1000 * 60 * 35,
        likes: 67,
        comments: 11,
        reposts: 9
    },

    {
        id: 3,
        userId: "noah",
        content:
            "What is one technology you think will completely change the way we work in the next five years?",
        createdAt:
            Date.now() - 1000 * 60 * 90,
        likes: 31,
        comments: 16,
        reposts: 3
    },

    {
        id: 4,
        userId: "sophia",
        content:
            "Reminder: You don't need to learn everything. Learn what helps you build what matters.",
        createdAt:
            Date.now() - 1000 * 60 * 180,
        likes: 94,
        comments: 14,
        reposts: 12
    }

];


let users =
    JSON.parse(
        localStorage.getItem("pulseUsers")
    ) || defaultUsers;


let posts =
    JSON.parse(
        localStorage.getItem("pulsePosts")
    ) || defaultPosts;


let currentUser =
    localStorage.getItem("pulseCurrentUser") ||
    null;


let following =
    JSON.parse(
        localStorage.getItem("pulseFollowing")
    ) || [];


let likedPosts =
    JSON.parse(
        localStorage.getItem("pulseLikedPosts")
    ) || [];


let repostedPosts =
    JSON.parse(
        localStorage.getItem("pulseRepostedPosts")
    ) || [];


let currentFeed =
    "for-you";


/* =====================================================
   STORAGE
===================================================== */

function saveData() {

    localStorage.setItem(
        "pulseUsers",
        JSON.stringify(users)
    );

    localStorage.setItem(
        "pulsePosts",
        JSON.stringify(posts)
    );

    localStorage.setItem(
        "pulseFollowing",
        JSON.stringify(following)
    );

    localStorage.setItem(
        "pulseLikedPosts",
        JSON.stringify(likedPosts)
    );

    localStorage.setItem(
        "pulseRepostedPosts",
        JSON.stringify(repostedPosts)
    );

}


/* =====================================================
   LOGIN
===================================================== */

loginForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const username =
            loginUsername.value
                .trim()
                .replace(/\s+/g, "")
                .toLowerCase();


        if (!username) {

            showToast(
                "Please enter a username."
            );

            return;

        }


        currentUser = username;


        localStorage.setItem(
            "pulseCurrentUser",
            currentUser
        );


        createCurrentUserIfNeeded();

        showApp();

        showToast(
            `Welcome to Pulse, @${currentUser}!`
        );

    }
);


/* =====================================================
   CURRENT USER
===================================================== */

function createCurrentUserIfNeeded() {

    const exists =
        users.some(
            user =>
                user.id === currentUser
        );


    if (!exists) {

        users.push({

            id: currentUser,

            name:
                capitalizeWords(
                    currentUser
                ),

            handle:
                currentUser,

            bio:
                "New to Pulse. Sharing ideas and discovering conversations.",

            followers: 0,

            verified: false

        });

        saveData();

    }

}


function getCurrentUserObject() {

    return users.find(
        user =>
            user.id === currentUser
    );

}


/* =====================================================
   SHOW APP
===================================================== */

function showApp() {

    loginScreen.style.display = "none";

    app.classList.add("active");

    updateUserUI();

    updateGreeting();

    renderFeed();

    renderFollowingFeed();

    renderProfile();

    renderPeople();

    renderTrending();

}


function showLogin() {

    app.classList.remove("active");

    loginScreen.style.display = "grid";

}


/* =====================================================
   USER UI
===================================================== */

function updateUserUI() {

    const user =
        getCurrentUserObject();


    if (!user) {
        return;
    }


    const initial =
        user.name
            .charAt(0)
            .toUpperCase();


    sidebarAvatar.textContent =
        initial;

    composerAvatar.textContent =
        initial;

    profileAvatar.textContent =
        initial;


    sidebarUsername.textContent =
        user.name;

    sidebarHandle.textContent =
        user.handle;


    profileName.textContent =
        user.name;

    profileHandle.textContent =
        `@${user.handle}`;


    updateProfileStats();

}


/* =====================================================
   GREETING
===================================================== */

function updateGreeting() {

    if (!currentUser) {
        return;
    }


    const user =
        getCurrentUserObject();


    if (!user) {
        return;
    }


    const hour =
        new Date().getHours();


    let greetingText;


    if (hour >= 5 && hour < 12) {

        greetingText =
            `Good Morning, ${user.name}! 🌅`;

    }

    else if (
        hour >= 12 &&
        hour < 17
    ) {

        greetingText =
            `Good Afternoon, ${user.name}! ☀️`;

    }

    else if (
        hour >= 17 &&
        hour < 21
    ) {

        greetingText =
            `Good Evening, ${user.name}! 🌆`;

    }

    else {

        greetingText =
            `Good Night, ${user.name}! 🌙`;

    }


    greeting.textContent =
        greetingText;


    const date =
        new Date();


    todayLabel.textContent =
        date
            .toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric"
                }
            )
            .toUpperCase();

}


setInterval(
    updateGreeting,
    60000
);


/* =====================================================
   CHARACTER COUNT
===================================================== */

postInput.addEventListener(
    "input",
    function() {

        const length =
            this.value.length;


        characterCount.textContent =
            `${length}/140`;


        if (length >= 130) {

            characterCount.style.color =
                "var(--orange)";

        }

        else {

            characterCount.style.color =
                "";

        }

    }
);


/* =====================================================
   CREATE POST
===================================================== */

postButton.addEventListener(
    "click",
    createPost
);


postInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            createPost();

        }

    }
);


function createPost() {

    const content =
        postInput.value.trim();


    if (!content) {

        showToast(
            "Write something before posting."
        );

        postInput.focus();

        return;

    }


    if (content.length > 140) {

        showToast(
            "Your post is too long."
        );

        return;

    }


    const newPost = {

        id:
            Date.now(),

        userId:
            currentUser,

        content:
            content,

        createdAt:
            Date.now(),

        likes: 0,

        comments: 0,

        reposts: 0

    };


    posts.unshift(
        newPost
    );


    saveData();


    postInput.value = "";

    characterCount.textContent =
        "0/140";


    renderFeed();

    renderProfile();

    renderTrending();


    showToast(
        "Your post is live! ⚡"
    );

}


/* =====================================================
   RENDER FEED
===================================================== */

function renderFeed() {

    let visiblePosts =
        [...posts];


    if (
        currentFeed === "following"
    ) {

        visiblePosts =
            visiblePosts.filter(
                post =>
                    following.includes(
                        post.userId
                    )
            );

    }


    renderPosts(
        feed,
        visiblePosts
    );

}


function renderFollowingFeed() {

    const visiblePosts =
        posts.filter(
            post =>
                following.includes(
                    post.userId
                )
        );


    renderPosts(
        followingFeed,
        visiblePosts
    );

}


function renderProfile() {

    const visiblePosts =
        posts.filter(
            post =>
                post.userId === currentUser
        );


    renderPosts(
        profileFeed,
        visiblePosts
    );

}


/* =====================================================
   RENDER POSTS
===================================================== */

function renderPosts(
    container,
    postArray
) {

    container.innerHTML = "";


    if (!postArray.length) {

        container.innerHTML = `

            <div class="empty-feed">

                <i class="fa-regular fa-comment-dots"></i>

                <p>
                    No posts here yet.
                </p>

            </div>

        `;

        return;

    }


    postArray.forEach(
        post => {

            const user =
                users.find(
                    item =>
                        item.id === post.userId
                );


            if (!user) {
                return;
            }


            const postElement =
                createPostElement(
                    post,
                    user
                );


            container.appendChild(
                postElement
            );

        }
    );

}


/* =====================================================
   CREATE POST ELEMENT
===================================================== */

function createPostElement(
    post,
    user
) {

    const article =
        document.createElement(
            "article"
        );


    article.className =
        "post";


    const liked =
        likedPosts.includes(
            post.id
        );


    const reposted =
        repostedPosts.includes(
            post.id
        );


    const isOwnPost =
        post.userId === currentUser;


    article.innerHTML = `

        <div class="post-header">

            <div class="avatar post-avatar">
                ${escapeHTML(
                    user.name.charAt(0)
                )}
            </div>


            <div class="post-author">

                <div class="post-author-line">

                    <strong>
                        ${escapeHTML(user.name)}
                    </strong>

                    ${
                        user.verified
                            ? `
                                <i
                                    class="fa-solid fa-circle-check verified"
                                    title="Verified"
                                ></i>
                              `
                            : ""
                    }

                    <span class="post-handle">
                        @${escapeHTML(user.handle)}
                    </span>

                    <span>
                        ·
                    </span>

                    <span class="post-time">
                        ${timeAgo(post.createdAt)}
                    </span>

                </div>

            </div>


            ${
                isOwnPost
                    ? `
                        <button
                            class="post-menu delete-post"
                            data-id="${post.id}"
                            title="Delete post"
                        >
                            <i class="fa-solid fa-trash"></i>
                        </button>
                      `
                    : ""
            }

        </div>


        <div class="post-content">

            ${escapeHTML(
                post.content
            )}

        </div>


        <div class="post-actions">

            <button
                class="post-action comment-action"
                data-id="${post.id}"
                title="Comment"
            >

                <i class="fa-regular fa-comment"></i>

                <span>
                    ${post.comments}
                </span>

            </button>


            <button
                class="post-action repost-action ${
                    reposted
                        ? "reposted"
                        : ""
                }"
                data-id="${post.id}"
                title="Repost"
            >

                <i class="fa-solid fa-retweet"></i>

                <span>
                    ${post.reposts}
                </span>

            </button>


            <button
                class="post-action like-action ${
                    liked
                        ? "liked"
                        : ""
                }"
                data-id="${post.id}"
                title="Like"
            >

                <i class="${
                    liked
                        ? "fa-solid"
                        : "fa-regular"
                } fa-heart"></i>

                <span>
                    ${post.likes}
                </span>

            </button>


            <button
                class="post-action share-action"
                data-id="${post.id}"
                title="Share"
            >

                <i class="fa-solid fa-arrow-up-from-bracket"></i>

            </button>

        </div>

    `;


    /* Like */

    const likeButton =
        article.querySelector(
            ".like-action"
        );


    likeButton.addEventListener(
        "click",
        function() {

            toggleLike(
                post.id
            );

        }
    );


    /* Repost */

    const repostButton =
        article.querySelector(
            ".repost-action"
        );


    repostButton.addEventListener(
        "click",
        function() {

            toggleRepost(
                post.id
            );

        }
    );


    /* Comment */

    const commentButton =
        article.querySelector(
            ".comment-action"
        );


    commentButton.addEventListener(
        "click",
        function() {

            addComment(
                post.id
            );

        }
    );


    /* Share */

    const shareButton =
        article.querySelector(
            ".share-action"
        );


    shareButton.addEventListener(
        "click",
        function() {

            sharePost(
                post
            );

        }
    );


    /* Delete */

    const deleteButton =
        article.querySelector(
            ".delete-post"
        );


    if (deleteButton) {

        deleteButton.addEventListener(
            "click",
            function() {

                deletePost(
                    post.id
                );

            }
        );

    }


    return article;

}


/* =====================================================
   LIKE
===================================================== */

function toggleLike(id) {

    const post =
        posts.find(
            item =>
                item.id === id
        );


    if (!post) {
        return;
    }


    const alreadyLiked =
        likedPosts.includes(id);


    if (alreadyLiked) {

        likedPosts =
            likedPosts.filter(
                item =>
                    item !== id
            );

        post.likes =
            Math.max(
                0,
                post.likes - 1
            );

    }

    else {

        likedPosts.push(id);

        post.likes++;

    }


    saveData();

    refreshAllFeeds();

}


/* =====================================================
   REPOST
===================================================== */

function toggleRepost(id) {

    const post =
        posts.find(
            item =>
                item.id === id
        );


    if (!post) {
        return;
    }


    const alreadyReposted =
        repostedPosts.includes(id);


    if (alreadyReposted) {

        repostedPosts =
            repostedPosts.filter(
                item =>
                    item !== id
            );

        post.reposts =
            Math.max(
                0,
                post.reposts - 1
            );

        showToast(
            "Repost removed."
        );

    }

    else {

        repostedPosts.push(id);

        post.reposts++;

        showToast(
            "Post reposted."
        );

    }


    saveData();

    refreshAllFeeds();

}


/* =====================================================
   COMMENT
===================================================== */

function addComment(id) {

    const post =
        posts.find(
            item =>
                item.id === id
        );


    if (!post) {
        return;
    }


    const comment =
        prompt(
            "Write your comment:"
        );


    if (!comment || !comment.trim()) {

        return;

    }


    post.comments++;


    saveData();

    refreshAllFeeds();


    showToast(
        "Comment added."
    );

}


/* =====================================================
   SHARE
===================================================== */

async function sharePost(post) {

    const user =
        users.find(
            item =>
                item.id === post.userId
        );


    const shareText =
        `${user.name} on Pulse: "${post.content}"`;


    try {

        if (
            navigator.clipboard
        ) {

            await navigator.clipboard.writeText(
                shareText
            );

            showToast(
                "Post copied to clipboard."
            );

        }

        else {

            showToast(
                "Sharing is not supported here."
            );

        }

    }

    catch {

        showToast(
            "Could not copy post."
        );

    }

}


/* =====================================================
   DELETE POST
===================================================== */

function deletePost(id) {

    const post =
        posts.find(
            item =>
                item.id === id
        );


    if (!post) {
        return;
    }


    const confirmed =
        confirm(
            "Delete this post?"
        );


    if (!confirmed) {
        return;
    }


    posts =
        posts.filter(
            item =>
                item.id !== id
        );


    saveData();

    refreshAllFeeds();

    renderProfile();

    showToast(
        "Post deleted."
    );

}


/* =====================================================
   FOLLOW
===================================================== */

function toggleFollow(userId) {

    if (
        userId === currentUser
    ) {

        return;

    }


    const isFollowing =
        following.includes(
            userId
        );


    if (isFollowing) {

        following =
            following.filter(
                id =>
                    id !== userId
            );

        showToast(
            "Unfollowed."
        );

    }

    else {

        following.push(
            userId
        );

        showToast(
            "You're now following them!"
        );

    }


    saveData();

    renderPeople();

    renderFeed();

    renderFollowingFeed();

    updateProfileStats();

}


/* =====================================================
   PEOPLE
===================================================== */

function renderPeople() {

    const otherUsers =
        users.filter(
            user =>
                user.id !== currentUser
        );


    peopleList.innerHTML = "";

    sidePeople.innerHTML = "";


    otherUsers
        .slice(0, 5)
        .forEach(
            user => {

                peopleList.appendChild(
                    createPersonElement(
                        user
                    )
                );

                sidePeople.appendChild(
                    createPersonElement(
                        user
                    )
                );

            }
        );

}


function createPersonElement(
    user
) {

    const div =
        document.createElement(
            "div"
        );


    div.className =
        "person";


    const isFollowing =
        following.includes(
            user.id
        );


    div.innerHTML = `

        <div class="avatar">

            ${escapeHTML(
                user.name.charAt(0)
            )}

        </div>


        <div class="person-info">

            <strong>

                ${escapeHTML(
                    user.name
                )}

                ${
                    user.verified
                        ? `
                            <i
                                class="fa-solid fa-circle-check verified"
                            ></i>
                          `
                        : ""
                }

            </strong>

            <span>
                @${escapeHTML(
                    user.handle
                )}
            </span>

        </div>


        <button
            class="follow-button ${
                isFollowing
                    ? "following"
                    : ""
            }"
            data-user="${user.id}"
        >

            ${
                isFollowing
                    ? "Following"
                    : "Follow"
            }

        </button>

    `;


    div
        .querySelector(
            ".follow-button"
        )
        .addEventListener(
            "click",
            function() {

                toggleFollow(
                    user.id
                );

            }
        );


    return div;

}


/* =====================================================
   TRENDING
===================================================== */

function renderTrending() {

    const trends = [

        {
            category: "TECHNOLOGY",
            title: "#FutureOfAI",
            count: "12.4K posts"
        },

        {
            category: "DESIGN",
            title: "#BuildInPublic",
            count: "8.7K posts"
        },

        {
            category: "CAREER",
            title: "#LearningToCode",
            count: "6.2K posts"
        },

        {
            category: "COMMUNITY",
            title: "#MondayMotivation",
            count: "4.8K posts"
        }

    ];


    sideTrending.innerHTML = "";

    trendingList.innerHTML = "";


    trends.forEach(
        trend => {

            const element =
                createTrendElement(
                    trend
                );


            sideTrending.appendChild(
                element.cloneNode(true)
            );


            trendingList.appendChild(
                element
            );

        }
    );

}


function createTrendElement(
    trend
) {

    const div =
        document.createElement(
            "div"
        );


    div.className =
        "trend-item";


    div.innerHTML = `

        <span class="trend-category">

            ${trend.category}

        </span>


        <strong class="trend-title">

            ${trend.title}

        </strong>


        <span class="trend-count">

            ${trend.count}

        </span>

    `;


    return div;

}


/* =====================================================
   PROFILE STATS
===================================================== */

function updateProfileStats() {

    const userPosts =
        posts.filter(
            post =>
                post.userId === currentUser
        ).length;


    postCount.textContent =
        userPosts;


    followingCount.textContent =
        following.length;


    const currentUserObject =
        getCurrentUserObject();


    followersCount.textContent =
        currentUserObject
            ? currentUserObject.followers
            : 0;

}


/* =====================================================
   PAGE NAVIGATION
===================================================== */

document
    .querySelectorAll(
        "[data-page]"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    const page =
                        this.dataset.page;


                    switchPage(
                        page
                    );

                }
            );

        }
    );


function switchPage(
    page
) {

    document
        .querySelectorAll(
            ".page"
        )
        .forEach(
            section => {

                section.classList.remove(
                    "active"
                );

            }
        );


    const target =
        document.getElementById(
            `${page}Page`
        );


    if (target) {

        target.classList.add(
            "active"
        );

    }


    document
        .querySelectorAll(
            "[data-page]"
        )
        .forEach(
            button => {

                button.classList.toggle(
                    "active",
                    button.dataset.page === page
                );

            }
        );


    if (page === "explore") {

        renderPeople();

        renderTrending();

    }


    if (page === "following") {

        renderFollowingFeed();

    }


    if (page === "profile") {

        renderProfile();

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =====================================================
   FEED TABS
===================================================== */

document
    .querySelectorAll(
        ".feed-tab"
    )
    .forEach(
        button => {

            button.addEventListener(
                "click",
                function() {

                    document
                        .querySelectorAll(
                            ".feed-tab"
                        )
                        .forEach(
                            tab =>
                                tab.classList.remove(
                                    "active"
                                )
                        );


                    this.classList.add(
                        "active"
                    );


                    currentFeed =
                        this.dataset.feed;


                    renderFeed();

                }
            );

        }
    );


/* =====================================================
   REFRESH
===================================================== */

document
    .getElementById(
        "refreshButton"
    )
    .addEventListener(
        "click",
        function() {

            this
                .querySelector("i")
                .classList.add(
                    "fa-spin"
                );


            setTimeout(
                () => {

                    this
                        .querySelector("i")
                        .classList.remove(
                            "fa-spin"
                        );

                    renderFeed();

                    showToast(
                        "Feed refreshed."
                    );

                },
                500
            );

        }
    );


/* =====================================================
   EXPLORE SEARCH
===================================================== */

exploreSearch.addEventListener(
    "input",
    function() {

        searchExplore(
            this.value
        );

    }
);


function searchExplore(
    value
) {

    const query =
        value
            .trim()
            .toLowerCase();


    if (!query) {

        renderPeople();

        return;

    }


    const matchingUsers =
        users.filter(
            user =>
                user.id !== currentUser &&
                (
                    user.name
                        .toLowerCase()
                        .includes(query) ||

                    user.handle
                        .toLowerCase()
                        .includes(query)
                )
        );


    peopleList.innerHTML = "";


    matchingUsers.forEach(
        user => {

            peopleList.appendChild(
                createPersonElement(
                    user
                )
            );

        }
    );


    const matchingPosts =
        posts.filter(
            post => {

                const user =
                    users.find(
                        item =>
                            item.id === post.userId
                    );


                return (
                    post.content
                        .toLowerCase()
                        .includes(query) ||

                    (
                        user &&
                        user.name
                            .toLowerCase()
                            .includes(query)
                    )

                );

            }
        );


    trendingList.innerHTML = "";


    matchingPosts
        .slice(0, 5)
        .forEach(
            post => {

                const div =
                    document.createElement(
                        "div"
                    );


                div.className =
                    "trend-item";


                div.innerHTML = `

                    <span class="trend-category">
                        POST
                    </span>

                    <strong class="trend-title">
                        ${escapeHTML(
                            post.content
                                .slice(0, 55)
                        )}${
                            post.content.length > 55
                                ? "..."
                                : ""
                        }
                    </strong>

                `;


                trendingList.appendChild(
                    div
                );

            }
        );

}


/* =====================================================
   GLOBAL SEARCH
===================================================== */

globalSearch.addEventListener(
    "input",
    function() {

        const query =
            this.value
                .trim()
                .toLowerCase();


        if (!query) {

            renderFeed();

            return;

        }


        const results =
            posts.filter(
                post => {

                    const user =
                        users.find(
                            item =>
                                item.id === post.userId
                        );


                    return (
                        post.content
                            .toLowerCase()
                            .includes(query) ||

                        (
                            user &&
                            (
                                user.name
                                    .toLowerCase()
                                    .includes(query) ||

                                user.handle
                                    .toLowerCase()
                                    .includes(query)
                            )
                        )
                    );

                }
            );


        renderPosts(
            feed,
            results
        );

    }
);


/* =====================================================
   KEYBOARD SEARCH
===================================================== */

document.addEventListener(
    "keydown",
    function(event) {

        if (
            (
                event.ctrlKey ||
                event.metaKey
            ) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            globalSearch.focus();

        }

    }
);


/* =====================================================
   EMOJI
===================================================== */

document
    .getElementById(
        "emojiButton"
    )
    .addEventListener(
        "click",
        function() {

            const emojis =
                [
                    " 😊",
                    " 🚀",
                    " ✨",
                    " 🔥",
                    " 💡",
                    " ❤️",
                    " 🎯"
                ];


            const randomEmoji =
                emojis[
                    Math.floor(
                        Math.random() *
                        emojis.length
                    )
                ];


            if (
                postInput.value.length <
                140
            ) {

                postInput.value +=
                    randomEmoji;

                postInput.dispatchEvent(
                    new Event("input")
                );

                postInput.focus();

            }

        }
    );


/* =====================================================
   IMAGE BUTTON
===================================================== */

document
    .getElementById(
        "imageButton"
    )
    .addEventListener(
        "click",
        function() {

            showToast(
                "Image upload is available in the full backend version."
            );

        }
    );


/* =====================================================
   LOGOUT
===================================================== */

document
    .getElementById(
        "logoutButton"
    )
    .addEventListener(
        "click",
        function() {

            localStorage.removeItem(
                "pulseCurrentUser"
            );

            currentUser = null;

            showLogin();

            loginUsername.value = "";

            showToast(
                "You have been logged out."
            );

        }
    );


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(
    message
) {

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            function() {

                toast.classList.remove(
                    "show"
                );

            },
            2600
        );

}


/* =====================================================
   TIME
===================================================== */

function timeAgo(
    timestamp
) {

    const seconds =
        Math.floor(
            (
                Date.now() -
                timestamp
            ) / 1000
        );


    if (seconds < 10) {

        return "now";

    }


    if (seconds < 60) {

        return `${seconds}s`;

    }


    const minutes =
        Math.floor(
            seconds / 60
        );


    if (minutes < 60) {

        return `${minutes}m`;

    }


    const hours =
        Math.floor(
            minutes / 60
        );


    if (hours < 24) {

        return `${hours}h`;

    }


    const days =
        Math.floor(
            hours / 24
        );


    if (days < 7) {

        return `${days}d`;

    }


    return new Date(
        timestamp
    ).toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric"
        }
    );

}


/* =====================================================
   HELPERS
===================================================== */

function capitalizeWords(
    text
) {

    return text
        .split(" ")
        .map(
            word =>
                word
                    .charAt(0)
                    .toUpperCase() +
                word.slice(1)
        )
        .join(" ");

}


function escapeHTML(
    text
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        text;


    return div.innerHTML;

}


/* =====================================================
   REFRESH EVERYTHING
===================================================== */

function refreshAllFeeds() {

    renderFeed();

    renderFollowingFeed();

    renderProfile();

    renderPeople();

    renderTrending();

    updateProfileStats();

}


/* =====================================================
   INITIAL LOAD
===================================================== */

if (currentUser) {

    createCurrentUserIfNeeded();

    showApp();

}

else {

    showLogin();

}