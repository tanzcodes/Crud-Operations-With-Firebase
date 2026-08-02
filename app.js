const firebaseConfig = {
    apiKey: "AIzaSyB-VLsQtgucGtOv1hAWUuZr6b-ld4OoKBA",
    authDomain: "crudoperations-6f4cd.firebaseapp.com",
    databaseURL: "https://crudoperations-6f4cd-default-rtdb.firebaseio.com",
    projectId: "crudoperations-6f4cd",
    storageBucket: "crudoperations-6f4cd.firebasestorage.app",
    messagingSenderId: "51280760741",
    appId: "1:51280760741:web:fabb5f0cd6a56f8fd2624c",
    measurementId: "G-CSRPGXE43N"
  };

  firebase.initializeApp(firebaseConfig)

let rollV, nameV, genderV, addressV;

function readForm() {
    rollV = document.getElementById('rollNo').value;
    nameV = document.getElementById('fullName').value;
    genderV = document.getElementById('gender').value;
    addressV = document.getElementById('address').value;
}
function validateForm() {
    if (
        rollV.trim() === "" ||
        nameV.trim() === "" ||
        genderV.trim() === "" ||
        addressV.trim() === ""
    ) {
        alert("Please fill all fields!");
        return false;
    }
    return true;
}

document.getElementById('create').onclick = function () {

    readForm();

    if (!validateForm()) {
        return;
    }

    let ref = firebase.database().ref('student/' + rollV);

    ref.once('value', function (snapshot) {

        if (snapshot.exists()) {
            alert("Roll No already exists!");
        } else {

            ref.set({
                rollNo: rollV,
                fullName: nameV,
                gender: genderV,
                address: addressV
            });

            alert("Data Created!");

            document.getElementById('rollNo').value = "";
            document.getElementById('fullName').value = "";
            document.getElementById('gender').value = "";
            document.getElementById('address').value = "";
        }

    });

}
document.getElementById('read').onclick = function () {

    readForm();

    if (rollV.trim() == "") {
        alert("Please enter Roll No!");
        return;
    }

    firebase.database().ref('student/' + rollV).once('value', function (snap) {

        if (snap.exists()) {

            document.getElementById('rollNo').value = snap.val().rollNo;
            document.getElementById('fullName').value = snap.val().fullName;
            document.getElementById('gender').value = snap.val().gender;
            document.getElementById('address').value = snap.val().address;

        } else {
            alert("Record not found!");
        }

    });

}
document.getElementById('update').onclick = function () {

    readForm();

    if (!validateForm()) {
        return;
    }

    let ref = firebase.database().ref('student/' + rollV);

    ref.once('value', function(snapshot){

        if(snapshot.exists()){

            ref.update({
                fullName: nameV,
                gender: genderV,
                address: addressV
            });

            alert("Data Updated!");

            document.getElementById('rollNo').value = "";
            document.getElementById('fullName').value = "";
            document.getElementById('gender').value = "";
            document.getElementById('address').value = "";

        }else{
            alert("Roll No not found!");
        }

    });

}

document.getElementById('delete').onclick = function () {

    readForm();

    if (rollV.trim() == "") {
        alert("Please enter Roll No!");
        return;
    }

    let ref = firebase.database().ref('student/' + rollV);

    ref.once('value', function(snapshot){

        if(snapshot.exists()){

            ref.remove();
            alert("Data Deleted!");

            document.getElementById('rollNo').value = "";
            document.getElementById('fullName').value = "";
            document.getElementById('gender').value = "";
            document.getElementById('address').value = "";

        }else{
            alert("Roll No not found!");
        }

    });

}

