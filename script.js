const reels = [
  {
    isMuted: true,
    username: "travel_with_arya",
    likeCount: 15200,
    isLiked: false,
    commentCount: 340,
    caption: "Golden hour in Manali hits different!",
    video: "./Assets/video1.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 120,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "fitbyneha",
    likeCount: 8200,
    isLiked: true,
    commentCount: 210,
    caption: "5-minute morning workout routine!",
    video: "./Assets/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    shareCount: 65,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "foodie_kush",
    likeCount: 24000,
    isLiked: false,
    commentCount: 780,
    caption: "Street momos review in Delhi 🔥",
    video: "./Assets/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    shareCount: 310,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "coding_with_rahul",
    likeCount: 5400,
    isLiked: false,
    commentCount: 95,
    caption: "JavaScript tip that will save your time!",
    video: "./Assets/video4.mp4",
    userprofile: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    shareCount: 48,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "dancebyisha",
    likeCount: 33200,
    isLiked: true,
    commentCount: 1200,
    caption: "Grooving to my favorite Bollywood track 💃",
    video: "./Assets/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    shareCount: 502,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "techinsider_india",
    likeCount: 11000,
    isLiked: false,
    commentCount: 430,
    caption: "This new gadget is insane!",
    video: "./Assets/video6.mp4",
    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    shareCount: 190,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "pet_tales",
    likeCount: 28000,
    isLiked: true,
    commentCount: 900,
    caption: "Cutest dog reaction you'll see today!",
    video: "./Assets/video7.mp4",
    userprofile: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    shareCount: 410,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "makeupbyrhea",
    likeCount: 7600,
    isLiked: false,
    commentCount: 180,
    caption: "Quick glam look under 5 minutes!",
    video: "./Assets/video8.mp4",
    userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    shareCount: 73,
    isFollowed: false,
  },
  {
    isMuted: true,
    username: "nature_clicks",
    likeCount: 19400,
    isLiked: true,
    commentCount: 530,
    caption: "Waterfalls make everything peaceful.",
    video: "./Assets/video9.mp4",
    userprofile: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    shareCount: 260,
    isFollowed: true,
  },
  {
    isMuted: true,
    username: "carreviews_amit",
    likeCount: 8800,
    isLiked: false,
    commentCount: 250,
    caption: "Test driving the new EV sedan!",
    video: "./Assets/video10.mp4",
    userprofile: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    shareCount: 112,
    isFollowed: false,
  },
];

let all = document.querySelector(".all-reels");

function addData() {
  reels.forEach(function (elem, idx) {
    all.innerHTML += `<div class="reel">
                    <video loop autoplay ${elem.isMuted ? "muted" : ""} src="${
      elem.video
    }" ></video>
                    <div class="mute" id=${idx}>
                    ${
                      elem.isMuted
                        ? '<i class="ri-volume-mute-fill"></i>'
                        : '<i class="ri-volume-up-line"></i>'
                    }</div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userprofile}" alt="">
                            <h4>${elem.username}</h4>
                            <button class="follow">${
                              elem.isFollowed ? "Unfollow" : "Follow"
                            }</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                     <div class="right">
                        <div id=${idx} class="like">
                            <h4 class="like-icon icon">${
                              elem.isLiked
                                ? '<i class="love ri-heart-3-fill"></i>'
                                : '<i class="ri-heart-3-line"></i>'
                            }</h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                         <div class="share">
                            <h4 class="share-icon icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
                            
                        </div>
                     </div>
                </div>`;
  });
}
addData();

all.addEventListener("click", function (dets) {
  if (dets.target.className == "like") {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;
    } else {
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;
    }

    addData();
  }

  if (dets.target.className == "follow") {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = true;
    } else {
      reels[dets.target.id].isFollowed = false;
    }

    addData();
  }

  if (dets.target.className == "mute") {
    if (!reels[dets.target.id].isMuted) {
      reels[dets.target.id].isMuted = true;
    } else {
      reels[dets.target.id].isMuted = false;
    }

    addData();
  }
});
