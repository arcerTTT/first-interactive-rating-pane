const submitButton = document.querySelector('.submit-btn')
const ratingState = document.querySelector('.rating-state')
const thankYouState = document.querySelector('.thank-you-state')
const actualRating = document.querySelector('.chosen-rating')


submitButton.addEventListener('click', (event) => {
    event.preventDefault();
    const checkedInput = document.querySelector('input[name="rating"]:checked')
        if (checkedInput) {
            actualRating.textContent = checkedInput.value;
            ratingState.classList.add('hidden');
            thankYouState.classList.remove('hidden');
        } else {
            alert('Please select a rating before submitting!')
        }

})