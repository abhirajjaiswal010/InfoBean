const github = async (user_name) => {
  try {
    let github_Ac = await fetch(`https://api.github.com/users/${user_name}`);
console.log(github_Ac);

    // Check if user is not found
    if (!github_Ac.ok) {
      throw new Error("User not found");
    }

    let github_json = await github_Ac.json(); // Convert response to JSON

    let img = document.querySelector(".avatar_img");
    img.src = github_json.avatar_url;

    let user = document.querySelector(".user_name");
    user.innerHTML = github_json.name || "No name available";

    // await new Promise((resolve) => setTimeout(resolve, 3000));

    // img.remove();

    return github_json;
  } catch (error) {
    console.log("Error:", error.message);

    let user = document.querySelector(".user_name");
    user.innerHTML = "GitHub user not found 😢";

    let img = document.querySelector(".avatar_img");
    img.src = ""; // Clear the image
  }
};

github("abhirajjaiswal010"); // Try with valid and invalid usernames
