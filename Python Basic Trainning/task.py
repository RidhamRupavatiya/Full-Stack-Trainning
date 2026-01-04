api = {
    "projects": [
        {
            "project_id": "PRJ001",
            "name": "Website Redesign",
            "status": "in_progress",
            "priority": "high",
            "tasks": [
                {
                    "task_id": "TSK001",
                    "description": "Design homepage layout",
                    "assignee": "John Doe",
                    "due_date": "2025-03-01",
                    "status": "pending",
                    "estimated_hours": 90,
                    "dependencies": []
                },
                {
                    "task_id": "TSK002",
                    "description": "Implement responsive design",
                    "assignee": "Jane Smith",
                    "due_date": "2025-03-05",
                    "status": "in_progress",
                    "estimated_hours": 20,
                    "dependencies": ["TSK001"]
                }
            ]
        },
        {
            "project_id": "PRJ002",
            "name": "Database Optimization",
            "status": "pending",
            "priority": "medium",
            "tasks": [
                {
                    "task_id": "TSK003",
                    "description": "Analyze current schema",
                    "assignee": "Mike Johnson",
                    "due_date": "2025-03-15",
                    "status": "pending",
                    "estimated_hours": 8,
                    "dependencies": []
                },
                {
                    "task_id": "TSK004",
                    "description": "Implement indexing",
                    "assignee": "Mike Johnson",
                    "due_date": "2025-03-20",
                    "status": "pending",
                    "estimated_hours": 15,
                    "dependencies": ["TSK003"]
                }
            ]
        }
    ],
    "team_members": [
        {
            "name": "John Doe",
            "role": "Designer",
            "max_hours_per_week": 40
        },
        {
            "name": "Jane Smith",
            "role": "Frontend Developer",
            "max_hours_per_week": 40
        },
        {
            "name": "Mike Johnson",
            "role": "Database Administrator",
            "max_hours_per_week": 40
        }
    ]
}

name = input('Enter name: ')

for project in api["projects"]:
    for task in project["tasks"]:
        if task["assignee"] == name:
            estimated_hours = task["estimated_hours"]
            print(f"Estimated hours for {name}: {estimated_hours}")
