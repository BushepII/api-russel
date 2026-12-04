const userForm = document.getElementById('userForm');
const updateUserForm = document.getElementById('updateUserForm');
const deleteUserForm = document.getElementById('deleteUserForm');

const userMessage = document.getElementById('userMessage');
const updateUserMessage = document.getElementById('updateUserMessage');
const deleteUserMessage = document.getElementById('deleteUserMessage');



userForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const userName = document.getElementById('userName').value;
    const userMail = document.getElementById('userMail').value;
    const userPassword = document.getElementById('userPassword').value;

    try {
        const response = await fetch('/api/user', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: userName,
                email: userMail,
                password: userPassword
            })
        });

        const data = await response.json();

        if (!response.ok) {
            userMessage.textContent = data.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        userMessage.textContent = 'un problème est survenu'
    }
});

updateUserForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const userID = document.getElementById('updateUserID').value.trim();
    const userName = document.getElementById('updateUserName').value.trim();
    const userMail = document.getElementById('updateUserMail').value.trim();

    const data = {};

    if (userName) {
        data.name = userName;
    }

    if (userMail) {
        data.email = userMail;
    }

    if (Object.keys(data).length === 0) {
        updateUserMessage.textContent = 'Aucune modification renseignée';
        return;
    }

    try {
        const response = await fetch(`/api/user/${userID}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            updateUserMessage.textContent = result.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        updateUserMessage.textContent = 'un problème est survenu'
    }
});

deleteUserForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const deleteUserID = document.getElementById('deleteUserID').value.trim();

    if (!confirm('Souhaitez-vous vraiment supprimer cet utilisateur ?')) {
        return;
    }

    try {
        const response = await fetch(`/api/user/${deleteUserID}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            deleteUserMessage.textContent = result.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        deleteUserMessage.textContent = 'un problème est survenu'
    }
});