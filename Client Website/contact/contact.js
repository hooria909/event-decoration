var firebaseConfig = {
    apiKey: "AIzaSyCOk3em-SWMoiolBPfWjDRD-Na0VPoWCD0",
    authDomain: "event-decor-management.firebaseapp.com",
    projectId: "event-decor-management",
    databaseURL: "https://event-decor-management-default-rtdb.firebaseio.com/",
    storageBucket: "event-decor-management.firebasestorage.app",
    messagingSenderId: "400304680637",
    appId: "1:400304680637:web:cb81b12b14d0c4fd0b11d4"
};

var app = firebase.initializeApp(firebaseConfig);

var db = firebase.database().ref("userForm");

function submitForm() {
    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var eventType = document.getElementById("event").value;
    var message = document.getElementById("message").value.trim();

    if (name === "" || phone === "" || eventType === "" || message === "") {
        Swal.fire({
        title: "SORRY!",
        text: "Required fields are missing!",
        icon: "error"
    });
        return;
    }

    db.push({
        name: name,
        phone: phone,
        eventType: eventType,
        message: message
    });

    Swal.fire({
        title: "THANK YOU!",
        text: "Your form submitted successfully!",
        icon: "success"
    });
    document.getElementById("contactForm").reset();
}
