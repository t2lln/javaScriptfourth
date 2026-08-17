// 1.
let data1 = '{"name":"John","age":30}';
let obj1 = JSON.parse(data1);
console.log("1.", obj1.name);

// 2.
let studentsJSON = '[{"name":"Ali"}, {"name":"Lina"}]';
let students = JSON.parse(studentsJSON);
console.log("2.");
students.forEach(student => console.log(student.name));

// 3.
let info = '{"user":{"name":"Sara","scores":{"math":90}}}';
let infoObj = JSON.parse(info);
console.log("3.", infoObj.user.scores.math);

// 4.
let invalidJSON = '{"name": "John", "age": 30,}';
try {
  JSON.parse(invalidJSON);
} catch (error) {
  let fixedJSON = '{"name": "John", "age": 30}';
  let fixedObj = JSON.parse(fixedJSON);
  console.log("4.", fixedObj);
}

// 5.
let userJSON5 = '{"name":"Adam","age":22}';
let userObj5 = JSON.parse(userJSON5);
userObj5.age = 25;
console.log("5.", userObj5);

// 6.
let json6 = '{"active":true,"data":null}';
let obj6 = JSON.parse(json6);
console.log("6. active:", typeof obj6.active, "| data:", typeof obj6.data);

// 7.
let gradesJSON = '{"grades":[50, 60, 70]}';
let gradesObj = JSON.parse(gradesJSON);
let totalGrades = gradesObj.grades.reduce((sum, score) => sum + score, 0);
console.log("7.", totalGrades);

// 8.
let productsJSON = '[{"name":"Item1", "price":30}, {"name":"Item2", "price":60}, {"name":"Item3", "price":80}]';
let products = JSON.parse(productsJSON);
console.log("8.");
products.filter(product => product.price > 50).forEach(p => console.log(p));

// 9.
let dateJSON = '{"created":"2024-01-10"}';
let dateObj = JSON.parse(dateJSON);
let parsedDate = new Date(dateObj.created);
console.log("9.", parsedDate);

// 10.
let tasksJSON = '{"tasks":["Study JS", "Clean Room", "Exercise"]}';
let tasksObj = JSON.parse(tasksJSON);
let taskUl = document.getElementById("task-list");
if (taskUl) {
  tasksObj.tasks.forEach(task => {
    let li = document.createElement("li");
    li.textContent = task;
    taskUl.appendChild(li);
  });
}

// 11.
let user11 = { name: "Mona", age: 28 };
let jsonString11 = JSON.stringify(user11);
console.log("11.", jsonString11);

// 12.
let skillsObj = {
  name: "Developer",
  skills: ["JS", "HTML", "CSS"]
};
console.log("12.", JSON.stringify(skillsObj));

// 13.
let settings = { theme: "dark", lang: "en" };
localStorage.setItem("settings", JSON.stringify(settings));
console.log("13.", localStorage.getItem("settings"));

// 14.
let authObj = { username: "admin", password: "1234" };
let jsonWithoutPassword = JSON.stringify(authObj, (key, value) => {
  return key === "password" ? undefined : value;
});
console.log("14.", jsonWithoutPassword);

// 15.
let objWithDate = { name: "Event", date: new Date() };
console.log("15.", JSON.stringify(objWithDate));

// 16.
let objWithFunc = { name: "Test", action: function() { return 5; } };
console.log("16.", JSON.stringify(objWithFunc));

// 17.
let formattedJSON = JSON.stringify(user11, null, 4);
console.log("17.\n" + formattedJSON);

// 18.
let invoice = { id: 101, items: ["Laptop", "Mouse"], total: 1200 };
let invoiceJSON = JSON.stringify(invoice);
console.log("18.", invoiceJSON.length);

// 19.
let userWithTasks = {
  id: 1,
  name: "Alex",
  todos: [{ id: 1, task: "Task 1" }, { id: 2, task: "Task 2" }]
};
console.log("19.", JSON.stringify(userWithTasks));

// 20.
let largeObj = { title: "Dashboard", stats: { views: 1000, likes: 500 } };
let stringifiedLarge = JSON.stringify(largeObj);
let parsedLarge = JSON.parse(stringifiedLarge);
let userDisplay = document.getElementById("user-display");
if (userDisplay) {
  userDisplay.innerHTML = `<p>Title: ${parsedLarge.title} | Views: ${parsedLarge.stats.views}</p>`;
}

// 21.
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(users => {
    console.log("21.");
    users.forEach(u => console.log(u.name));
  })
  .catch(error => console.error(error));

// 22.
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(res => res.json())
  .then(post => {
    let task22 = document.getElementById("task-22");
    if (task22) {
      let h2 = document.createElement("h2");
      h2.textContent = post.title;
      task22.appendChild(h2);
    }
  });

