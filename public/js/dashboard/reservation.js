const postReservationForm = document.getElementById('postReservationForm');
const postReservationMessage = document.getElementById('postReservationMessage');

const deleteReservationForm = document.getElementById('deleteReservationForm');
const deleteReservationMessage = document.getElementById('deleteReservationMessage');

const getReservationForm = document.getElementById('getReservationForm');
const getReservationMessage = document.getElementById('getReservationMessage');
const reservationDetails = document.getElementById('reservationDetails');

postReservationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayID = document.getElementById('reservationCatwayID').value.trim();
    const clientName = document.getElementById('nameReservation').value.trim();
    const boatName = document.getElementById('nameBoatReservation').value;
    const checkIn = formatFrenchDate(document.getElementById('checkinReservation').value);
    const checkOut = formatFrenchDate(document.getElementById('checkoutReservation').value);

    try {
        const response = await fetch(`/api/catways/${catwayID}/reservations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                clientName,
                boatName,
                checkIn,
                checkOut
            })
        });

        const data = await response.json();

        if (!response.ok) {
            postReservationMessage.textContent = data.message;
            return;
        }

        window.location.reload();

    } catch (error) {
        console.error(error);
        postReservationMessage.textContent = 'Un problème est survenu';
    }
});

deleteReservationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayID = document.getElementById('deleteReservationCatwayID').value.trim();
    const reservationID = document.getElementById('deleteReservationID').value.trim();

    try {
        const response = await fetch(`/api/catways/${catwayID}/reservations/${reservationID}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            deleteReservationMessage.textContent = data.message;
            return;
        }

        window.location.reload();
    } catch (error) {
        console.error(error);
        deleteReservationMessage.textContent = 'Un problème est survenu';
    }
});

getReservationForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const catwayID = document.getElementById('getReservationCatwayID').value.trim();
    const reservationID = document.getElementById('getReservationID').value.trim();

    reservationDetails.hidden = true;
    getReservationMessage.textContent = '';

    try {
        const response = await fetch(`/api/catways/${catwayID}/reservations/${reservationID}`, {
            method: 'GET'
        });

        const data = await response.json();

        if (!response.ok) {
            getReservationMessage.textContent = data.message;
            return;
        }

        const reservation = data.reservation;

        document.getElementById('reservationClient').textContent = reservation.clientName;
        document.getElementById('reservationBoat').textContent = reservation.boatName;
        document.getElementById('reservationCheckIn').textContent = new Date(reservation.checkIn).toLocaleDateString('fr-FR', {timeZone: 'UTC' });
        document.getElementById('reservationCheckOut').textContent = new Date(reservation.checkOut).toLocaleDateString('fr-FR', {timeZone: 'UTC' });
    
        reservationDetails.hidden = false;
    } catch (error) {
        console.error(error);
        getReservationMessage.textContent = 'Un problème est survenu';
    }
});