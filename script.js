function show(data) {
    document.getElementById("output").innerText =
      typeof data === "string" ? data : JSON.stringify(data, null, 2);
  }
  
  function getToken() {
    return document.getElementById("token").value;
  }
  
  // signup
  async function signup() {
    const res = await fetch("/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
      })
    });
  
    show(await res.text());
  }
  
  // login
  async function login() {
    const res = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
      })
    });
  
    const data = await res.json();
    document.getElementById("token").value = data.token;
    show(data);
  }
  
  // create project
  async function createProject() {
    const res = await fetch("/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": getToken()
      },
      body: JSON.stringify({
        name: document.getElementById("projectName").value
      })
    });
  
    show(await res.json());
  }
  
  // add member
  async function addMember() {
    const res = await fetch("/projects/add-member", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": getToken()
      },
      body: JSON.stringify({
        userId: document.getElementById("userId").value,
        projectId: document.getElementById("projectId").value
      })
    });
  
    show(await res.text());
  }
  
  // create task
  async function createTask() {
    const res = await fetch("/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": getToken()
      },
      body: JSON.stringify({
        title: document.getElementById("title").value,
        description: document.getElementById("desc").value,
        dueDate: document.getElementById("due").value,
        priority: document.getElementById("priority").value,
        assignedTo: document.getElementById("assign").value,
        projectId: document.getElementById("taskProjectId").value
      })
    });
  
    show(await res.text());
  }
  
  // update task
  async function updateTask() {
    const res = await fetch(`/tasks/${document.getElementById("taskId").value}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": getToken()
      },
      body: JSON.stringify({
        status: document.getElementById("status").value
      })
    });
  
    show(await res.text());
  }
  
  // my tasks
  async function getMyTasks() {
    const res = await fetch("/my-tasks", {
      headers: { "Authorization": getToken() }
    });
  
    show(await res.json());
  }
  
  // dashboard
  async function dashboard() {
    const res = await fetch("/dashboard", {
      headers: { "Authorization": getToken() }
    });
  
    show(await res.json());
  }