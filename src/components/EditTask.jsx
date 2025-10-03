import { useState, useEffect } from "react";

const EditTask = ({ task, index, taskList, setTaskList }) => {
  const [editModal, setEditModal] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  
  useEffect(() => {
    setProjectName(task.projectName);
    setTaskDescription(task.taskDescription);
  },[])

  const handleInput = (e) => {
    const { name, value } = e.target;
    if (name === "projectName") setProjectName(value);
    if (name === "taskDescription") setTaskDescription(value);
  };

  const handleEdit = (e) => {
    e.preventDefault();
   let taskIndex = taskList.indexOf(task);
   taskList.splice(taskIndex, 1, {
    projectName: projectName,
    taskDescription: taskDescription,
    timestamp: task.timestamp,
    duration: task.duration
   });
    localStorage.setItem("taskList", JSON.stringify(taskList));
    window.location.reload();
    setEditModal(false);
  
  };

  return (
    <>
      {/* Edit Button */}
      <button
        className="bg-gray-400 text-white uppercase text-sm font-semibold py-1.5 px-3 rounded-lg"
        onClick={() => setEditModal(true)}
      >
        Edit
      </button>

      {/* Modal */}
      {editModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-[100]">
          <div className="w-full max-w-lg bg-white rounded-lg shadow-lg relative">
            
            {/* Header */}
            <div className="flex flex-row justify-between p-5 border-b border-slate-200 rounded-t">
              <h3 className="text-2xl font-semibold">Edit Task</h3>
              <button
                className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                onClick={() => setEditModal(false)}
              >
                ×
              </button>
            </div>

            {/* Form */}
            <form className="px-6 pt-6 pb-4" onSubmit={handleEdit}>
              <div>
                <label
                  className="uppercase text-gray-700 text-xs font-semibold mb-2 block"
                  htmlFor="project-name"
                >
                  Project Name
                </label>
                <input
                  className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-5 leading-tight focus:outline-none focus:bg-white"
                  id="project-name"
                  name="projectName"
                  type="text"
                  placeholder="Project Name"
                  value={projectName}
                  onChange={handleInput}
                  required
                />
              </div>
              <div>
                <label
                  className="uppercase text-gray-700 text-xs font-semibold mb-2 block"
                  htmlFor="task-description"
                >
                  Task Description
                </label>
                <textarea
                  className="w-full bg-gray-100 text-gray-700 border border-gray-300 rounded py-3 px-4 mb-5 leading-tight focus:outline-none focus:bg-white"
                  id="task-description"
                  name="taskDescription"
                  rows="5"
                  placeholder="Task Description"
                  value={taskDescription}
                  onChange={handleInput}
                ></textarea>
              </div>

              {/* Footer */}
              <div className="flex justify-end border-t border-slate-200 rounded-b p-4">
                <button
                  type="submit"
                  className="bg-blue-500 text-white font-semibold uppercase text-sm px-6 py-3 rounded hover:opacity-70"
                >
                  Edit Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default EditTask;
