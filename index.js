const followersInput = document.getElementById('followers');
const followingInput = document.getElementById('following');
const analyzeButton = document.getElementById('analyze');
const resultsDiv = document.getElementById('results');

let followersData = null;
let followingData = null;
let FollowingNotFollowers = [];

followersInput.addEventListener('change', handleFollowerFiles);
followingInput.addEventListener('change', handleFollowingFiles);
analyzeButton.addEventListener('click', (e) => {
    e.preventDefault();
    analyzeData();
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = `<h3>Your Fauxllowers: ${FollowingNotFollowers.length}</h3><p>To better manage your following, check when you unfollow</p><ul>` + FollowingNotFollowers.map(name => `<label><li><input class="checkboxes" type="checkbox" name="invalid" aria-invalid="true"/>${name}</li></label>`).join('') + "</ul>";

    const checkboxes = resultsDiv.querySelectorAll('.checkboxes');

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            e.preventDefault();
            const li = e.target.closest('li');
            if (e.target.checked) {
                li.style.textDecoration = "line-through";
                li.style.backgroundColor = "rgba(255, 0, 0, 0.2)";
            } else {
                li.style.textDecoration = "none";
                li.style.backgroundColor = "";
            }
        });
    });
});

function handleFollowerFiles() {
    const followersFile = followersInput.files[0];

    if (followersFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            e.preventDefault()
            followersData = JSON.parse(e.target.result);
        };
        reader.readAsText(followersFile);
    }
}

function handleFollowingFiles() {
    const followingFile = followingInput.files[0];

    if (followingFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            e.preventDefault()
            followingData = JSON.parse(e.target.result);
        };
        reader.readAsText(followingFile);
    }
}

function analyzeData() {
    const followerNames = followersData.map(item => item.string_list_data[0].value);
    const followingNames = followingData.relationships_following.map(followed => followed.title);
    console.log("follower names: ", followerNames);
    console.log("following names: ", followingNames);

    FollowingNotFollowers = followingNames.filter(name => !followerNames.includes(name));
    console.log("Following but not followers: ", FollowingNotFollowers);
}
