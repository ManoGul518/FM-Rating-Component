// // declaring variables 
// const ratingSection = document.getElementById('rating-sec');
// const thanksSection = document.getElementById('thanks-sec');
// const oneStarRating = document.getElementById('one-rating');
// const twoStarRating = document.getElementById('two-rating');
// const threeStarRating = document.getElementById('three-rating');
// const fourStarRating = document.getElementById('four-rating');
// const fiveStarRating = document.getElementById('five-rating');
// const ratings = [oneStarRating, twoStarRating, threeStarRating, fourStarRating, fiveStarRating];
// const submitBtn = document.getElementById('submit');
// const outputRating = document.getElementById('rated');
// let selectedRating;

// // logic for rating component 
// ratings.forEach((rating) => {
//     rating.addEventListener('click', () => {
//         ratings.forEach(r => {
//             r.style.backgroundColor = '';
//             r.style.color = '';
//         });
//         rating.style.backgroundColor = 'var(--primary-clr)';
//         rating.style.color = 'var(--white)';
//         selectedRating = rating.innerText.trim();
//     })
// });

// submitBtn.addEventListener('click', () => {
//     if (!selectedRating) {
//         alert('Please select a rating.');
//         return
//     };
//     thanksSection.style.display = 'block';
//     outputRating.textContent = `${selectedRating}`;
// });
// declaring variables 
const ratingSection = document.getElementById('rating-sec');
const thanksSection = document.getElementById('thanks-sec');
const ratings = document.querySelectorAll('.rating');
const submitBtn = document.getElementById('submit');
const outputRating = document.getElementById('rated');
let selectedRating;

// logic for rating component 
ratings.forEach(rating => {
    rating.addEventListener('click', () => {
        // reset styles
        ratings.forEach(r => {
            r.classList.remove('active');
        });

        rating.classList.add('active');

        selectedRating = rating.dataset.value;
    });
});

submitBtn.addEventListener('click', () => {
    if (!selectedRating) {
        alert('Please select a rating.');
        return
    }
    ratingSection.style.display = 'none';
    thanksSection.style.display = 'block';
    outputRating.textContent = selectedRating;
});
