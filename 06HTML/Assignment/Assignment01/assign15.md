# Assignment 15: Project Team and Task Management

**Objective:** Create a webpage displaying the project team structure and their assigned tasks using nested HTML tables.

**File Name:** `team_tasks.html`

## Requirements

### 1. Outer Table Structure

Create an outer table with the following columns:

- Team Member Name
- Role
- Tasks

### 2. Sample Team Data

| Team Member Name | Role |
|---|---|
| Alice | Project Manager |
| Bob | Developer |
| Carol | Tester |

### 3. Nested Tables

Inside the **Tasks** column, create a separate nested table for each team member.

**Alice – Project Manager**

| Task Name | Deadline |
|---|---|
| Prepare Project Plan | 2025-01-20 |
| Client Communication | 2025-01-22 |

**Bob – Developer**

| Task Name | Deadline |
|---|---|
| Develop Login Module | 2025-01-25 |
| Fix Bug #1234 | 2025-01-27 |

**Carol – Tester**

| Task Name | Deadline |
|---|---|
| Test Login Module | 2025-01-28 |
| Create Test Report | 2025-01-30 |

### 4. Additional Requirements

1. Use the `<table>` tag for the outer table.
2. Use nested `<table>` tags inside the Tasks column.
3. Each nested table must contain two columns:
   - Task Name
   - Deadline
4. Add the following caption to the outer table: **"Project Team and Task Overview."**
5. Add a caption to each nested table using the format: **"Tasks Assigned to [Team Member Name]."**
6. Use appropriate `<tr>`, `<th>`, and `<td>` tags.
7. Ensure proper HTML indentation.
8. Do not use CSS.