


const employees = [
  {
    id: 1,
    firstName: "Aarav",
    email: "e@e.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Design Homepage UI",
        description: "Create layout for homepage banners and sections.",
        date: "2025-02-10",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Navbar Bug",
        description: "Navbar not responding on mobile view.",
        date: "2025-02-08",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Team Meeting",
        description: "Discuss upcoming sprint requirements.",
        date: "2025-02-06",
        category: "general",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 2,
    firstName: "Riya",
    email: "employee2@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Login Page",
        description: "Develop responsive login screen for client project.",
        date: "2025-02-09",
        category: "development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Images",
        description: "Compress and optimize all hero banner images.",
        date: "2025-02-07",
        category: "design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix API Errors",
        description: "Resolve issues in user authentication API.",
        date: "2025-02-05",
        category: "backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Product Page UI",
        description: "Revamp UI for product listing page.",
        date: "2025-02-11",
        category: "design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Kunal",
    email: "employee3@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Set Up Database",
        description: "Initialize MongoDB with required collections.",
        date: "2025-02-10",
        category: "backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix 404 Page Routing",
        description: "Ensure unknown routes redirect correctly.",
        date: "2025-02-08",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Testing APIs",
        description: "Perform Postman testing for all user routes.",
        date: "2025-02-06",
        category: "backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 4,
    firstName: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Create Footer UI",
        description: "Design clean footer section with links.",
        date: "2025-02-09",
        category: "design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Fix Image Slider",
        description: "Slider autoplay not working on landing page.",
        date: "2025-02-07",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Write Documentation",
        description: "Add project setup guide to README.md.",
        date: "2025-02-05",
        category: "documentation",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Landing Page Updates",
        description: "Update hero text and CTA button styling.",
        date: "2025-02-12",
        category: "design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 5,
    firstName: "Aditya",
    email: "employee5@example.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Backend Error Logs",
        description: "Analyze server error logs for failures.",
        date: "2025-02-11",
        category: "backend",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update Contact Form",
        description: "Fix validation issues in contact form.",
        date: "2025-02-08",
        category: "development",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Employee Meeting",
        description: "Discuss project progress with team.",
        date: "2025-02-06",
        category: "general",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  }
];



const admin = [
  {
    id: 1,
    email: "admin@example.com",
    password: "123"
  }
];

export const  setLocalStorage = ()=>{
    localStorage.setItem('employees', JSON.stringify(employees));
     localStorage.setItem('admin', JSON.stringify(admin));
}

export const  getLocalStorage = ()=>{

  const employees =  JSON.parse(localStorage.getItem('employees'))
  const admin =  JSON.parse(localStorage.getItem('admin'))

return {employees, admin}
 
}



