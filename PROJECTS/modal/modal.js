const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");

const openModal= () => {
    console.log("Modal is open");
    modal.classList.add("active");
    overlay.classList.add("overlayactive");
};

const closeModal =()=> {
     console.log("Modal is closed");
     modal.classList.remove("active");
    overlay.classList.remove("overlayactive");
    
};

const followBtn = document.querySelector('.btn-follow');
const toast = document.getElementById('toast');

followBtn.addEventListener('click', () => {
  if (followBtn.classList.contains('following')) {
    // Unfollow action
    followBtn.classList.remove('following');
    followBtn.textContent = 'Follow me';
    showToast("You unfollowed Vaishnavi!");
  } else {
    // Follow action
    followBtn.classList.add('following');
    followBtn.textContent = 'Following';
    showToast("You followed Vaishnavi!");
  }
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// function toggleFollow() {
//   const followBtn = document.querySelector('.btn-follow');
//   const toast = document.getElementById('toast');

//   if (followBtn.classList.contains('following')) {
//     followBtn.classList.remove('following');
//     followBtn.textContent = 'Follow me';
//     showToast("You unfollowed Vaishnavi!");
//   } else {
//     followBtn.classList.add('following');
//     followBtn.textContent = 'Following';
//     showToast("You followed Vaishnavi!");
//   }
// }

// function showToast(message) {
//   const toast = document.getElementById('toast');
//   toast.textContent = message;
//   toast.classList.add('show');

//   setTimeout(() => {
//     toast.classList.remove('show');
//   }, 3000);
// }

// {/* <button onclick="toggleFollow()" class="btn-follow btn-card">Follow me</button> */} //if i would have used onclick


