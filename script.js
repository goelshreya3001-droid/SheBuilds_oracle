function saveData(event){
    event.preventDefault();
    let registrations=JSON.parse(
        localStorage.getItem("registrations") )||
       [];
       let form=document.getElementById("registrationForm");
       let newRegistration = {
        name: form.elements["name"].value,
        email: form.elements["email"].value,
        phone: form.elements["phone"].value,
        event: form.elements["event"].value
    };
    registrations.push(newRegistration);
    
    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );
       alert("Registration Successful!");

    form.reset();
}


