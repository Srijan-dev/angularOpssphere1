--------------------Application Shell Pattern
Browser
    │
    ▼
AppComponent
    │
    ▼
RouterOutlet
    │
    ▼
MainLayout
    │
    ├── Header
    ├── Sidebar
    └── RouterOutlet
            │
            ▼
      Dashboard (later)

----Relationship table

One Department contains many Employees.
Every Employee belongs to one Department.
One Employee can manage many Projects.
One Project is managed by one Employee.
One Employee can work on many Projects.
One Project can have many Employees (through the projectMembers table).
One Project contains many Tasks.
Every Task belongs to one Project.
One Employee can be assigned many Tasks.
Every Task is assigned to one Employee.
One Employee can create many Tasks.
Every Employee can report to another Employee through the managerId field, creating the organization's reporting hierarchy.