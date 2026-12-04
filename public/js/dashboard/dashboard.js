const logoutButton = document.getElementById('logoutButton');

document.getElementById('logoutButton').addEventListener('click', async () => {
    const response = await fetch('/logout', {
        method: 'POST'
    });

    if (response.ok) {
        window.location.replace('/');
    }
});

const formatFrenchDate = (value) => {
    const [year, month, day] = value.split('-');

    return `${day}/${month}/${year}`;
};