let totalEarned = 0;

const adButtons = document.querySelectorAll('.watchAd');

adButtons.forEach(button => {
    button.addEventListener('click', () => {
        const amount = parseInt(button.getAttribute('data-amount'));
        totalEarned += amount;

        alert(`অভিনন্দন! আপনি ${amount} টাকা ইনকাম করেছেন।`);

        document.getElementById('totalEarned').innerText = totalEarned;
    });
});