// 23.
fetch("https://jsonplaceholder.typicode.com/todos")
  .then(res => res.json())
  .then(todos => {
    let completedTodos = todos.filter(item => item.completed === true);
    let ul = document.getElementById("completed-todos");
    if (ul) {
      completedTodos.slice(0, 10).forEach(todo => {
        let li = document.createElement("li");
        li.textContent = todo.title;
        ul.appendChild(li);
      });
    }
  });

// 24.
fetch("https://jsonplaceholder.typicode.com/photos/1")
  .then(res => res.json())
  .then(photo => {
    let container = document.getElementById("image-container");
    if (container) {
      let img = document.createElement("img");
      img.src = "./image./demo.jpg";
      img.alt = "cat";
      container.appendChild(img);
    }
  });

// 25.
fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ title: "New Assignment Post", body: "Sample Content", userId: 1 })
})
  .then(res => res.json())
  .then(data => console.log("25.", data));

// 26.
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(user => {
    let container = document.getElementById("user-card-container");
    if (container) {
      let card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3>${user.name}</h3><p>Email: ${user.email}</p><p>City: ${user.address.city}</p>`;
      container.appendChild(card);
    }
  });

// 27.
fetch("https://jsonplaceholder.typicode.com/comments")
  .then(res => res.json())
  .then(comments => {
    let firstFive = comments.slice(0, 5);
    let ul = document.getElementById("comments-list");
    if (ul) {
      firstFive.forEach(comment => {
        let li = document.createElement("li");
        li.textContent = comment.name;
        ul.appendChild(li);
      });
    }
  });

// 28 & 29.
let fetchBtn = document.getElementById("fetch-btn");
if (fetchBtn) {
  fetchBtn.addEventListener("click", () => {
    fetch("https://jsonplaceholder.typicode.com/posts/2")
      .then(res => res.json())
      .then(data => {
        let jsonPre = document.getElementById("json-pre");
        if (jsonPre) {
          jsonPre.textContent = JSON.stringify(data, null, 2);
        }
      });
  });
}

// 30.
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => {
    let container = document.getElementById("table-container");
    if (container) {
      let table = document.createElement("table");
      table.innerHTML = `<tr><th>ID</th><th>Name</th><th>Username</th></tr>`;
      data.slice(0, 5).forEach(user => {
        let row = table.insertRow();
        row.insertCell(0).textContent = user.id;
        row.insertCell(1).textContent = user.name;
        row.insertCell(2).textContent = user.username;
      });
      container.appendChild(table);
    }
  });

// 31.
fetch("https://invalid-endpoint-domain-example.com/api")
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(error => console.log("31.", error.message));

// 32.
let allPosts = [];
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(posts => {
    allPosts = posts.slice(0, 20);
  });

let searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    let query = e.target.value.toLowerCase();
    let ul = document.getElementById("search-results");
    if (!ul) return;
    ul.innerHTML = "";
    if (!query) return;

    let filtered = allPosts.filter(p => p.title.toLowerCase().includes(query));
    filtered.forEach(p => {
      let li = document.createElement("li");
      li.textContent = p.title;
      ul.appendChild(li);
    });
  });
}

// BONUS Task
let formName = document.getElementById("form-name");
let formEmail = document.getElementById("form-email");
let bonusForm = document.getElementById("bonus-form");

if (formName && formEmail && bonusForm) {
  let savedFormData = JSON.parse(localStorage.getItem("formData")) || {};
  formName.value = savedFormData.name || "";
  formEmail.value = savedFormData.email || "";

  bonusForm.addEventListener("input", () => {
    let currentData = {
      name: formName.value,
      email: formEmail.value
    };
    localStorage.setItem("formData", JSON.stringify(currentData));
  });
}

// 33.
let dashboardConfig = JSON.parse('{"theme":"dark", "language":"en"}');
let dashDiv = document.getElementById("dashboard");
if (dashDiv) {
  if (dashboardConfig.theme === "dark") {
    dashDiv.style.backgroundColor = "#333";
    dashDiv.style.color = "#fff";
  }
  dashDiv.textContent = `Dashboard initialized in language: ${dashboardConfig.language.toUpperCase()}`;
}

// 34.
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(res => res.json())
  .then(userData => {
    let mergedData = { ...userData, status: "Active", lastLogin: new Date() };
    console.log("34.", mergedData);
  });

// 35.
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res => res.json())
  .then(posts => {
    let postCounts = {};
    posts.slice(0, 20).forEach(p => {
      postCounts[p.userId] = (postCounts[p.userId] || 0) + 1;
    });

    let chartDiv = document.getElementById("chart-container");
    if (chartDiv) {
      for (let userId in postCounts) {
        let count = postCounts[userId];
        let bar = document.createElement("div");
        bar.className = "chart-bar";
        bar.style.width = `${count * 30}px`;
        bar.textContent = `User ${userId}: ${count} posts`;
        chartDiv.appendChild(bar);
      }
    }
  });