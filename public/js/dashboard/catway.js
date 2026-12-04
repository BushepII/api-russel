const catwayForm = document.getElementById('catwayForm');
const catwayMessage = document.getElementById('catwayMessage');

const updateCatwayForm = document.getElementById('updateCatwayForm');
const updateCatwayMessage = document.getElementById('updateCatwayMessage');

const deleteCatwayForm = document.getElementById('deleteCatwayForm');
const deleteCatwayMessage = document.getElementById('deleteCatwayMessage');

const getCatwayForm = document.getElementById('getCatwayForm');
const getCatwayMessage = document.getElementById('getCatwayMessage');
const catwayDetails = document.getElementById('catwayDetails');

catwayForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayNumber = Number(
        document.getElementById('catwayNumber').value
    );

    const type = document.getElementById('type').value;
    const catwayState = document.getElementById('catwayState').value;

    try {
        const response = await fetch('/api/catways', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                catwayNumber,
                type,
                catwayState
            })
        });

        const data = await response.json();

        if (!response.ok) {
            catwayMessage.textContent = data.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        catwayMessage.textContent = 'Un problème est survenu';
    }
});


updateCatwayForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayID = document.getElementById('updateCatwayID').value.trim();

    const catwayNumber = document.getElementById('updateCatwayNumber').value;

    const type = document.getElementById('updateType').value;
    const catwayState = document.getElementById('updateCatwayState').value;

    const data = {};

    if (catwayNumber !== '') {
        data.catwayNumber = Number(catwayNumber);
    }

    if (type) {
        data.type = type;
    }

    if (catwayState) {
        data.catwayState = catwayState;
    }

    if (Object.keys(data).length === 0) {
        updateCatwayMessage.textContent = 'Aucune modification renseignée';
        return;
    }

    const method = Object.keys(data).length === 3 
        ? 'PUT' 
        : 'PATCH';

    try {
        const response = await fetch(`/api/catways/${catwayID}`, {
            method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            updateCatwayMessage.textContent = result.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        updateCatwayMessage.textContent = 'Un problème est survenu';
    }
});

deleteCatwayForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const deleteCatwayID = document.getElementById('deleteCatwayID').value.trim();

    if (!confirm('Souhaitez-vous vraiment supprimer ce catway ?')) {
        return;
    }

    try {
        const response = await fetch(`/api/catways/${deleteCatwayID}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (!response.ok) {
            deleteCatwayMessage.textContent = result.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        deleteCatwayMessage.textContent = 'un problème est survenu'
    }
});

getCatwayForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayID = document.getElementById('getCatwayID').value.trim();

    catwayDetails.hidden = true;
    getCatwayMessage.textContent = '';

    try {
        const response = await fetch(`/api/catways/${catwayID}`, {
            method: 'GET'
        });

        const data = await response.json();

        if (!response.ok) {
            getCatwayMessage.textContent = data.message;
            return;
        }

        const catway = data.catway;

        document.getElementById('getCatwayNumber').textContent = catway.catwayNumber;
        document.getElementById('getCatwayType').textContent = catway.type;
        document.getElementById('getCatwayState').textContent = catway.catwayState;
    
        catwayDetails.hidden = false;
    } catch (error) {
        console.error(error);
        getCatwayMessage.textContent = 'Un problème est survenu';
    }
});