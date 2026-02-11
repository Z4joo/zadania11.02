import { useEffect, useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([]);


  const fetchTasks = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Błąd podczas pobierania zadań:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>Manager Zadań</h1>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tytuł</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr
              key={task.id}
              style={{
                color: task.completed ? "green" : "black",
              }}
            >
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>
                {task.completed ? "Zakończone" : "W trakcie"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TaskManager;
