// Task 3: addUser(first_name, last_name, email)

export async function addUser(firstName, lastName, email) {

  const response = await fetch("http://localhost:3000/users");
  const users = await response.json();
  const lastUser = users[users.length - 1];
  const newId = lastUser.id + 1;
  const newUser = {
    id: newId,
    first_name: firstName,
    last_name: lastName,
    email: email
  };

  await fetch("http://localhost:3000/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newUser)
  });

  console.log("Usuario agregado:", newUser);
}