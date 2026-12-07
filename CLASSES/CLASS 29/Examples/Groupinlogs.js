function UserData(user) {
  console.group("User");
  console.log("Usename:", user.username);

  console.group("Address");
  console.log("City:", user.address.city);
  console.log("Country:", user.address.country);
  console.groupEnd();

  console.group("Interests");
  console.table(user.interests);

  user.interests.forEach((interest, index) => {
    console.log(`Interst ${index + 1}:`, interest);
  });
  console.groupEnd();
  console.groupEnd();
}
const person = {
  username: "Hamza",
  institue: "SKILLS-CAREER",
  address: {
    city: "Jaranwala",
    country: "Pakistan",
  },
  interests: ["Programming", "Poetry"],
};
UserData(person);
